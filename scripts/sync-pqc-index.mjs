#!/usr/bin/env node
/**
 * Syncs aggregate Post-Quantum Readiness datasets and press-ready SVG/PNG charts
 * from `../Talva Growth/regional_charts/` into `Talva Web`:
 *   - Automatically ingests ANY region present in `regions.json` with a `scan_results.json`
 *     (zero manual code edits needed to publish a new linkable `/pqc-index/<region>` page).
 *   - Strips individual organization/endpoint identities (strict aggregate-only reporting).
 *   - Copies localized SV/EN/DE SVG and 2x PNG charts into `public/pqc-index/charts/`.
 *
 * Usage:
 *   npm run sync:pqc
 *   TALVA_REGIONAL_CHARTS_DIR=/path/to/regional_charts node scripts/sync-pqc-index.mjs
 *   TALVA_PQC_SOURCE_URL=https://research.example/releases.json npm run sync:pqc
 *
 * Remote source bundles use the public aggregate pqc-index-data.json contract.
 * Generation archives dated releases and assets; the published site makes no runtime API calls.
 */

import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = resolve(__dirname, "..");
const CHARTS_ROOT = process.env.TALVA_REGIONAL_CHARTS_DIR
  ? resolve(process.env.TALVA_REGIONAL_CHARTS_DIR)
  : resolve(WEB_ROOT, "../Talva Growth/regional_charts");

const REGIONS_JSON = resolve(CHARTS_ROOT, "regions.json");
const OUTPUT_DIR = resolve(CHARTS_ROOT, "output");
const DEST_DATA = resolve(WEB_ROOT, "src/content/pqc-index-data.json");
const DEST_CHARTS = resolve(WEB_ROOT, "public/pqc-index/charts");

/** Optional known sampling-frame sizes; new regions default cleanly to 1,000 (target n=500). */
const KNOWN_FIRMS_IN_SCOPE = {
  "skane-oresund": 900,
  "sweden-national": 4500,
  "uk-scotland": 1400,
  "de-munich": 3200,
  "us-massachusetts": 2800,
  "us-new-york": 640,
  "us-maryland": 1900,
  "us-florida": 2100,
  "us-illinois": 3600,
  "us-texas": 1600,
  "us-colorado": 1500,
  "us-washington": 2200,
};

function inferContinent(slug, country, explicit) {
  if (
    explicit === "europe" ||
    explicit === "north-america" ||
    explicit === "other"
  ) {
    return explicit;
  }
  const c = String(country ?? "").toLowerCase();
  if (
    slug.startsWith("us-") ||
    c.includes("united states") ||
    c.includes("canada")
  ) {
    return "north-america";
  }
  if (
    slug.startsWith("se-") ||
    slug.startsWith("skane") ||
    slug.startsWith("sweden") ||
    slug.startsWith("uk-") ||
    slug.startsWith("de-") ||
    slug.startsWith("dk-") ||
    slug.startsWith("no-") ||
    slug.startsWith("fi-") ||
    slug.startsWith("eu-") ||
    c.includes("sweden") ||
    c.includes("denmark") ||
    c.includes("germany") ||
    c.includes("united kingdom") ||
    c.includes("norway") ||
    c.includes("finland") ||
    c.includes("france") ||
    c.includes("netherlands")
  ) {
    return "europe";
  }
  return "other";
}

function sanitizeBucket(bucket) {
  if (!bucket || typeof bucket !== "object") return null;
  return {
    sampled: Number(bucket.sampled ?? 0),
    reachable: Number(bucket.reachable ?? 0),
    hybrid_pqc: Number(bucket.hybrid_pqc ?? 0),
    classical_tls13: Number(bucket.classical_tls13 ?? 0),
    legacy_tls: Number(bucket.legacy_tls ?? 0),
    unreachable: Number(bucket.unreachable ?? 0),
    hybrid_pqc_pct: Number(bucket.hybrid_pqc_pct ?? 0),
    classical_tls13_pct: Number(bucket.classical_tls13_pct ?? 0),
    legacy_tls_pct: Number(bucket.legacy_tls_pct ?? 0),
    not_pqc_ready_pct: Number(bucket.not_pqc_ready_pct ?? 0),
  };
}

function runReleaseGenerator() {
  const result = spawnSync("bun", ["scripts/generate-pqc-releases.ts"], {
    cwd: WEB_ROOT,
    stdio: "inherit",
  });
  if (result.status !== 0) throw new Error("PQC release generation failed");
}

function assertAggregateOnly(value, path = "bundle") {
  const forbidden = new Set([
    "endpoints",
    "probed_host",
    "registry_id",
    "org_name",
    "domain",
  ]);
  if (Array.isArray(value)) {
    value.forEach((item, index) =>
      assertAggregateOnly(item, `${path}[${index}]`),
    );
    return;
  }
  if (!value || typeof value !== "object") return;
  for (const [key, child] of Object.entries(value)) {
    if (forbidden.has(key))
      throw new Error(`Non-aggregate field rejected at ${path}.${key}`);
    assertAggregateOnly(child, `${path}.${key}`);
  }
}

