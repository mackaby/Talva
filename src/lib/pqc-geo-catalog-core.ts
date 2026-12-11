import { areaChain } from "@/lib/pqc-map-areas";

/**
 * Pure helpers over the owner-supplied request catalogue (schema v3). The data
 * itself is injected: the server imports the JSON, the browser fetches a
 * minified copy lazily so the catalogue never enters the main bundle.
 */
export type PqcGeoLevel = "country" | "region" | "division" | "admin1" | "metro" | "nuts1" | "nuts2" | "nuts3";

const GEO_LEVELS: PqcGeoLevel[] = ["country", "region", "division", "admin1", "metro", "nuts1", "nuts2", "nuts3"];

export const pqcGeoLevelLabels: Record<PqcGeoLevel, string> = {
  country: "Country",
  region: "Regions",
  division: "Divisions",
  admin1: "States",
  metro: "Metros",
  nuts1: "NUTS 1",
  nuts2: "NUTS 2",
  nuts3: "NUTS 3",
};

export interface PqcGeoUnit {
  geoCode: string;
  parentGeoCode: string | null;
  countryCode: string;
  countryName: string;
  label: string;
  geoLevel: PqcGeoLevel;
  mapCodes: string[];
  frameSizeN: number;
  overtureVerifiedN?: number;
  plannedSampleN: number;
  expectedMoe95Pp: number | null;
  publishedSlug: string | null;
}

export interface RawGeoUnit {
  geo_code: string;
  parent_geo_code?: string | null;
  map_codes?: string[];
  country_code: string;
  country_name: string;
  label: string;
  geo_level: string;
  frame_size_n: number;
  overture_verified_n?: number;
  planned_sample_n: number;
  expected_moe95_pp: number | null;
  published_slug: string | null;
}

export interface RawGeoCatalog {
  schema_version?: number;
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
  const label = raw.geo_level === "country" && raw.label === raw.country_code ? countryName : raw.label;
  return {
    geoCode: raw.geo_code,
    parentGeoCode: raw.parent_geo_code ?? (raw.geo_level === "country" ? null : raw.country_code),
    countryCode: raw.country_code,
    countryName,
    label,
    geoLevel: (GEO_LEVELS as string[]).includes(raw.geo_level) ? (raw.geo_level as PqcGeoLevel) : "country",
    mapCodes: raw.map_codes ?? [],
    frameSizeN: raw.frame_size_n,
    ...(raw.overture_verified_n != null ? { overtureVerifiedN: raw.overture_verified_n } : {}),
    plannedSampleN: raw.planned_sample_n,
    expectedMoe95Pp: raw.expected_moe95_pp,
    publishedSlug: raw.published_slug,
  };
}

const PRIORITY_COUNTRIES = ["SE", "NO", "DK", "FI", "DE", "GB", "US", "NL", "FR", "CH"];

export function createPqcGeoCatalog(raw: RawGeoCatalog) {
  const countries = raw.countries.map(mapUnit);
  const regions = raw.regions.map(mapUnit);
  const byCode = new Map<string, PqcGeoUnit>();
  for (const unit of [...countries, ...regions]) if (!byCode.has(unit.geoCode)) byCode.set(unit.geoCode, unit);
  const byMapCode = new Map<string, PqcGeoUnit>();
  for (const unit of [...countries, ...regions]) {
    for (const code of unit.mapCodes) if (!byMapCode.has(code)) byMapCode.set(code, unit);
  }

  const countriesOrdered = [
    ...PRIORITY_COUNTRIES.map((code) => countries.find((c) => c.countryCode === code)).filter(
      (c): c is PqcGeoUnit => Boolean(c),
    ),
    ...countries
      .filter((c) => !PRIORITY_COUNTRIES.includes(c.countryCode))
      .sort((a, b) => a.countryName.localeCompare(b.countryName)),
  ];

  const findGeoUnitByCode = (geoCode: string) => byCode.get(geoCode);
  /** The catalog unit whose map_codes list this exact map polygon ID (UK → GB, EL → GR). */
  const findGeoUnitByMapCode = (mapCode: string) => byMapCode.get(mapCode);

  /** The unit and every parent up to its country, most specific first. */
  const getAncestorChain = (geoCode: string): PqcGeoUnit[] => {
    const out: PqcGeoUnit[] = [];
    let unit = byCode.get(geoCode);
    while (unit && !out.includes(unit)) {
      out.push(unit);
      unit = unit.parentGeoCode ? byCode.get(unit.parentGeoCode) : undefined;
    }
    return out;
  };

  /** Nearest requestable unit for a polygon: the polygon itself, then each wider map area, then the country. */
  const findNearestSupportedUnit = (mapCode: string, countryCode: string): PqcGeoUnit | undefined => {
    for (const code of areaChain(mapCode)) {
      const unit = byMapCode.get(code);
      if (unit) return unit;
    }
    return byCode.get(countryCode);
  };

  const getSubnationalUnitsForCountry = (countryCode: string) =>
    regions.filter((r) => r.countryCode === countryCode).sort((a, b) => b.frameSizeN - a.frameSizeN);

  return {
    meta: {
      source: raw.source,
      totalIndexedOrgs: raw.total_indexed_orgs,
      countryCount: raw.country_count,
      subnationalCount: raw.subnational_count,
    },
    countries,
    regions,
    countriesOrdered,
    findGeoUnitByCode,
    findGeoUnitByMapCode,
    getAncestorChain,
    findNearestSupportedUnit,
    getSubnationalUnitsForCountry,
  };
}

export type PqcGeoCatalog = ReturnType<typeof createPqcGeoCatalog>;
