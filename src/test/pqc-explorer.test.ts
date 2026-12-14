import { describe, expect, it } from "vitest";
import { pqcRegions } from "@/content/pqc-index";
import { getLatestPqcRelease, getPqcReleaseFinding } from "@/lib/pqc-release";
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
    const result = filterAndSortPqcRegions(pqcRegions, {
      ...filters,
      query: "se224",
    });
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

  it("counts the national sample once in either sort order and on both layers", () => {
    for (const regions of [
      pqcRegions,
      [...pqcRegions].reverse(),
      pqcRegions.filter((r) => r.geoLevel === "nuts3"),
    ]) {
      expect(summarizePqcRegions(regions, "homepages")).toMatchObject({
        systems: 9048,
        ready: 5075,
      });
      expect(summarizePqcRegions(regions, "operational")).toMatchObject({
        systems: 3826,
        ready: 1481,
      });
    }
  });

  it("uses only matching parents that have data for the selected layer", () => {
    const south = filterAndSortPqcRegions(pqcRegions, {
      ...filters,
      query: "SE22",
    });
    expect(south).toHaveLength(3);
    const parent = south.find((r) => r.samplingMetadata.geoCode === "SE22")!;
    const skane = south.find((r) => r.samplingMetadata.geoCode === "SE224")!;
    expect(summarizePqcRegions(south, "homepages")?.systems).toBe(
      parent.summary.reachable,
    );
    expect(
      summarizePqcRegions(
        [{ ...parent, operationalSummary: null }, skane],
        "operational",
      )?.systems,
    ).toBe(213);
    expect(summarizePqcRegions([skane, skane], "operational")?.systems).toBe(
      213,
    );
    expect(summarizePqcRegions([], "homepages")?.systems).toBe(0);
  });

  it("breaks ties for reports with identical coverage independently of sort order", () => {
    const report = pqcRegions[0]!;
    const duplicate = { ...report, slug: "zz-same-area" };
    for (const rows of [
      [report, duplicate],
      [duplicate, report],
    ]) {
      const result = summarizePqcRegions(rows, "homepages");
      expect(result?.systems).toBe(report.summary.reachable);
      expect([...result!.counted]).toEqual([report]);
    }
  });

  it("withholds partial overlaps and handles reports covering multiple areas", () => {
    const area = (...mapCodes: string[]) => ({
      ...pqcRegions[0]!,
      slug: mapCodes.join("-"),
      mapCodes,
    });
    expect(
      summarizePqcRegions([area("SE22", "SE23"), area("SE224")], "homepages")
        ?.systems,
    ).toBe(9048);
    expect(
      summarizePqcRegions(
        [area("SE22", "SE23"), area("SE23", "SE24")],
        "homepages",
      ),
    ).toBeNull();
    expect(
      summarizePqcRegions([area("US-NJ"), area("US-M-35620")], "homepages"),
    ).toBeNull();
    expect(
      summarizePqcRegions([area("US-TX"), area("US-M-26420")], "homepages")
        ?.systems,
    ).toBe(9048);
  });

  it("keeps all filtered CSV rows while identifying exactly which counts are additive", () => {
    const rows = buildPqcExplorerCsv(pqcRegions, "operational")
      .split("\n")
      .slice(1)
      .map((row) => row.split(","));
    expect(rows).toHaveLength(33);
    expect(
      rows.filter((row) => row[12] === "yes").map((row) => row[2]),
    ).toEqual(["SE"]);
    expect(rows.find((row) => row[2] === "SE224")?.slice(12)).toEqual([
      "no",
      "weighted",
      "46.5",
      "39.9",
      "13.6",
      "53.5",
      "45.4",
      "66.4",
    ]);
  });

  it("keeps v4 rates weighted even when no cluster interval was published", () => {
    const release = getLatestPqcRelease(
      pqcRegions.find((r) => r.slug === "se-sweden")!,
    );
    const region = release.region;
    const withoutCI = {
      ...region,
      samplingMetadata: {
        ...region.samplingMetadata,
        operationalClusterEstimate: null,
      },
    };
    const row = buildPqcExplorerCsv([withoutCI], "operational")
      .split("\n")[1]!
      .split(",");
    expect(row.slice(-2)).toEqual(["", ""]);
    expect([row[6], row[13], row[14]]).toEqual(["44.4", "weighted", "38.7"]);
    expect(
      getPqcReleaseFinding({ ...release, region: withoutCI }, "en"),
    ).toMatchObject({
      weighted: true,
      confidence: null,
    });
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