function measurementId(region) {
  return `${region.slug}/${String(region.scannedAtUtc).slice(0, 10)}`;
}

function latestMeasurements(regions) {
  const latest = new Map();
  for (const region of regions) {
    const current = latest.get(region.slug);
    if (!current || String(region.scannedAtUtc) > String(current.scannedAtUtc)) {
      latest.set(region.slug, region);
    }
  }
  return [...latest.values()];
}

async function syncRemoteBundle() {
  const sourceUrl = process.env.TALVA_PQC_SOURCE_URL;
  if (!sourceUrl || !sourceUrl.startsWith("https://")) {
    throw new Error("TALVA_PQC_SOURCE_URL must be a public HTTPS URL");
  }
  const response = await fetch(sourceUrl, {
    headers: { accept: "application/json" },
  });
  if (!response.ok)
    throw new Error(`PQC source returned HTTP ${response.status}`);
  const payload = await response.json();
  const hasCurrentRegions = Array.isArray(payload.regions);
  const hasReleaseHistory = Array.isArray(payload.releases);
  if (
    payload.aggregateOnlyVerified !== true ||
    (!hasCurrentRegions && !hasReleaseHistory)
  ) {
    throw new Error(
      "PQC source must be an aggregate-only bundle with regions or releases",
    );
  }
  assertAggregateOnly(payload);
  const suppliedReleases = hasReleaseHistory
    ? payload.releases
    : payload.regions;
  const suppliedCurrent = hasCurrentRegions
    ? payload.regions
    : latestMeasurements(suppliedReleases);
  for (const region of [...suppliedReleases, ...suppliedCurrent]) {
    if (!/^[a-z0-9-]+$/.test(String(region.slug)))
      throw new Error("Invalid region slug");
    if (!/^\d{4}-\d{2}-\d{2}T/.test(String(region.scannedAtUtc))) {
      throw new Error(`Missing measurement timestamp for ${region.slug}`);
    }
  }
  const releasesById = new Map(
    suppliedReleases.map((region) => [measurementId(region), region]),
  );
  for (const region of suppliedCurrent) {
    releasesById.set(measurementId(region), region);
  }
  const normalized = {
    schemaVersion: 1,
    generatedAtUtc: payload.generatedAtUtc,
    aggregateOnlyVerified: true,
    regions: suppliedCurrent,
    releases: [...releasesById.values()],
  };
  writeFileSync(DEST_DATA, `${JSON.stringify(normalized, null, 2)}\n`, "utf8");
  console.log(
    `Downloaded ${normalized.regions.length} current regions and ${normalized.releases.length} dated measurements -> ${DEST_DATA}`,
  );
  runReleaseGenerator();
}

