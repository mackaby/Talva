import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { pqcRegions } from "@/content/pqc-index";
import { pqcUsRegions } from "@/content/pqc-us-areas";
import { areaChain, pqcReportAreas, reportsForArea } from "@/lib/pqc-map-areas";

const slugs = (list: { slug: string }[]) => list.map((r) => r.slug).sort();

describe("PQC map areas", () => {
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
