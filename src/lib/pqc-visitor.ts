import type { PqcRegionRecord } from "@/content/pqc-index";
import { getPqcRegionGeography } from "@/content/pqc-region-geography";

export interface PqcVisitorLocation {
  city: string | null;
  region: string | null;
  regionCode: string | null;
  countryCode: string | null;
  latitude: number | null;
  longitude: number | null;
}

export type PqcRegionMatchBasis = "region" | "nearest" | "country";

export interface PqcRegionMatch {
  region: PqcRegionRecord;
  basis: PqcRegionMatchBasis;
}

export interface PqcVisitorRegionResult {
  status: "located" | "unavailable";
  place: string | null;
  countryCode: string | null;
  regionSlug: string | null;
  matchBasis: PqcRegionMatchBasis | null;
}

function distanceSquared(
  latitudeA: number,
  longitudeA: number,
  latitudeB: number,
  longitudeB: number,
): number {
  // Sufficient for choosing between representative regional points; not a navigation distance.
  const latitudeScale = 111;
  const longitudeScale =
    111 * Math.cos((((latitudeA + latitudeB) / 2) * Math.PI) / 180);
  const latitudeDelta = (latitudeA - latitudeB) * latitudeScale;
  const longitudeDelta = (longitudeA - longitudeB) * longitudeScale;
  return latitudeDelta ** 2 + longitudeDelta ** 2;
}

function nearestRegion(
  location: PqcVisitorLocation,
  candidates: PqcRegionRecord[],
  basis: PqcRegionMatchBasis,
): PqcRegionMatch | null {
  if (!candidates.length) return null;
  if (location.latitude === null || location.longitude === null) {
    return candidates.length === 1 && candidates[0]
      ? { region: candidates[0], basis }
      : null;
  }

  const ranked = candidates
    .map((region) => {
      const geography = getPqcRegionGeography(region.slug);
      if (!geography) return null;
      return {
        region,
        distance: distanceSquared(
          location.latitude!,
          location.longitude!,
          geography.latitude,
          geography.longitude,
        ),
      };
    })
    .filter((item): item is { region: PqcRegionRecord; distance: number } =>
      Boolean(item),
    )
    .sort((a, b) => a.distance - b.distance);

  return ranked[0] ? { region: ranked[0].region, basis } : null;
}

/** Matches only within the visitor's country; a distant report in another country is never presented as local. */
export function matchPqcRegion(
  location: PqcVisitorLocation,
  regions: PqcRegionRecord[],
): PqcRegionMatch | null {
  const countryCode = location.countryCode?.toUpperCase();
  if (!countryCode) return null;

  const candidates = regions.filter((region) =>
    getPqcRegionGeography(region.slug)?.countryCodes.includes(countryCode),
  );
  if (!candidates.length) return null;

  const admin1Code = location.regionCode
    ? `${countryCode}-${location.regionCode.toUpperCase()}`
    : null;
  if (admin1Code) {
    const exact = candidates.filter((region) =>
      getPqcRegionGeography(region.slug)?.admin1Codes.includes(admin1Code),
    );
    const exactMatch = nearestRegion(location, exact, "region");
    if (exactMatch) return exactMatch;
  }

  if (location.latitude !== null && location.longitude !== null) {
    const nearest = nearestRegion(location, candidates, "nearest");
    if (nearest) return nearest;
  }

  const national = candidates.find(
    (region) => getPqcRegionGeography(region.slug)?.scope === "country",
  );
  if (national) return { region: national, basis: "country" };

  return nearestRegion(location, candidates, "country");
}

export function formatPqcVisitorPlace(
  location: PqcVisitorLocation,
  countryName: string | null,
): string | null {
  const parts = [location.city, location.region, countryName]
    .map((part) => part?.trim() || null)
    .filter((part): part is string => Boolean(part));
  const unique = parts.filter((part, index) => parts.indexOf(part) === index);
  return unique.length ? unique.join(", ") : countryName;
}