async function main() {
  if (process.env.TALVA_PQC_SOURCE_URL) {
    await syncRemoteBundle();
    return;
  }
  if (!existsSync(REGIONS_JSON)) {
    throw new Error(`Could not find regions.json at ${REGIONS_JSON}`);
  }

  mkdirSync(DEST_CHARTS, { recursive: true });
  const regionsConfig = JSON.parse(readFileSync(REGIONS_JSON, "utf8"));
  const exportedRegions = [];

  for (const [slug, cfg] of Object.entries(regionsConfig)) {
    const regionOutDir = resolve(OUTPUT_DIR, slug);
    const aggPublicPath = resolve(regionOutDir, "aggregate_public.json");
    const scanPath = existsSync(aggPublicPath)
      ? aggPublicPath
      : resolve(regionOutDir, "scan_results.json");
    if (!existsSync(scanPath)) {
      console.warn(`Skipping ${slug}: missing ${scanPath}`);
      continue;
    }

    const scan = JSON.parse(readFileSync(scanPath, "utf8"));
    const locales =
      Array.isArray(cfg.locales) && cfg.locales.length > 0
        ? cfg.locales
        : ["en"];
    const charts = {};

    for (const loc of locales) {
      const svgName = `${slug}_pqc_readiness_${loc}.svg`;
      const pngName = `${slug}_pqc_readiness_${loc}.png`;
      const srcSvg = resolve(regionOutDir, svgName);
      const srcPng = resolve(regionOutDir, pngName);

      if (existsSync(srcSvg)) {
        copyFileSync(srcSvg, resolve(DEST_CHARTS, svgName));
      }
      if (existsSync(srcPng)) {
        copyFileSync(srcPng, resolve(DEST_CHARTS, pngName));
      }

      charts[loc] = {
        svg: existsSync(srcSvg) ? `/pqc-index/charts/${svgName}` : null,
        png: existsSync(srcPng) ? `/pqc-index/charts/${pngName}` : null,
      };
    }

    const opSummaryRaw = scan.operational_summary ?? null;
    const hasOperational = Boolean(
      opSummaryRaw && Number(opSummaryRaw.reachable ?? 0) > 0,
    );
    const estimatedFirmsInScope = Number(
      cfg.estimated_firms_in_scope ?? KNOWN_FIRMS_IN_SCOPE[slug] ?? 1000,
    );
    const targetSampleSize = Math.min(
      500,
      Math.round(estimatedFirmsInScope * 0.5),
    );
    const targetRule =
      targetSampleSize < 500
        ? `50% of local in-scope organizations (${targetSampleSize} of ~${estimatedFirmsInScope})`
        : `500 organizations (from ~${estimatedFirmsInScope.toLocaleString("en-US")} in scope)`;

    const sm = scan.sampling_metadata ?? null;
    const samplingMetadata = {
      samplingMethod:
        sm?.sampling_method === "stratified_probability"
          ? "stratified_probability"
          : "exploratory_snapshot",
      geoCode: String(sm?.geo_code ?? slug),
      frameSources: Array.isArray(sm?.frame_sources) ? sm.frame_sources : [],
      frameSizeN: Number(sm?.frame_size_n ?? scan.summary?.sampled ?? 0),
      sampledN: Number(sm?.sampled_n ?? scan.summary?.sampled ?? 0),
      domainsResolved: Number(
        sm?.domains_resolved ?? scan.summary?.sampled ?? 0,
      ),
      cohortFingerprint: String(sm?.cohort_fingerprint ?? ""),
      orgLevelOperationalNotReadyPct:
        typeof sm?.org_level_operational_not_ready_pct === "number"
          ? sm.org_level_operational_not_ready_pct
          : null,
      stratifiedHomepageEstimate: sm?.stratified_homepage_estimate ?? null,
    };

    const waves = Array.isArray(scan.waves)
      ? scan.waves.map((w) => ({
          waveId: String(w.wave_id ?? ""),
          cohortFingerprint: String(w.cohort_fingerprint ?? ""),
          scannedAtUtc: String(w.scanned_at_utc ?? ""),
          homepageNotReadyPct:
            typeof w.homepage_not_ready_pct === "number"
              ? w.homepage_not_ready_pct
              : null,
          operationalNotReadyPct:
            typeof w.operational_not_ready_pct === "number"
              ? w.operational_not_ready_pct
              : null,
        }))
      : [];

    exportedRegions.push({
      slug,
      displayName: cfg.display_name,
      displayNameEn: cfg.display_name_en ?? cfg.display_name,
      country: cfg.country ?? "",
      continent: inferContinent(slug, cfg.country, cfg.continent),
      defaultLocale: cfg.default_locale ?? locales[0],
      locales,
      regulatoryAnchor: cfg.regulatory_anchor ?? {},
      localAngle: cfg.local_angle ?? {},
      scannedAtUtc: scan.scanned_at_utc,
      opensslVersion: scan.openssl_version,
      probeGroups: scan.probe_groups,
      hasDualLayer: hasOperational,
      samplingMetadata,
      waves,
      samplingFrame: {
        estimatedFirmsInScope,
        targetSampleSize,
        targetRule,
      },
      summary: sanitizeBucket(scan.summary),
      operationalSummary: hasOperational
        ? {
            ...sanitizeBucket(opSummaryRaw),
            orgs_with_operational: Number(
              opSummaryRaw.orgs_with_operational ?? 0,
            ),
          }
        : null,
      combinedSummary: scan.combined_summary
        ? sanitizeBucket(scan.combined_summary)
        : sanitizeBucket(scan.summary),
      tiers: Array.isArray(scan.tiers)
        ? scan.tiers.map((t) => ({
            tier: t.tier,
            ...sanitizeBucket(t),
            operational: t.operational ? sanitizeBucket(t.operational) : null,
          }))
        : [],
      operationalCategories: Array.isArray(scan.operational_categories)
        ? scan.operational_categories.map((c) => ({
            category: c.category,
            ...sanitizeBucket(c),
          }))
        : [],
      sectors: Array.isArray(scan.sectors)
        ? scan.sectors.map((s) => ({
            sector: s.sector,
            ...sanitizeBucket(s),
            operational:
              s.operational && Number(s.operational.reachable ?? 0) > 0
                ? sanitizeBucket(s.operational)
                : null,
          }))
        : [],
      charts,
    });
  }

  const payload = {
    schemaVersion: 1,
    generatedAtUtc: new Date().toISOString().replace(/\.\d{3}Z$/, "Z"),
    aggregateOnlyVerified: true,
    regions: exportedRegions,
    releases: exportedRegions,
  };

  writeFileSync(DEST_DATA, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(
    `Synced ${exportedRegions.length} regions (aggregate-only) -> ${DEST_DATA}`,
  );
  console.log(`Copied press SVG/PNG charts -> ${DEST_CHARTS}`);
  runReleaseGenerator();
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
