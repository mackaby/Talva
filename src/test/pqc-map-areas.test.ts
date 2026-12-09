import { describe, expect, it } from "vitest";
import { pqcRegions } from "@/content/pqc-index";
import { pqcReportAreas, reportsForArea } from "@/lib/pqc-map-areas";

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
});
