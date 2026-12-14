import type { PqcBucket, PqcRegionRecord } from "@/content/pqc-index";
import { pqcUsAreaChain, pqcUsMetros } from "@/content/pqc-us-areas";

export type PqcLayer = "homepages" | "operational";

export function getPqcLayerBucket(
  region: PqcRegionRecord,
  layer: PqcLayer,
): PqcBucket | null {
  return layer === "homepages" ? region.summary : region.operationalSummary;
}

/**
 * Which map areas each published report covers. Europe uses NUTS 2016 codes
 * (prefix hierarchy: SE → SE2 → SE22 → SE224); the US uses ISO 3166-2 and CBSA codes.
 * Derived directly from each published region's `mapCodes` / `samplingMetadata.geoCode`.
 */
export function reportMapAreas(region: PqcRegionRecord): string[] {
  if (region.mapCodes && region.mapCodes.length > 0) return region.mapCodes;
  const code = region.samplingMetadata?.geoCode;
  return code ? [code] : [];
}

/**
 * Every area code the given code belongs to, most specific first. NUTS codes
 * nest by prefix (SE224 → SE22 → SE2 → SE); US codes nest through the census
 * hierarchy (US-TX → US-DIV-WSC → US-REG-S → US).
 */
export function areaChain(code: string): string[] {
  if (code.startsWith("US")) return pqcUsAreaChain(code);
  const chain: string[] = [];
  for (let i = code.length; i >= 2; i--) chain.push(code.slice(0, i));
  return chain;
}

// A metro may span states. Use its constituent counties when testing
// containment, since the map's chain lists *all* its overlapping states.
function coverageCodes(region: PqcRegionRecord) {
  return reportMapAreas(region).flatMap((code) => {
    if (!code.startsWith("US-M-")) return [code];
    const metro = pqcUsMetros.find((m) => m.code === code);
    return metro ? metro.counties.map((county) => "US-C-" + county) : [code];
  });
}

/** Select maximal reports after filtering. Never add nested observations twice.
 * A partial overlap cannot be separated from aggregate counts alone. */
export function summarizePqcRegions(
  regions: PqcRegionRecord[],
  layer: PqcLayer,
) {
  const available = [...new Set(regions)].flatMap((region) => {
    const bucket = getPqcLayerBucket(region, layer);
    if (!bucket) return [];
    const codes = new Set(coverageCodes(region));
    return [{ region, bucket, codes, paths: Array.from(codes, areaChain) }];
  });
  if (available.length > 1 && available.some((r) => !r.codes.size)) return null;

  type Report = (typeof available)[number];
  const byArea = new Map<string, Report[]>();
  for (const report of available) {
    for (const code of report.codes) {
      const group = byArea.get(code) ?? [];
      group.push(report);
      byArea.set(code, group);
    }
  }

  // Every covering report must cover the first area. Check remaining
  // areas too, and break exact coverage ties independently of UI sorting.
  const contains = (outer: Report, inner: Report) =>
    inner.paths.every((path) => path.some((code) => outer.codes.has(code)));
  const covering = (path: string[]) =>
    path.flatMap((code) => byArea.get(code) ?? []);
  const selected = available.filter((row) => {
    const candidates = covering(row.paths[0] ?? []);
    return !candidates.some(
      (other) =>
        other !== row &&
        contains(other, row) &&
        (!contains(row, other) || other.region.slug < row.region.slug),
    );
  });
  const counted = new Set(selected.map((row) => row.region));
  let systems = 0;
  let ready = 0;
  for (const { region, bucket, paths } of selected) {
    // Any remaining overlap is partial. There is no safe count to subtract.
    for (const path of paths) {
      if (
        covering(path).some(
          (other) => other.region !== region && counted.has(other.region),
        )
      )
        return null;
    }
    systems += bucket.reachable;
    ready += bucket.hybrid_pqc;
  }
  return { systems, ready, counted };
}
