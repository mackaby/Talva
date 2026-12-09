import type { PqcRegionRecord } from "@/content/pqc-index";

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

const isUs = (code: string) => code.startsWith("US-");

export function reportsForArea(code: string, regions: PqcRegionRecord[]): AreaReports {
  const out: AreaReports = { exact: [], covering: [], inside: [] };
  for (const region of regions) {
    const areas = pqcReportAreas[region.slug] ?? [];
    let kind: keyof AreaReports | null = null;
    for (const area of areas) {
      if (isUs(area) !== isUs(code)) continue;
      if (area === code) kind = "exact";
      else if (kind !== "exact" && !isUs(code) && code.startsWith(area)) kind = "covering";
      else if (!kind && !isUs(code) && area.startsWith(code)) kind = "inside";
      else if (!kind && code === "US" && isUs(area)) kind = "inside";
    }
    if (kind) out[kind].push(region);
  }
  return out;
}

export const US_STATE_CODES: Record<string, string> = {
  Alabama: "AL", Alaska: "AK", Arizona: "AZ", Arkansas: "AR", California: "CA", Colorado: "CO",
  Connecticut: "CT", Delaware: "DE", "District of Columbia": "DC", Florida: "FL", Georgia: "GA",
  Hawaii: "HI", Idaho: "ID", Illinois: "IL", Indiana: "IN", Iowa: "IA", Kansas: "KS", Kentucky: "KY",
  Louisiana: "LA", Maine: "ME", Maryland: "MD", Massachusetts: "MA", Michigan: "MI", Minnesota: "MN",
  Mississippi: "MS", Missouri: "MO", Montana: "MT", Nebraska: "NE", Nevada: "NV", "New Hampshire": "NH",
  "New Jersey": "NJ", "New Mexico": "NM", "New York": "NY", "North Carolina": "NC", "North Dakota": "ND",
  Ohio: "OH", Oklahoma: "OK", Oregon: "OR", Pennsylvania: "PA", "Rhode Island": "RI",
  "South Carolina": "SC", "South Dakota": "SD", Tennessee: "TN", Texas: "TX", Utah: "UT", Vermont: "VT",
  Virginia: "VA", Washington: "WA", "West Virginia": "WV", Wisconsin: "WI", Wyoming: "WY",
  "Puerto Rico": "PR",
};

/** NUTS uses EL for Greece and UK for the United Kingdom; ISO uses GR and GB. */
export function nutsCountryToIso(cntr: string): string {
  if (cntr === "EL") return "GR";
  if (cntr === "UK") return "GB";
  return cntr;
}
