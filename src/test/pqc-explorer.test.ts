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
    expect(result.map((region) => region.slug)).toEqual(["skane-oresund"]);
  });

  it("ranks Central Texas first by homepage PQC-ready share", () => {
    const result = filterAndSortPqcRegions(pqcRegions, filters);
    expect(result[0]?.slug).toBe("us-texas");
    expect(result[0]?.summary.hybrid_pqc_pct).toBe(79.2);
  });

  it("paginates large results and clamps a page beyond the end", () => {
    const result = paginatePqcRegions(pqcRegions, 99, 5);
    expect(result.pageCount).toBe(3);
    expect(result.page).toBe(3);
    expect(result.items).toHaveLength(2);
  });

  it("counts ready systems and reachable systems separately", () => {
    const summary = summarizePqcRegions(pqcRegions, "homepages");
    expect(summary.systems).toBe(720);
    expect(summary.ready).toBe(413);
  });

  it("exports every filtered row with the selected system type", () => {
    const csv = buildPqcExplorerCsv(pqcRegions.slice(0, 2), "operational");
    const lines = csv.split("\n");
    expect(lines).toHaveLength(3);
    expect(lines[1]).toContain("Skåne & Öresund");
    expect(lines[1]).toContain("operational");
    expect(lines[1]).toContain("/pqc-index/skane-oresund");
  });
});
