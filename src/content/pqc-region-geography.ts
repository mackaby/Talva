export interface PqcRegionGeography {
  /** Representative point for the published dataset, not a measurement boundary. */
  latitude: number;
  longitude: number;
  countryCodes: string[];
  admin1Codes: string[];
  scope: "country" | "subnational";
}

/**
 * Representative points use Natural Earth's public-domain populated-place data.
 * Region labels and measurements still come from pqc-index-data.json.
 * Source: https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_10m_populated_places_simple.geojson
 */
export const pqcRegionGeography: Record<string, PqcRegionGeography> = {
  "skane-oresund": {
    latitude: 55.599424,
    longitude: 13.02306,
    countryCodes: ["SE", "DK"],
    admin1Codes: ["SE-M", "DK-84"],
    scope: "subnational",
  },
  "sweden-national": {
    latitude: 59.324127,
    longitude: 18.0663,
    countryCodes: ["SE"],
    admin1Codes: [],
    scope: "country",
  },
  "uk-scotland": {
    latitude: 55.948328,
    longitude: -3.219091,
    countryCodes: ["GB"],
    admin1Codes: ["GB-SCT"],
    scope: "subnational",
  },
  "de-munich": {
    latitude: 48.131888,
    longitude: 11.573048,
    countryCodes: ["DE"],
    admin1Codes: ["DE-BY"],
    scope: "subnational",
  },
  "us-massachusetts": {
    latitude: 42.331906,
    longitude: -71.07196,
    countryCodes: ["US"],
    admin1Codes: ["US-MA"],
    scope: "subnational",
  },
  "us-colorado": {
    latitude: 39.741134,
    longitude: -104.985962,
    countryCodes: ["US"],
    admin1Codes: ["US-CO"],
    scope: "subnational",
  },
  "us-maryland": {
    latitude: 39.281516,
    longitude: -76.614582,
    countryCodes: ["US"],
    admin1Codes: ["US-MD"],
    scope: "subnational",
  },
  "us-washington": {
    latitude: 47.600423,
    longitude: -122.315322,
    countryCodes: ["US"],
    admin1Codes: ["US-WA"],
    scope: "subnational",
  },
  "us-florida": {
    latitude: 25.789557,
    longitude: -80.226052,
    countryCodes: ["US"],
    admin1Codes: ["US-FL"],
    scope: "subnational",
  },
  "us-illinois": {
    latitude: 41.847961,
    longitude: -87.635237,
    countryCodes: ["US"],
    admin1Codes: ["US-IL"],
    scope: "subnational",
  },
  "us-new-york": {
    latitude: 42.653744,
    longitude: -73.757553,
    countryCodes: ["US"],
    admin1Codes: ["US-NY"],
    scope: "subnational",
  },
  "us-texas": {
    latitude: 30.268895,
    longitude: -97.744724,
    countryCodes: ["US"],
    admin1Codes: ["US-TX"],
    scope: "subnational",
  },
};

export function getPqcRegionGeography(
  slug: string,
): PqcRegionGeography | undefined {
  return pqcRegionGeography[slug];
}
