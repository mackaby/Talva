import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { pqcRegions } from "@/content/pqc-index";
import { pqcUsMetros, pqcUsRegions } from "@/content/pqc-us-areas";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import { areaChain, areaReportBlueStrength, pqcReportAreas, reportsForArea } from "@/lib/pqc-map-areas";

const slugs = (list: { slug: string }[]) => list.map((r) => r.slug).sort();

describe("PQC map areas", () => {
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
    expect(areaChain("US-M-43620")).toContain("US-SD"); // Sioux Falls metropolitan
    expect(areaChain("US-M-10380")).toEqual(["US-M-10380"]); // Aguadilla, PR is off the map
    expect(areaChain("US-M-35620")).toContain("US-NJ"); // Cross-state New York metro
  });
  it("keeps an exact state report fully blue and fades it at metro and county levels", () => {
    const strength = (code: string) => areaReportBlueStrength(code, reportsForArea(code, pqcRegions));
    expect(strength("US-TX")).toBe(1);
    expect(strength("US-M-26420")).toBeCloseTo(0.7);
    expect(strength("US-C-48201")).toBeCloseTo(0.49);
    // A county outside the metro catalog is still two geographic levels below a state.
    expect(strength("US-C-48001")).toBeCloseTo(0.49);
  });
  it("fades European covering reports for every NUTS level and prefers an exact local report", () => {
    const strength = (code: string) => areaReportBlueStrength(code, reportsForArea(code, pqcRegions));
    expect(strength("SE")).toBe(1);
    expect(strength("SE1")).toBeCloseTo(0.7);
    expect(strength("SE11")).toBeCloseTo(0.49);
    expect(strength("SE110")).toBeCloseTo(0.343);
    expect(strength("SE224")).toBe(1);
    expect(strength("FR10")).toBe(0);
  });
  it("maps every published report to at least one map area", () => {
    for (const r of pqcRegions) expect(pqcReportAreas[r.slug]?.length ?? 0).toBeGreaterThan(0);
  });
  it("opens Skåne directly and lists it inside Sweden's wider areas", () => {
    expect(slugs(reportsForArea("SE224", pqcRegions).exact)).toEqual(["skane-oresund"]);
    expect(slugs(reportsForArea("SE224", pqcRegions).covering)).toEqual(["sweden-national"]);
    expect(slugs(reportsForArea("SE", pqcRegions).exact)).toEqual(["sweden-national"]);
    expect(slugs(reportsForArea("SE", pqcRegions).inside)).toEqual(["skane-oresund"]);
  });
  it("offers a request for an area with no report", () => {
    const r = reportsForArea("FR10", pqcRegions);
    expect(r.exact.length + r.covering.length + r.inside.length).toBe(0);
  });
  it("matches US states only to their own report", () => {
    expect(slugs(reportsForArea("US-TX", pqcRegions).exact)).toEqual(["us-texas"]);
    expect(reportsForArea("US-CA", pqcRegions).exact).toHaveLength(0);
  });
  it("puts a county inside its metro area and state", () => {
    expect(areaChain("US-C-06075")).toEqual(["US-C-06075", "US-M-41860", "US-CA", "US-DIV-PA", "US-REG-W", "US"]);
    expect(areaChain("US-M-41860")).toEqual(["US-M-41860", "US-CA", "US-DIV-PA", "US-REG-W", "US"]);
    expect(slugs(reportsForArea("US-C-48201", pqcRegions).covering)).toEqual(["us-texas"]);
  });
  it("shows a metro area as covered by its state's report", () => {
    expect(slugs(reportsForArea("US-M-41860", pqcRegions).exact)).toHaveLength(0);
    expect(slugs(reportsForArea("US-M-41860", pqcRegions).covering)).toHaveLength(0);
    expect(slugs(reportsForArea("US-M-26420", pqcRegions).covering)).toEqual(["us-texas"]);
    expect(slugs(reportsForArea("US-M-42660", pqcRegions).covering)).toEqual(["us-washington"]);
  });
  it("nests a state inside its division, region and country", () => {
    expect(areaChain("US-TX")).toEqual(["US-TX", "US-DIV-WSC", "US-REG-S", "US"]);
    expect(areaChain("US-DIV-WSC")).toEqual(["US-DIV-WSC", "US-REG-S", "US"]);
    expect(areaChain("US-REG-W")).toEqual(["US-REG-W", "US"]);
    expect(areaChain("SE224")).toEqual(["SE224", "SE22", "SE2", "SE"]);
  });
  it("lists state reports inside the wider US areas that contain them", () => {
    expect(slugs(reportsForArea("US-DIV-WSC", pqcRegions).exact)).toHaveLength(0);
    expect(slugs(reportsForArea("US-DIV-WSC", pqcRegions).inside)).toEqual(["us-texas"]);
    expect(slugs(reportsForArea("US-DIV-MO", pqcRegions).inside)).toEqual(["us-colorado"]);
    expect(slugs(reportsForArea("US-REG-W", pqcRegions).inside)).toEqual(["us-colorado", "us-washington"]);
    expect(reportsForArea("US-REG-W", pqcRegions).inside.some((r) => r.slug === "us-texas")).toBe(false);
  });
  it("lists every US report inside the country area", () => {
    const usReports = Object.keys(pqcReportAreas).filter((s) => s.startsWith("us-"));
    expect(slugs(reportsForArea("US", pqcRegions).inside)).toEqual(usReports.sort());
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
