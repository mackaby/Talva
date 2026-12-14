import type { PqcRegionRecord } from "@/content/pqc-index";
import {
  getPqcLayerBucket,
  summarizePqcRegions,
  type PqcLayer,
} from "./pqc-coverage";
import {
  isWeightedResult,
  observedShares,
  publishedEstimate,
} from "./pqc-stats";

export { getPqcLayerBucket, summarizePqcRegions, type PqcLayer };
export type PqcContinentFilter = "all" | PqcRegionRecord["continent"];
export type PqcSampleFilter =
  "all" | "stratified_probability" | "exploratory_snapshot";
export type PqcSort =
  "readiness-desc" | "readiness-asc" | "sample-desc" | "name-asc";

export interface PqcExplorerFilters {
  query: string;
  continent: PqcContinentFilter;
  country: string;
  sample: PqcSampleFilter;
  layer: PqcLayer;
  sort: PqcSort;
}

/** Filtering happens before pagination, so a large catalog never renders all its rows. */
export function filterAndSortPqcRegions(
  regions: PqcRegionRecord[],
  filters: PqcExplorerFilters,
): PqcRegionRecord[] {
  const query = filters.query.trim().toLocaleLowerCase("en");

  return regions
    .filter(
      (region) =>
        filters.continent === "all" || region.continent === filters.continent,
    )
    .filter(
      (region) =>
        filters.country === "all" || region.country === filters.country,
    )
    .filter(
      (region) =>
        filters.sample === "all" ||
        region.samplingMetadata.samplingMethod === filters.sample,
    )
    .filter((region) => getPqcLayerBucket(region, filters.layer) !== null)
    .filter((region) => {
      if (!query) return true;
      return [
        region.displayNameEn,
        region.displayName,
        region.country,
        region.slug,
        region.samplingMetadata.geoCode,
      ].some((value) => value.toLocaleLowerCase("en").includes(query));
    })
    .sort((a, b) => {
      const bucketA = getPqcLayerBucket(a, filters.layer)!;
      const bucketB = getPqcLayerBucket(b, filters.layer)!;
      switch (filters.sort) {
        case "readiness-asc":
          return bucketA.hybrid_pqc_pct - bucketB.hybrid_pqc_pct;
        case "sample-desc":
          return bucketB.reachable - bucketA.reachable;
        case "name-asc":
          return a.displayNameEn.localeCompare(b.displayNameEn);
        case "readiness-desc":
          return bucketB.hybrid_pqc_pct - bucketA.hybrid_pqc_pct;
      }
    });
}

export function paginatePqcRegions(
  regions: PqcRegionRecord[],
  requestedPage: number,
  pageSize: number,
): { items: PqcRegionRecord[]; page: number; pageCount: number } {
  const pageCount = Math.max(1, Math.ceil(regions.length / pageSize));
  const page = Math.min(Math.max(1, requestedPage), pageCount);
  const start = (page - 1) * pageSize;
  return { items: regions.slice(start, start + pageSize), page, pageCount };
}

function csvCell(value: string | number): string {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

/** Exports the complete filtered result, not only the visible page. */
export function buildPqcExplorerCsv(
  regions: PqcRegionRecord[],
  layer: PqcLayer,
): string {
  const summary = summarizePqcRegions(regions, layer);
  const rows: Array<Array<string | number>> = [
    [
      "Region",
      "Country",
      "Geo code",
      "System type",
      "Reachable systems",
      "Hybrid PQC systems",
      "Hybrid PQC %",
      "Classical TLS 1.3 %",
      "Legacy TLS %",
      "Not PQC-ready %",
      "Scanned at UTC",
      "Report path",
      "Included in sample totals",
      "Percentage basis",
      "Observed hybrid PQC %",
      "Observed classical TLS 1.3 %",
      "Observed legacy TLS %",
      "Observed not PQC-ready %",
      "Not PQC-ready 95% CI lower %",
      "Not PQC-ready 95% CI upper %",
    ],
  ];

  for (const region of regions) {
    const bucket = getPqcLayerBucket(region, layer);
    if (!bucket) continue;
    const estimate = publishedEstimate(region, layer === "operational");
    const observed = bucket.reachable ? observedShares(bucket) : null;
    rows.push([
      region.displayNameEn,
      region.country,
      region.samplingMetadata.geoCode,
      layer,
      bucket.reachable,
      bucket.hybrid_pqc,
      bucket.hybrid_pqc_pct,
      bucket.classical_tls13_pct,
      bucket.legacy_tls_pct,
      bucket.not_pqc_ready_pct,
      region.scannedAtUtc,
      `/pqc-index/${region.slug}`,
      summary ? (summary.counted.has(region) ? "yes" : "no") : "unavailable",
      isWeightedResult(region, layer === "operational")
        ? "weighted"
        : "observed",
      observed?.hybridPct ?? "",
      observed?.classicalPct ?? "",
      observed?.legacyPct ?? "",
      observed?.withoutPct ?? "",
      estimate?.ci95_lower_pct ?? "",
      estimate?.ci95_upper_pct ?? "",
    ]);
  }

  return rows.map((row) => row.map(csvCell).join(",")).join("\n");
}
