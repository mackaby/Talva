import type { PqcRegionRecord } from "@/content/pqc-index";
import { pqcUsAreaChain } from "@/content/pqc-us-areas";

export { US_STATE_CODES } from "@/content/pqc-us-areas";

/**
 * Which map areas each published report covers. Europe uses NUTS 2016 codes
 * (prefix hierarchy: SE → SE2 → SE22 → SE224); the US uses ISO 3166-2 codes.
 */
export const pqcReportAreas: Record<string, string[]> = {
  "skane-oresund": ["SE224", "DK01"],
  "sweden-national": ["SE"],
  "uk-scotland": ["UKM"],
  "de-munich": ["DE2"],
  "us-massachusetts": ["US-MA"],
  "us-colorado": ["US-CO"],
  "us-maryland": ["US-MD"],
  "us-washington": ["US-WA"],
  "us-florida": ["US-FL"],
  "us-illinois": ["US-IL"],
  "us-new-york": ["US-NY"],
  "us-texas": ["US-TX"],
};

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

export function reportsForArea(code: string, regions: PqcRegionRecord[]): AreaReports {
  const out: AreaReports = { exact: [], covering: [], inside: [] };
  const chain = areaChain(code);
  for (const region of regions) {
    let kind: keyof AreaReports | null = null;
    for (const area of pqcReportAreas[region.slug] ?? []) {
      if (area === code) kind = "exact";
      else if (!kind && chain.includes(area)) kind = "covering";
      else if (!kind && areaChain(area).includes(code)) kind = "inside";
    }
    if (kind) out[kind].push(region);
  }
  return out;
}

/** NUTS uses EL for Greece and UK for the United Kingdom; ISO uses GR and GB. */
export function nutsCountryToIso(cntr: string): string {
  if (cntr === "EL") return "GR";
  if (cntr === "UK") return "GB";
  return cntr;
}
