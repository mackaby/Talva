import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { pqcRegions, type PqcRegionRecord } from "@/content/pqc-index";
import { pqcUsMetros, pqcUsRegions } from "@/content/pqc-us-areas";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import {
  areaChain,
  areaReportBlueStrength,
  pqcReportAreas,
  reportsForArea,
  sortReportsByHierarchy,
} from "@/lib/pqc-map-areas";

const slugs = (list: { slug: string }[]) => list.map((r) => r.slug).sort();

describe("PQC map areas", () => {
  it("orders the selected Sydsverige panel from national coverage to its exact report", () => {
    const { covering, exact, inside } = reportsForArea("SE22", pqcRegions);
    expect(sortReportsByHierarchy([...covering, ...exact]).map((r) => r.slug)).toEqual([
      "se-sweden", "se2-sodra-sverige", "se22-sydsverige",
    ]);
    expect(sortReportsByHierarchy(inside).map((r) => r.slug)).toEqual([
      "se221-blekinge-lan", "se224-skane-lan",
    ]);
  });

  it("lists Swedish reports parent-first and keeps each smaller branch together", () => {
    const codes = ["SE224", "SE22", "SE", "SE2", "SE21", "SE221"];
    const records = codes.map((code) => ({
      ...pqcRegions[0]!, slug: code, mapCodes: [code], displayNameEn: code,
    }));
    expect(sortReportsByHierarchy(records).map((r) => r.slug)).toEqual([
      "SE", "SE2", "SE21", "SE22", "SE221", "SE224",
    ]);
    expect(records.map((r) => r.slug)).toEqual(codes);
  });

  it("orders US reports through the geographic hierarchy rather than code length", () => {
    const codes = ["US-M-26420", "US-TX", "US-DIV-WSC", "US", "US-REG-S"];
    const records = codes.map((code) => ({
      ...pqcRegions[0]!, slug: code, mapCodes: [code], displayNameEn: code,
    }));
    expect(sortReportsByHierarchy(records).map((r) => r.slug)).toEqual([
      "US", "US-REG-S", "US-DIV-WSC", "US-TX", "US-M-26420",
    ]);
  });

  it("ships every official metropolitan area in the states and DC, without micropolitan areas or a county layer", () => {
    expect(pqcUsMetros).toHaveLength(387);
    expect(pqcUsMetros.every((area) => area.kind === "metropolitan")).toBe(true);
    expect(pqcUsMetros.some((area) => area.counties.some((c) => c.startsWith("72")))).toBe(false);
    const topo = JSON.parse(readFileSync(resolve(__dirname, "../../public/pqc-index/geo/us-cbsas.topo.json"), "utf8")) as Topology<{ metros: GeometryCollection<{ code: string }> }>;
    expect(Object.keys(topo.objects)).toEqual(["metros"]);
    const areas = feature(topo, topo.objects.metros);
    if (areas.type !== "FeatureCollection") throw new Error("Expected official area collection");
    expect(areas.features.map((area) => area.properties?.["code"]).sort())
      .toEqual(pqcUsMetros.map((area) => area.code).sort());
    for (const area of areas.features) expect(area.geometry).not.toBeNull();
  });

  it("uses official county membership rather than approximate major-city groupings", () => {
    const la = pqcUsMetros.find((area) => area.code === "US-M-31080");
    expect(la?.counties).toEqual(["06037", "06059"]);
    expect(areaChain("US-M-43620")).toContain("US-SD");
    expect(areaChain("US-M-10380")).toEqual(["US-M-10380"]);
    expect(areaChain("US-M-35620")).toContain("US-NJ");
  });

  it("keeps an exact state report fully blue and fades it at metro and county levels", () => {
    const syntheticTx: PqcRegionRecord = {
      ...pqcRegions[0]!,
      slug: "us-tx-texas",
      mapCodes: ["US-TX"],
    };
    const strength = (code: string) =>
      areaReportBlueStrength(code, reportsForArea(code, [syntheticTx]));
    expect(strength("US-TX")).toBe(1);
    expect(strength("US-M-26420")).toBeCloseTo(0.7);
    expect(strength("US-C-48201")).toBeCloseTo(0.49);
    expect(strength("US-C-48001")).toBeCloseTo(0.49);
  });

  it("keeps all 21 published Swedish counties full blue while leaving uncovered areas unshaded", () => {
    const strength = (code: string) =>
      areaReportBlueStrength(code, reportsForArea(code, pqcRegions));
    expect(strength("SE")).toBe(1);
    expect(strength("SE1")).toBe(1);
    expect(strength("SE11")).toBe(1);
    expect(strength("SE110")).toBe(1);
    expect(strength("SE224")).toBe(1);
    // Gotland (SE214) and Jämtland (SE322) now reach standalone publication in v4 (full blue = 1)
    expect(strength("SE214")).toBe(1);
    expect(strength("SE322")).toBe(1);
    expect(strength("FR10")).toBe(0);
  });

  it("maps every published report to at least one map area", () => {
    for (const r of pqcRegions) {
      expect(pqcReportAreas[r.slug]?.length ?? 0, r.slug).toBeGreaterThan(0);
    }
  });

  it("opens Skåne directly and links it to its NUTS-2, NUTS-1 and national covering reports", () => {
    expect(slugs(reportsForArea("SE224", pqcRegions).exact)).toEqual(["se224-skane-lan"]);
    expect(slugs(reportsForArea("SE224", pqcRegions).covering)).toEqual([
      "se-sweden",
      "se2-sodra-sverige",
      "se22-sydsverige",
    ]);
    expect(slugs(reportsForArea("SE", pqcRegions).exact)).toEqual(["se-sweden"]);
    expect(reportsForArea("SE", pqcRegions).inside).toHaveLength(32);
    // Gotland now has its own standalone county report plus SE21, SE2 and SE covering reports
    expect(slugs(reportsForArea("SE214", pqcRegions).exact)).toEqual([
      "se214-gotlands-lan",
    ]);
    expect(slugs(reportsForArea("SE214", pqcRegions).covering)).toEqual([
      "se-sweden",
      "se2-sodra-sverige",
      "se21-smaland-med-oarna",
    ]);
  });

  it("offers a request for an area with no report", () => {
    const r = reportsForArea("FR10", pqcRegions);
    expect(r.exact.length + r.covering.length + r.inside.length).toBe(0);
  });

  it("nests US states, metros, counties and European NUTS codes cleanly", () => {
    expect(areaChain("US-C-06075")).toEqual(["US-C-06075", "US-M-41860", "US-CA", "US-DIV-PA", "US-REG-W", "US"]);
    expect(areaChain("US-M-41860")).toEqual(["US-M-41860", "US-CA", "US-DIV-PA", "US-REG-W", "US"]);
    expect(areaChain("US-TX")).toEqual(["US-TX", "US-DIV-WSC", "US-REG-S", "US"]);
    expect(areaChain("US-DIV-WSC")).toEqual(["US-DIV-WSC", "US-REG-S", "US"]);
    expect(areaChain("US-REG-W")).toEqual(["US-REG-W", "US"]);
    expect(areaChain("SE224")).toEqual(["SE224", "SE22", "SE2", "SE"]);
  });

  it("ships US boundaries at all four levels", () => {
    const topo = JSON.parse(
      readFileSync(resolve(__dirname, "../../public/pqc-index/geo/us-areas.topo.json"), "utf8"),
    ) as { objects: Record<string, { geometries: { properties?: { code?: string } }[] }> };
    const objects = topo.objects;
    const count = (key: string) => objects[key]?.geometries.length ?? 0;
    expect(count("nation")).toBe(1);
    expect(count("regions")).toBe(4);
    expect(count("divisions")).toBe(9);
    expect(count("states")).toBeGreaterThanOrEqual(51);
    const codes = new Set(
      ["regions", "divisions"].flatMap((k) =>
        (objects[k]?.geometries ?? []).map((g) => g.properties?.code ?? ""),
      ),
    );
    for (const region of pqcUsRegions) {
      expect(codes.has(region.code)).toBe(true);
      for (const division of region.divisions) expect(codes.has(division.code)).toBe(true);
    }
  });
});
