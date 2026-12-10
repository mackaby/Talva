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
  US_STATE_FIPS,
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

// Counties: a separate file, loaded only when the map shows the county level
// or the metro-area level. Metro boundaries are the counties of a metro
// dissolved together, so both levels live in one topology with shared arcs.
const COUNTIES_SRC = "scripts/data/us-atlas-counties-10m.json";
const COUNTIES_OUT = "public/pqc-index/geo/us-counties.topo.json";
const ct = JSON.parse(readFileSync(COUNTIES_SRC, "utf8")) as Topo & {
  objects: { counties: { geometries: (Geom & { id?: string })[] } };
};
const countyName = (g: Geom & { id?: string }) =>
  `${nameOf(g)}, ${US_STATE_FIPS[g.id!.slice(0, 2)]}`;

const countyFeatures: Collection = collection(
  ct.objects.counties.geometries
    .filter((g) => g.id && US_STATE_FIPS[g.id.slice(0, 2)])
    .map((g) => ({
      type: "Feature",
      properties: { code: `US-C-${g.id}`, name: countyName(g) },
      geometry: feature(ct, g as never).geometry,
    })),
);

/** Merged boundary for a metro area, dissolving the borders between its counties. */
function mergedMetro(countyFips: string[]) {
  const wanted = new Set(countyFips);
  const geoms = ct.objects.counties.geometries.filter(
    (g) => g.id !== undefined && wanted.has(g.id),
  );
  if (geoms.length === 0) throw new Error(`no county boundaries found for metro ${countyFips.join(", ")}`);
  return merge(ct, geoms as never);
}

const metroFeatures: Collection = collection(
  pqcUsMetros.map((m) => ({
    type: "Feature",
    properties: { code: m.code, name: m.name },
    geometry: mergedMetro(m.counties),
  })),
);

const countiesOut = topology({ counties: countyFeatures, metros: metroFeatures }, { quantization: 1e5 });
writeFileSync(COUNTIES_OUT, `${JSON.stringify(countiesOut)}\n`);
console.log(
  `wrote ${COUNTIES_OUT}: ${countyFeatures.features.length} counties, ${metroFeatures.features.length} metro areas`,
);
