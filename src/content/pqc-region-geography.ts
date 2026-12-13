import { pqcRegions, type PqcRegionGeographyEntry } from "@/content/pqc-index";

export type PqcRegionGeography = PqcRegionGeographyEntry;

/**
 * Representative points computed from official Eurostat NUTS / US Census boundaries
 * during `sync:pqc` and embedded in `pqc-index-data.json`.
 */
export const pqcRegionGeography: Record<string, PqcRegionGeography> =
  Object.fromEntries(
    pqcRegions
      .filter((region): region is typeof region & { geography: PqcRegionGeography } =>
        Boolean(region.geography),
      )
      .map((region) => [region.slug, region.geography]),
  );

export function getPqcRegionGeography(
  slug: string,
): PqcRegionGeography | undefined {
  return pqcRegionGeography[slug];
}
