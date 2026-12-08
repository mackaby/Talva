import rawCatalog from "./pqc-geo-catalog.json";

export type PqcGeoLevel = "country" | "admin1" | "metro";

export interface PqcGeoUnit {
  geoCode: string;
  countryCode: string;
  countryName: string;
  label: string;
  geoLevel: PqcGeoLevel;
  frameSizeN: number;
  plannedSampleN: number;
  expectedMoe95Pp: number | null;
  publishedSlug: string | null;
}

interface RawGeoUnit {
  geo_code: string;
  country_code: string;
  country_name: string;
  label: string;
  geo_level: string;
  frame_size_n: number;
  planned_sample_n: number;
  expected_moe95_pp: number | null;
  published_slug: string | null;
}

interface RawGeoCatalog {
  source: string;
  total_indexed_orgs: number;
  country_count: number;
  subnational_count: number;
  countries: RawGeoUnit[];
  regions: RawGeoUnit[];
}

const regionDisplayNames =
  typeof Intl !== "undefined" && typeof Intl.DisplayNames === "function"
    ? new Intl.DisplayNames(["en"], { type: "region" })
    : null;

function resolveCountryName(code: string, fallback: string): string {
  if (fallback && fallback !== code) return fallback;
  try {
    return regionDisplayNames?.of(code) ?? fallback;
  } catch {
    return fallback;
  }
}

function mapUnit(raw: RawGeoUnit): PqcGeoUnit {
  const countryName = resolveCountryName(raw.country_code, raw.country_name);
  const label =
    raw.geo_level === "country" && raw.label === raw.country_code
      ? countryName
      : raw.label;
  return {
    geoCode: raw.geo_code,
    countryCode: raw.country_code,
    countryName,
    label,
    geoLevel:
      raw.geo_level === "metro" || raw.geo_level === "admin1"
        ? raw.geo_level
        : "country",
    frameSizeN: raw.frame_size_n,
    plannedSampleN: raw.planned_sample_n,
    expectedMoe95Pp: raw.expected_moe95_pp,
    publishedSlug: raw.published_slug,
  };
}

const parsed = rawCatalog as RawGeoCatalog;

export const pqcGeoCatalogMeta = {
  source: parsed.source,
  totalIndexedOrgs: parsed.total_indexed_orgs,
  countryCount: parsed.country_count,
  subnationalCount: parsed.subnational_count,
};

export const pqcCountries: PqcGeoUnit[] = parsed.countries.map(mapUnit);
export const pqcSubnationalRegions: PqcGeoUnit[] = parsed.regions.map(mapUnit);

const PRIORITY_COUNTRIES = [
  "SE",
  "NO",
  "DK",
  "FI",
  "DE",
  "GB",
  "US",
  "NL",
  "FR",
  "CH",
];

export const pqcCountriesOrdered: PqcGeoUnit[] = [
  ...PRIORITY_COUNTRIES.map((code) =>
    pqcCountries.find((c) => c.countryCode === code),
  ).filter((c): c is PqcGeoUnit => Boolean(c)),
  ...pqcCountries
    .filter((c) => !PRIORITY_COUNTRIES.includes(c.countryCode))
    .sort((a, b) => a.countryName.localeCompare(b.countryName)),
];

export function getSubnationalUnitsForCountry(
  countryCode: string,
): PqcGeoUnit[] {
  return pqcSubnationalRegions
    .filter((r) => r.countryCode === countryCode)
    .sort((a, b) => b.frameSizeN - a.frameSizeN);
}

export function findGeoUnitByCode(geoCode: string): PqcGeoUnit | undefined {
  return (
    pqcSubnationalRegions.find((r) => r.geoCode === geoCode) ??
    pqcCountries.find((c) => c.geoCode === geoCode)
  );
}
