/**
 * Builds public/pqc-index/geo/us-areas.topo.json: the United States at four
 * levels — country, census region, census division and state — in one compact
 * topology whose levels share arcs, so the PQC Index map can offer the same
 * kind of hierarchy the EU map has from NUTS.
 *
 * Source: public/pqc-index/geo/us-states.topo.json (US Census via us-atlas).
 * Run with: bun scripts/build-pqc-us-areas.ts
 */
import { readFileSync, writeFileSync } from "node:fs";
import { feature, merge } from "topojson-client";
import { topology } from "topojson-server";
import {
  pqcUsMetros,
  pqcUsRegions,
  US_NATION_CODE,
  US_STATE_CODES,
  type PqcUsDivision,
} from "../src/content/pqc-us-areas.ts";

const SRC = "public/pqc-index/geo/us-states.topo.json";
const OUT = "public/pqc-index/geo/us-areas.topo.json";

type Topo = Parameters<typeof feature>[0];
type Geom = { type: string; arcs: unknown; properties?: { name?: string } };
type GeoFeature = {
  type: "Feature";
  properties: { code: string; name: string };
  geometry: unknown;
};
type Collection = { type: "FeatureCollection"; features: GeoFeature[] };

const topo = JSON.parse(readFileSync(SRC, "utf8")) as Topo & {
  objects: { states: { geometries: Geom[] }; nation: { geometries: Geom[] } };
};

const stateGeoms = topo.objects.states.geometries;
const nameOf = (g: Geom) => g.properties?.name ?? "";
const postalOf = (g: Geom) => US_STATE_CODES[nameOf(g)];

/** Merged geometry for a group of postal codes, dissolving shared borders. */
function merged(postals: string[]) {
  const wanted = new Set(postals);
  const geoms = stateGeoms.filter((g) => {
    const postal = postalOf(g);
    return postal !== undefined && wanted.has(postal);
  });
  if (geoms.length === 0) throw new Error(`no boundaries found for ${postals.join(", ")}`);
  return merge(topo, geoms as never);
}

const collection = (features: GeoFeature[]): Collection => ({
  type: "FeatureCollection",
  features,
});

const nation = collection([
  {
    type: "Feature",
    properties: { code: US_NATION_CODE, name: "United States" },
    geometry: merged(Object.values(US_STATE_CODES)),
  },
]);

const regions = collection(
  pqcUsRegions.map((r) => ({
    type: "Feature" as const,
    properties: { code: r.code, name: r.name },
    geometry: merged(r.divisions.flatMap((d) => d.states)),
  })),
);

const divisions = collection(
  pqcUsRegions.flatMap((r) =>
    (r.divisions as PqcUsDivision[]).map((d) => ({
      type: "Feature" as const,
      properties: { code: d.code, name: d.name },
      geometry: merged(d.states),
    })),
  ),
);

const states = collection(
  stateGeoms
    .filter((g) => postalOf(g) !== undefined)
    .map((g) => ({
      type: "Feature" as const,
      properties: { code: `US-${postalOf(g)}`, name: nameOf(g) },
      geometry: feature(topo, g as never).geometry,
    })),
);

const out = topology({ nation, regions, divisions, states }, { quantization: 1e5 });
writeFileSync(OUT, `${JSON.stringify(out)}\n`);

const counts = Object.fromEntries(
  Object.entries(out.objects).map(([name, object]) => [
    name,
    "geometries" in object ? object.geometries.length : 1,
  ]),
);
console.log(`wrote ${OUT}:`, counts);

// Official 2025 Census cartographic CBSA boundaries (1:5 million). The source
// covers every July 2023 metropolitan and micropolitan area, including Puerto
// Rico; the map publishes only the metropolitan ones, so the rest are dropped.
const CBSA_SRC = "scripts/data/us-cbsa-2025.geo.json";
const CBSA_OUT = "public/pqc-index/geo/us-cbsas.topo.json";
const allCbsas = JSON.parse(readFileSync(CBSA_SRC, "utf8")) as Collection;
const expected = new Set(pqcUsMetros.map((area) => area.code));
const metroFeatures = collection(
  allCbsas.features.filter((area) => expected.has(area.properties.code)),
);
if (metroFeatures.features.length !== expected.size) {
  throw new Error("Official CBSA boundaries and county delineations must match");
}
const cbsasOut = topology({ metros: metroFeatures }, { quantization: 1e5 });
writeFileSync(CBSA_OUT, `${JSON.stringify(cbsasOut)}\n`);
console.log(`wrote ${CBSA_OUT}: ${metroFeatures.features.length} metropolitan areas`);
