/**
 * US Census Bureau regions and divisions. The EU map gets its area hierarchy
 * from NUTS (country → NUTS 1 → NUTS 2 → NUTS 3); this gives the United States
 * the same shape: country → region → division → state.
 *
 * This module holds static reference data only, so the boundary generator in
 * scripts/build-pqc-us-areas.ts can import it directly.
 */

import officialCbsas from "./pqc-us-cbsas.json";

export const US_NATION_CODE = "US";

export interface PqcUsDivision {
  code: string;
  name: string;
  states: string[];
}

export interface PqcUsRegion {
  code: string;
  name: string;
  divisions: PqcUsDivision[];
}

export const pqcUsRegions: PqcUsRegion[] = [
  {
    code: "US-REG-NE",
    name: "Northeast",
    divisions: [
      { code: "US-DIV-NE", name: "New England", states: ["CT", "ME", "MA", "NH", "RI", "VT"] },
      { code: "US-DIV-MA", name: "Middle Atlantic", states: ["NJ", "NY", "PA"] },
    ],
  },
  {
    code: "US-REG-MW",
    name: "Midwest",
    divisions: [
      { code: "US-DIV-ENC", name: "East North Central", states: ["IL", "IN", "MI", "OH", "WI"] },
      { code: "US-DIV-WNC", name: "West North Central", states: ["IA", "KS", "MN", "MO", "NE", "ND", "SD"] },
    ],
  },
  {
    code: "US-REG-S",
    name: "South",
    divisions: [
      { code: "US-DIV-SA", name: "South Atlantic", states: ["DE", "DC", "FL", "GA", "MD", "NC", "SC", "VA", "WV", "PR"] },
      { code: "US-DIV-ESC", name: "East South Central", states: ["AL", "KY", "MS", "TN"] },
      { code: "US-DIV-WSC", name: "West South Central", states: ["AR", "LA", "OK", "TX"] },
    ],
  },
  {
    code: "US-REG-W",
    name: "West",
    divisions: [
      { code: "US-DIV-MO", name: "Mountain", states: ["AZ", "CO", "ID", "MT", "NV", "NM", "UT", "WY"] },
      { code: "US-DIV-PA", name: "Pacific", states: ["AK", "CA", "HI", "OR", "WA"] },
    ],
  },
];

/** State and territory names as spelled in the boundary file, to postal codes. */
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

/** State FIPS codes (first two digits of a county FIPS code) to postal codes. */
export const US_STATE_FIPS: Record<string, string> = {
  "01": "AL", "02": "AK", "04": "AZ", "05": "AR", "06": "CA", "08": "CO", "09": "CT", "10": "DE",
  "11": "DC", "12": "FL", "13": "GA", "15": "HI", "16": "ID", "17": "IL", "18": "IN", "19": "IA",
  "20": "KS", "21": "KY", "22": "LA", "23": "ME", "24": "MD", "25": "MA", "26": "MI", "27": "MN",
  "28": "MS", "29": "MO", "30": "MT", "31": "NE", "32": "NV", "33": "NH", "34": "NJ", "35": "NM",
  "36": "NY", "37": "NC", "38": "ND", "39": "OH", "40": "OK", "41": "OR", "42": "PA", "44": "RI",
  "45": "SC", "46": "SD", "47": "TN", "48": "TX", "49": "UT", "50": "VT", "51": "VA", "53": "WA",
  "54": "WV", "55": "WI", "56": "WY", "72": "PR",
};

/**
 * Census metropolitan statistical areas in the states and Washington, DC,
 * using July 2023 OMB county delineations. Micropolitan areas are deliberately
 * left out: 542 extra shapes made the map too granular to read. The 6 Puerto
 * Rico metros are out too — Albers USA omits the island, so they only ever
 * appeared in a detached inset. County membership resolves state ancestry; the
 * map draws official Census boundaries directly rather than hand-merging
 * counties.
 * County codes: "US-C-<5-digit FIPS>". Metro codes: "US-M-<CBSA code>".
 */
export interface PqcUsMetro {
  code: string;
  name: string;
  kind: "metropolitan" | "micropolitan";
  counties: string[];
}

/** Puerto Rico county FIPS codes start with 72. */
const PUERTO_RICO_FIPS = "72";

export const pqcUsMetros: PqcUsMetro[] = officialCbsas
  .filter((area) => area.kind === "metropolitan" &&
    !area.counties.some((c) => c.startsWith(PUERTO_RICO_FIPS)))
  .map((area) => ({ ...area, kind: "metropolitan" as const }));

const metrosByCounty = new Map<string, PqcUsMetro[]>();
for (const metro of pqcUsMetros) {
  for (const county of metro.counties) {
    metrosByCounty.set(county, [...(metrosByCounty.get(county) ?? []), metro]);
  }
}

const stateIndex = new Map<string, { division: PqcUsDivision; region: PqcUsRegion }>();
for (const region of pqcUsRegions) {
  for (const division of region.divisions) {
    for (const state of division.states) {
      stateIndex.set(state, { division, region });
    }
  }
}

export function pqcUsDivisionOfState(
  postal: string,
): { division: PqcUsDivision; region: PqcUsRegion } | undefined {
  return stateIndex.get(postal);
}

/**
 * Every US area code the given code belongs to, most specific first.
 * "US-TX" → ["US-TX", "US-DIV-WSC", "US-REG-S", "US"]
 */
export function pqcUsAreaChain(code: string): string[] {
  if (code === US_NATION_CODE) return [US_NATION_CODE];

  const state = code.match(/^US-([A-Z]{2})$/);
  const postal = state?.[1];
  if (postal) {
    const found = stateIndex.get(postal);
    if (!found) return [code];
    return [code, found.division.code, found.region.code, US_NATION_CODE];
  }

  const county = code.match(/^US-C-(\d{5})$/)?.[1];
  if (county) {
    const postal = US_STATE_FIPS[county.slice(0, 2)];
    const metros = (metrosByCounty.get(county) ?? []).map((m) => m.code);
    return postal ? [code, ...metros, ...pqcUsAreaChain(`US-${postal}`)] : [code, ...metros];
  }

  const metro = pqcUsMetros.find((m) => m.code === code);
  if (metro) {
    const above: string[] = [];
    for (const c of metro.counties) {
      const postal = US_STATE_FIPS[c.slice(0, 2)];
      if (!postal) continue;
      for (const a of pqcUsAreaChain(`US-${postal}`)) if (!above.includes(a)) above.push(a);
    }
    return [code, ...above];
  }

  const division = code.match(/^US-DIV-/);
  if (division) {
    for (const region of pqcUsRegions) {
      const found = region.divisions.find((d) => d.code === code);
      if (found) return [code, region.code, US_NATION_CODE];
    }
    return [code];
  }

  const region = code.match(/^US-REG-/);
  if (region) {
    return pqcUsRegions.some((r) => r.code === code) ? [code, US_NATION_CODE] : [code];
  }

  return [code];
}
