import { pqcRegions, type PqcRegionRecord } from "@/content/pqc-index";
import { pqcUsAreaChain } from "@/content/pqc-us-areas";

export { US_STATE_CODES } from "@/content/pqc-us-areas";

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

export const pqcReportAreas: Record<string, string[]> = Object.fromEntries(
  pqcRegions.map((region) => [region.slug, reportMapAreas(region)]),
);

export interface AreaReports {
  /** Reports measured for exactly this area. */
  exact: PqcRegionRecord[];
  /** Reports for a larger area that contains this one. */
  covering: PqcRegionRecord[];
  /** Reports for smaller areas inside this one. */
  inside: PqcRegionRecord[];
}

const isUs = (code: string) => code.startsWith("US");

/**
 * Every area code the given code belongs to, most specific first. NUTS codes
 * nest by prefix (SE224 → SE22 → SE2 → SE); US codes nest through the census
 * hierarchy (US-TX → US-DIV-WSC → US-REG-S → US).
 */
export function areaChain(code: string): string[] {
  if (isUs(code)) return pqcUsAreaChain(code);
  const chain: string[] = [];
  for (let i = code.length; i >= 2; i--) chain.push(code.slice(0, i));
  return chain;
}

/** Keep each geographic branch together, with parents before descendants. */
export function sortReportsByHierarchy(regions: PqcRegionRecord[]): PqcRegionRecord[] {
  const path = (region: PqcRegionRecord) =>
    reportMapAreas(region)
      .map((code) => areaChain(code).reverse().join("/"))
      .sort()[0] ?? `~/${region.displayNameEn}`;
  return [...regions].sort((a, b) =>
    path(a).localeCompare(path(b), "en") || a.displayNameEn.localeCompare(b.displayNameEn, "en"),
  );
}

export function reportsForArea(code: string, regions: PqcRegionRecord[]): AreaReports {
  const out: AreaReports = { exact: [], covering: [], inside: [] };
  const chain = areaChain(code);
  for (const region of regions) {
    let kind: keyof AreaReports | null = null;
    for (const area of reportMapAreas(region)) {
      if (area === code) kind = "exact";
      else if (!kind && chain.includes(area)) kind = "covering";
      else if (!kind && areaChain(area).includes(code)) kind = "inside";
    }
    if (kind) out[kind].push(region);
  }
  return out;
}

/** Fixed levels avoid treating cross-state metros or missing metros as extra ancestors. */
function mapAreaLevel(code: string): number {
  if (!isUs(code)) return code.length - 2;
  if (code.startsWith("US-C-")) return 5;
  if (code.startsWith("US-M-")) return 4;
  if (code.startsWith("US-DIV-")) return 2;
  if (code.startsWith("US-REG-")) return 1;
  return code === "US" ? 0 : 3;
}

/** Full blue is an exact measurement; each wider level retains 70% of the blue. */
export function areaReportBlueStrength(code: string, reports: AreaReports): number {
  if (reports.exact.length) return 1;
  const chain = areaChain(code);
  const strengths = reports.covering.flatMap((report) =>
    reportMapAreas(report)
      .filter((area) => chain.includes(area))
      .map((area) => 0.7 ** Math.max(0, mapAreaLevel(code) - mapAreaLevel(area))),
  );
  if (strengths.length) return Math.max(...strengths);
  return reports.inside.length ? 0.22 : 0;
}

/** NUTS uses EL for Greece and UK for the United Kingdom; ISO uses GR and GB. */
export function nutsCountryToIso(cntr: string): string {
  if (cntr === "EL") return "GR";
  if (cntr === "UK") return "GB";
  return cntr;
}
