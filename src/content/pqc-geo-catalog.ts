import rawCatalog from "./pqc-geo-catalog.json";
import { areaChain } from "@/lib/pqc-map-areas";

export type PqcGeoLevel = "country" | "region" | "division" | "admin1" | "nuts1" | "nuts2" | "nuts3";

const GEO_LEVELS: PqcGeoLevel[] = ["country", "region", "division", "admin1", "nuts1", "nuts2", "nuts3"];

export const pqcGeoLevelLabels: Record<PqcGeoLevel, string> = {
  country: "Country",
  region: "Regions",
  division: "Divisions",
  admin1: "States",
  nuts1: "NUTS 1",
  nuts2: "NUTS 2",
  nuts3: "NUTS 3",
};

export interface PqcGeoUnit {
  geoCode: string;
  countryCode: string;
  countryName: string;
  label: string;
  geoLevel: PqcGeoLevel;
  mapCodes: string[];
  frameSizeN: number;
  plannedSampleN: number;
  expectedMoe95Pp: number | null;
  publishedSlug: string | null;
}

interface RawGeoUnit {
  geo_code: string;
  map_codes?: string[];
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
  schema_version?: number;
  supported_map_levels?: Record<string, unknown>;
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
    geoLevel: (GEO_LEVELS as string[]).includes(raw.geo_level) ? (raw.geo_level as PqcGeoLevel) : "country",
    mapCodes: raw.map_codes ?? [],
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

const byMapCode = new Map<string, PqcGeoUnit>();
for (const unit of [...pqcCountries, ...pqcSubnationalRegions]) {
  for (const code of unit.mapCodes) if (!byMapCode.has(code)) byMapCode.set(code, unit);
}

/** The catalog unit whose map_codes list this exact map polygon ID. */
export function findGeoUnitByMapCode(mapCode: string): PqcGeoUnit | undefined {
  return byMapCode.get(mapCode);
}

/** Nearest requestable unit for a polygon: the polygon itself, then each wider area, then the country. */
export function findNearestSupportedUnit(mapCode: string, countryCode: string): PqcGeoUnit | undefined {
  for (const code of areaChain(mapCode)) {
    const unit = byMapCode.get(code);
    if (unit) return unit;
  }
  return pqcCountries.find((c) => c.geoCode === countryCode);
}
