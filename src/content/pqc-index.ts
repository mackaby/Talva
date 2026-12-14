import rawData from "./pqc-index-data.json";
import type { PqcLocale } from "@/lib/pqc-stats";

export interface PqcBucket {
  sampled: number;
  reachable: number;
  hybrid_pqc: number;
  classical_tls13: number;
  legacy_tls: number;
  unreachable: number;
  hybrid_pqc_pct: number;
  classical_tls13_pct: number;
  legacy_tls_pct: number;
  not_pqc_ready_pct: number;
}

export interface PqcOperationalSummary extends PqcBucket {
  orgs_with_operational: number;
}

export interface PqcTierStat extends PqcBucket {
  tier: "enterprise" | "sme" | "public" | string;
  operational: PqcBucket | null;
}

export interface PqcOpCategoryStat extends PqcBucket {
  category: string;
}

export interface PqcSectorStat extends PqcBucket {
  sector: string;
  operational: PqcBucket | null;
}

export interface PqcChartAssets {
  svg: string | null;
  png: string | null;
}

export interface PqcSamplingMetadata {
  samplingMethod: "stratified_probability" | "exploratory_snapshot";
  methodologyVersion?: string;
  geoCode: string;
  frameSources: string[];
  frameSizeN: number;
  sampledN: number;
  domainsResolved: number;
  cohortFingerprint: string;
  maxSamplingFraction?: number | null;
  minSubgroupCellN?: number | null;
  suppressedBreakdowns?: {
    tiers: number;
    sectors: number;
    operationalCategories: number;
  };
  /** Weighted share with zero hybrid services among organizations with at least one measured service. */
  orgLevelOperationalNotReadyPct: number | null;
  stratifiedHomepageEstimate: {
    weighted_not_ready_pct: number;
    weighted_hybrid_pqc_pct: number;
    se_pct: number;
    moe95_pct: number;
    ci95_lower_pct: number;
    ci95_upper_pct: number;
  } | null;
  operationalClusterEstimate?: {
    weighted_not_ready_pct: number;
    weighted_hybrid_pqc_pct: number;
    moe95_pct: number;
    ci95_lower_pct: number;
    ci95_upper_pct: number;
  } | null;
  emailInfrastructure?: {
    sampledOrgs: number;
    counts: Record<string, number>;
    percentages: Record<string, number>;
  } | null;
  operationalDiscovery?: {
    dnsPrefix: number;
    htmlLink: number;
    probedPrefixCount: number;
    excludedOrphanWebmail?: number;
  } | null;
}

export interface PqcRegionGeographyEntry {
  latitude: number;
  longitude: number;
  countryCodes: string[];
  admin1Codes: string[];
  scope: "country" | "subnational";
}

export interface PqcWaveSnapshot {
  waveId: string;
  cohortFingerprint: string;
  scannedAtUtc: string;
  homepageNotReadyPct: number | null;
  operationalNotReadyPct: number | null;
}

export interface PqcRegionRecord {
  slug: string;
  displayName: string;
  displayNameEn: string;
  country: string;
  continent: "europe" | "north-america" | "other";
  geoLevel?: string;
  mapCodes?: string[];
  geography?: PqcRegionGeographyEntry;
  defaultLocale: PqcLocale;
  locales: PqcLocale[];
  regulatoryAnchor: Partial<Record<PqcLocale, string>>;
  localAngle: Partial<Record<PqcLocale, string>>;
  scannedAtUtc: string;
  opensslVersion: string;
  probeGroups: string;
  hasDualLayer: boolean;
  samplingMetadata: PqcSamplingMetadata;
  waves: PqcWaveSnapshot[];
  samplingFrame: {
    estimatedFirmsInScope: number;
    targetSampleSize: number;
    targetRule: string;
  };
  summary: PqcBucket;
  operationalSummary: PqcOperationalSummary | null;
  combinedSummary: PqcBucket;
  tiers: PqcTierStat[];
  operationalCategories: PqcOpCategoryStat[];
  sectors: PqcSectorStat[];
  charts: Partial<Record<PqcLocale, PqcChartAssets>>;
}

interface RawDataset {
  schemaVersion?: 1;
  generatedAtUtc: string;
  aggregateOnlyVerified: boolean;
  regions: PqcRegionRecord[];
  releases?: PqcRegionRecord[];
}

const dataset = rawData as RawDataset;

export const pqcDatasetMeta = {
  generatedAtUtc: dataset.generatedAtUtc,
  aggregateOnlyVerified: dataset.aggregateOnlyVerified,
};

export const pqcRegions: PqcRegionRecord[] = dataset.regions;

/** All source measurements, including prior months when supplied by the feed. */
export const pqcSourceMeasurements: PqcRegionRecord[] =
  dataset.releases ?? dataset.regions;

export function getPqcRegion(slug: string): PqcRegionRecord | undefined {
  return pqcRegions.find((r) => r.slug === slug);
}

export function getRegionDisplayName(
  region: PqcRegionRecord,
  locale: PqcLocale,
): string {
  if (locale === "en") return region.displayNameEn;
  return region.displayName;
}

export const pqcGlobalStats = (() => {
  const totalRegions = pqcRegions.length;
  const totalHomepages = pqcRegions.reduce(
    (acc, r) => acc + r.summary.reachable,
    0,
  );
  const totalHomepagesHybrid = pqcRegions.reduce(
    (acc, r) => acc + r.summary.hybrid_pqc,
    0,
  );
  const totalOperational = pqcRegions.reduce(
    (acc, r) => acc + (r.operationalSummary?.reachable ?? 0),
    0,
  );
  const totalOperationalHybrid = pqcRegions.reduce(
    (acc, r) => acc + (r.operationalSummary?.hybrid_pqc ?? 0),
    0,
  );

  return {
    totalRegions,
    totalHomepages,
    totalOperational,
    totalEndpoints: totalHomepages + totalOperational,
    homepageNotReadyPct: totalHomepages
      ? Math.round(
          (1000 * (totalHomepages - totalHomepagesHybrid)) / totalHomepages,
        ) / 10
      : 0,
    operationalNotReadyPct: totalOperational
      ? Math.round(
          (1000 * (totalOperational - totalOperationalHybrid)) /
            totalOperational,
        ) / 10
      : 0,
    latestScanIso:
      pqcRegions
        .map((r) => r.scannedAtUtc)
        .sort()
        .at(-1) ?? dataset.generatedAtUtc,
  };
})();
