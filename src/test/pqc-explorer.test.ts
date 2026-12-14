import { describe, expect, it } from "vitest";
import { pqcRegions } from "@/content/pqc-index";
import {
  buildPqcExplorerCsv,
  filterAndSortPqcRegions,
  paginatePqcRegions,
  summarizePqcRegions,
  type PqcExplorerFilters,
} from "@/lib/pqc-explorer";

const filters: PqcExplorerFilters = {
  query: "",
  continent: "all",
  country: "all",
  sample: "all",
  layer: "homepages",
  sort: "readiness-desc",
};

describe("PQC interactive explorer", () => {
  it("finds a region by its canonical geographic code", () => {
    const result = filterAndSortPqcRegions(pqcRegions, { ...filters, query: "se224" });
    expect(result.map((region) => region.slug)).toEqual(["se224-skane-lan"]);
  });

  it("ranks Stockholm first by homepage PQC-ready share", () => {
    const result = filterAndSortPqcRegions(pqcRegions, filters);
    expect(result[0]?.slug).toMatch(/^se110?-stockholm/);
    expect(result[0]?.summary.hybrid_pqc_pct).toBe(63.1);
  });

  it("paginates large results and clamps a page beyond the end", () => {
    const result = paginatePqcRegions(pqcRegions, 99, 10);
    expect(result.pageCount).toBe(4);
    expect(result.page).toBe(4);
    expect(result.items).toHaveLength(3);
  });

  it("counts ready systems and reachable systems separately", () => {
    const summary = summarizePqcRegions(pqcRegions, "homepages");
    expect(summary.systems).toBe(36192);
    expect(summary.ready).toBe(20300);
  });

  it("exports every filtered row with the selected system type", () => {
    const skane = pqcRegions.filter((r) => r.slug === "se224-skane-lan");
    const csv = buildPqcExplorerCsv(skane, "operational");
    const lines = csv.split("\n");
    expect(lines).toHaveLength(2);
    expect(lines[1]).toContain("Skåne län");
    expect(lines[1]).toContain("operational");
    expect(lines[1]).toContain("/pqc-index/se224-skane-lan");
  });
});
