/**
 * US Census Bureau regions and divisions. The EU map gets its area hierarchy
 * from NUTS (country → NUTS 1 → NUTS 2 → NUTS 3); this gives the United States
 * the same shape: country → region → division → state.
 *
 * This module holds static reference data only, so the boundary generator in
 * scripts/build-pqc-us-areas.ts can import it directly.
 */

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
