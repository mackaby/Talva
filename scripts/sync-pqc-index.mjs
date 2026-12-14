#!/usr/bin/env node
/**
 * Syncs verified aggregate Post-Quantum Readiness datasets and neutral press-ready
 * SVG/PNG charts from `../Talva Growth/regional_charts/web/` into `Talva Web`:
 *   - Automatically ingests every published report from `web/summary-index.json` +
 *     `web/reports/<geo_code>.json` (Methodology v2 strict partial probability samples).
 *   - Computes representative centroids from official TopoJSON boundaries in
 *     `public/pqc-index/geo/` and updates `published_slug` in `pqc-geo-catalog.json`.
 *   - Enforces strict aggregate-only & small-cell disclosure controls (zero org identifiers).
 *   - Copies neutral localized SVG and 2x PNG charts into `public/pqc-index/charts/`.
 *
 * Usage:
 *   npm run sync:pqc
 *   TALVA_PQC_REPLACE=1 npm run sync:pqc
 *   TALVA_PQC_SOURCE_URL=https://research.example/releases.json npm run sync:pqc
 */

import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { geoCentroid } from "d3-geo";
import { feature } from "topojson-client";

const __dirname = dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = resolve(__dirname, "..");
const CHARTS_ROOT = process.env.TALVA_REGIONAL_CHARTS_DIR
  ? resolve(process.env.TALVA_REGIONAL_CHARTS_DIR)
  : resolve(WEB_ROOT, "../Talva Growth/regional_charts");

const V2_WEB_DIR = resolve(CHARTS_ROOT, "web");
const V2_SUMMARY_JSON = resolve(V2_WEB_DIR, "summary-index.json");
const V2_REPORTS_DIR = resolve(V2_WEB_DIR, "reports");
const V2_CHARTS_DIR = resolve(V2_WEB_DIR, "charts");

const DEST_DATA = resolve(WEB_ROOT, "src/content/pqc-index-data.json");
const DEST_CHARTS = resolve(WEB_ROOT, "public/pqc-index/charts");
const GEO_CATALOG_SRC = resolve(WEB_ROOT, "src/content/pqc-geo-catalog.json");
const REPLACE_MODE =
  process.argv.includes("--replace") || process.env.TALVA_PQC_REPLACE === "1";

const COUNTRY_META = {
  SE: {
    nameEn: "Sweden",
    nameLocal: "Sverige",
    continent: "europe",
    defaultLocale: "sv",
    locales: ["sv", "en"],
    reg: {
      sv: "MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)",
      en: "Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)",
    },
  },
  DK: {
    nameEn: "Denmark",
    nameLocal: "Danmark",
    continent: "europe",
    defaultLocale: "en",
    locales: ["en"],
    reg: { en: "EU Post-Quantum Cryptography Roadmap (2026–2030)" },
  },
  NO: {
    nameEn: "Norway",
    nameLocal: "Norge",
    continent: "europe",
    defaultLocale: "en",
    locales: ["en"],
    reg: { en: "NSM / EU Post-Quantum Cryptography Roadmap (2026–2030)" },
  },
  FI: {
    nameEn: "Finland",
    nameLocal: "Suomi",
    continent: "europe",
    defaultLocale: "en",
    locales: ["en"],
    reg: { en: "Traficom NCSC-FI / EU PQC Roadmap (2026–2030)" },
  },
  DE: {
    nameEn: "Germany",
    nameLocal: "Deutschland",
    continent: "europe",
    defaultLocale: "de",
    locales: ["de", "en"],
    reg: {
      de: "BSI TR-02102 / EU PQC-Roadmap (2026–2030)",
      en: "BSI TR-02102 / EU Post-Quantum Cryptography Roadmap (2026–2030)",
    },
  },
  GB: {
    nameEn: "United Kingdom",
    nameLocal: "United Kingdom",
    continent: "europe",
    defaultLocale: "en",
    locales: ["en"],
    reg: { en: "UK NCSC Post-Quantum Cryptography Timelines (2028–2035)" },
  },
  US: {
    nameEn: "United States",
    nameLocal: "United States",
    continent: "north-america",
    defaultLocale: "en",
    locales: ["en"],
    reg: { en: "NSA CNSA 2.0 & NIST FIPS 203 (ML-KEM) Transition" },
  },
};

/** Swedish NUTS-3 to ISO 3166-2 county codes for visitor geolocation matching. */
const SE_NUTS3_TO_ISO = {
  SE110: "SE-AB",
  SE121: "SE-C",
  SE122: "SE-D",
  SE123: "SE-E",
  SE124: "SE-T",
  SE125: "SE-U",
  SE211: "SE-F",
  SE212: "SE-G",
  SE213: "SE-H",
  SE214: "SE-I",
  SE221: "SE-K",
  SE224: "SE-M",
  SE231: "SE-N",
  SE232: "SE-O",
  SE311: "SE-S",
  SE312: "SE-W",
  SE313: "SE-X",
  SE321: "SE-Y",
  SE322: "SE-Z",
  SE331: "SE-AC",
  SE332: "SE-BD",
};

function slugify(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ä/gi, "a")
    .replace(/å/gi, "a")
    .replace(/ö/gi, "o")
    .replace(/ø/gi, "o")
    .replace(/æ/gi, "ae")
    .replace(/ß/gi, "ss")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function slugForReport(report) {
  const code = slugify(report.geo_code);
  const name = slugify(report.name);
  if (report.geo_level === "country") {
    return `${code}-${name}`;
  }
  return `${code}-${name}`;
}

function round1(n) {
  return Math.round(n * 10) / 10;
}

function sanitizeBucket(bucket) {
  if (!bucket || typeof bucket !== "object" || bucket.suppressed_small_n) {
    return null;
  }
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

function combineBuckets(hp, op) {
  if (!op || !op.reachable) return hp;
  const sampled = hp.sampled + op.sampled;
  const reachable = hp.reachable + op.reachable;
  const hybrid_pqc = hp.hybrid_pqc + op.hybrid_pqc;
  const classical_tls13 = hp.classical_tls13 + op.classical_tls13;
  const legacy_tls = hp.legacy_tls + op.legacy_tls;
  const unreachable = hp.unreachable + op.unreachable;
  return {
    sampled,
    reachable,
    hybrid_pqc,
    classical_tls13,
    legacy_tls,
    unreachable,
    hybrid_pqc_pct: reachable ? round1((100 * hybrid_pqc) / reachable) : 0,
    classical_tls13_pct: reachable
      ? round1((100 * classical_tls13) / reachable)
      : 0,
    legacy_tls_pct: reachable ? round1((100 * legacy_tls) / reachable) : 0,
    not_pqc_ready_pct: reachable
      ? round1((100 * (classical_tls13 + legacy_tls)) / reachable)
      : 0,
  };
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
    if (forbidden.has(key)) {
      throw new Error(`Non-aggregate field rejected at ${path}.${key}`);
    }
    assertAggregateOnly(child, `${path}.${key}`);
  }
}

function loadCentroids() {
  const centroids = new Map();
  const addTopo = (relPath, objKeys, idProp) => {
    const full = resolve(WEB_ROOT, "public/pqc-index/geo", relPath);
    if (!existsSync(full)) return;
    const topo = JSON.parse(readFileSync(full, "utf8"));
    for (const key of objKeys) {
      if (!topo.objects?.[key]) continue;
      const fc = feature(topo, topo.objects[key]);
      for (const f of fc.features) {
        const code = f.properties?.[idProp];
        if (!code) continue;
        const [lon, lat] = geoCentroid(f);
        if (Number.isFinite(lat) && Number.isFinite(lon)) {
          centroids.set(code, {
            latitude: Math.round(lat * 1e5) / 1e5,
            longitude: Math.round(lon * 1e5) / 1e5,
          });
        }
      }
    }
  };
  addTopo("nuts-2016.topo.json", ["nuts0", "nuts1", "nuts2", "nuts3"], "NUTS_ID");
  addTopo("us-areas.topo.json", ["nation", "regions", "divisions", "states"], "code");
  addTopo("us-cbsas.topo.json", ["metros"], "code");
  return centroids;
}

function runReleaseGenerator() {
  const args = ["scripts/generate-pqc-releases.ts"];
  if (REPLACE_MODE) args.push("--replace");
  const env = {
    ...process.env,
    ...(REPLACE_MODE ? { TALVA_PQC_REPLACE: "1" } : {}),
  };
  let result = spawnSync("bun", args, {
    cwd: WEB_ROOT,
    stdio: "inherit",
    env,
  });
  if (result.error?.code === "ENOENT") {
    result = spawnSync("npx", ["--yes", "tsx", ...args], {
      cwd: WEB_ROOT,
      stdio: "inherit",
      env,
    });
  }
  if (result.status !== 0) throw new Error("PQC release generation failed");
}

function updateGeoCatalogPublishedSlugs(slugByGeoCode) {
  if (!existsSync(GEO_CATALOG_SRC)) return;
  const catalog = JSON.parse(readFileSync(GEO_CATALOG_SRC, "utf8"));
  for (const listKey of ["countries", "regions"]) {
    for (const item of catalog[listKey] ?? []) {
      const matched = slugByGeoCode.get(item.geo_code) ?? null;
      if (matched) {
        item.published_slug = matched;
      } else if (REPLACE_MODE) {
        item.published_slug = null;
      }
    }
  }
  writeFileSync(GEO_CATALOG_SRC, `${JSON.stringify(catalog, null, 2)}\n`, "utf8");
  const build = spawnSync("node", ["scripts/build-pqc-geo-catalog.mjs"], {
    cwd: WEB_ROOT,
    stdio: "inherit",
  });
  if (build.status !== 0) throw new Error("Failed to rebuild geo-catalog.json");
}

function normalizeIsoTimestamp(ts) {
  const str = String(ts ?? "");
  if (str.endsWith("+00:00")) return `${str.slice(0, -6)}Z`;
  return str;
}

async function syncFromV2BatchReports() {
  if (!existsSync(V2_SUMMARY_JSON)) {
    throw new Error(`Missing v2 summary index at ${V2_SUMMARY_JSON}`);
  }

  if (REPLACE_MODE && existsSync(DEST_CHARTS)) {
    for (const entry of readdirSync(DEST_CHARTS)) {
      rmSync(resolve(DEST_CHARTS, entry), { recursive: true, force: true });
    }
  }
  mkdirSync(DEST_CHARTS, { recursive: true });

  const centroids = loadCentroids();
  const summary = JSON.parse(readFileSync(V2_SUMMARY_JSON, "utf8"));
  const exportedRegions = [];
  const slugByGeoCode = new Map();

  const levelRank = { country: 0, nuts1: 1, nuts2: 2, nuts3: 3, admin1: 1, metro: 2 };
  const sortedItems = [...(summary.regions ?? [])].sort(
    (a, b) =>
      (levelRank[a.geo_level] ?? 9) - (levelRank[b.geo_level] ?? 9) ||
      String(a.geo_code).localeCompare(String(b.geo_code)),
  );

  for (const item of sortedItems) {
    const reportPath = resolve(V2_REPORTS_DIR, `${item.geo_code}.json`);
    if (!existsSync(reportPath)) {
      console.warn(`Skipping ${item.geo_code}: missing ${reportPath}`);
      continue;
    }
    const rep = JSON.parse(readFileSync(reportPath, "utf8"));
    const cc = String(rep.country_code ?? "").toUpperCase();
    const cm = COUNTRY_META[cc] ?? {
      nameEn: cc,
      nameLocal: cc,
      continent: cc === "US" ? "north-america" : "europe",
      defaultLocale: "en",
      locales: ["en"],
      reg: { en: "Post-Quantum Cryptography Transition Roadmap" },
    };

    const slug = slugForReport(rep);
    slugByGeoCode.set(rep.geo_code, slug);

    const displayNameEn =
      rep.geo_level === "country" ? cm.nameEn : String(rep.name);
    const displayNameLocal =
      rep.geo_level === "country" ? cm.nameLocal : String(rep.name);

    const locales = cm.locales;
    const charts = {};
    for (const loc of locales) {
      const srcSvg = resolve(V2_CHARTS_DIR, `${rep.geo_code}_${loc}.svg`);
      const srcPng = resolve(V2_CHARTS_DIR, `${rep.geo_code}_${loc}.png`);
      const dstSvgName = `${slug}_pqc_readiness_${loc}.svg`;
      const dstPngName = `${slug}_pqc_readiness_${loc}.png`;
      if (existsSync(srcSvg)) {
        copyFileSync(srcSvg, resolve(DEST_CHARTS, dstSvgName));
      }
      if (existsSync(srcPng)) {
        copyFileSync(srcPng, resolve(DEST_CHARTS, dstPngName));
      }
      charts[loc] = {
        svg: existsSync(srcSvg) ? `/pqc-index/charts/${dstSvgName}` : null,
        png: existsSync(srcPng) ? `/pqc-index/charts/${dstPngName}` : null,
      };
    }

    const hpRaw = rep.homepage_summary;
    const opRaw = rep.operational_summary;
    const hp = sanitizeBucket(hpRaw);
    const hasOp = Boolean(opRaw && Number(opRaw.reachable ?? 0) > 0);
    const op = hasOp
      ? {
          ...sanitizeBucket(opRaw),
          orgs_with_operational: Number(opRaw.orgs_with_operational ?? 0),
        }
      : null;

    const rawTiers = Array.isArray(rep.tiers) ? rep.tiers : [];
    const rawSectors = Array.isArray(rep.sectors) ? rep.sectors : [];
    const rawOpCats = Array.isArray(rep.operational_categories)
      ? rep.operational_categories
      : [];

    const tiers = rawTiers
      .filter((t) => !t.suppressed_small_n && Number(t.reachable ?? 0) > 0)
      .map((t) => ({
        tier: t.tier,
        ...sanitizeBucket(t),
        operational:
          t.operational &&
          !t.operational.suppressed_small_n &&
          Number(t.operational.reachable ?? 0) > 0
            ? sanitizeBucket(t.operational)
            : null,
      }));

    const sectors = rawSectors
      .filter((s) => !s.suppressed_small_n && Number(s.reachable ?? 0) > 0)
      .map((s) => ({
        sector: s.sector,
        ...sanitizeBucket(s),
        operational:
          s.operational &&
          !s.operational.suppressed_small_n &&
          Number(s.operational.reachable ?? 0) > 0
            ? sanitizeBucket(s.operational)
            : null,
      }));

    const operationalCategories = rawOpCats
      .filter((c) => !c.suppressed_small_n && Number(c.reachable ?? 0) > 0)
      .map((c) => ({
        category: c.category,
        ...sanitizeBucket(c),
      }));

    const suppressedBreakdowns = {
      tiers: rawTiers.filter((t) => t.suppressed_small_n).length,
      sectors: rawSectors.filter((s) => s.suppressed_small_n).length,
      operationalCategories: rawOpCats.filter((c) => c.suppressed_small_n)
        .length,
    };

    const md = rep.methodology_disclosure ?? {};
    const frameN = Number(hpRaw.frame_size_n ?? hp.sampled);
    const maxF = Number(md.max_sampling_fraction ?? 0.7);
    const maxPerLeaf = Number(md.max_per_leaf_sample ?? 500);
    const targetSampleSize = Math.min(maxPerLeaf, Math.floor(frameN * maxF));
    const targetRule =
      targetSampleSize < maxPerLeaf
        ? `Strict partial random sample: up to ${Math.round(maxF * 100)}% of regional frame (${targetSampleSize} of ${frameN.toLocaleString("en-US")} verified HQs)`
        : `Strict partial random sample: ${maxPerLeaf} organizations (from ${frameN.toLocaleString("en-US")} verified HQs)`;

    const hpMoe = Number(hpRaw.margin_of_error_95_pp ?? 0);
    const hpNotReady = Number(hpRaw.not_pqc_ready_pct ?? 0);
    const stratifiedHomepageEstimate = {
      weighted_not_ready_pct: hpNotReady,
      weighted_hybrid_pqc_pct: Number(hpRaw.hybrid_pqc_pct ?? 0),
      se_pct: round1(hpMoe / 1.959963984540054),
      moe95_pct: hpMoe,
      ci95_lower_pct: round1(Math.max(0, 100 - Number(hpRaw.ci95_high_pct ?? 0))),
      ci95_upper_pct: round1(Math.min(100, 100 - Number(hpRaw.ci95_low_pct ?? 0))),
    };

    const operationalClusterEstimate =
      hasOp && opRaw.ci95_low_pct != null && opRaw.ci95_high_pct != null
        ? {
            weighted_not_ready_pct: Number(opRaw.not_pqc_ready_pct ?? 0),
            weighted_hybrid_pqc_pct: Number(opRaw.hybrid_pqc_pct ?? 0),
            moe95_pct: Number(opRaw.margin_of_error_95_pp ?? 0),
            ci95_lower_pct: round1(
              Math.max(0, 100 - Number(opRaw.ci95_high_pct)),
            ),
            ci95_upper_pct: round1(
              Math.min(100, 100 - Number(opRaw.ci95_low_pct)),
            ),
          }
        : null;

    // Complement of ANY protected service = NONE protected, among organizations with tested services.
    const orgAnyPct = opRaw?.org_level_any_pqc_pct;
    const orgLevelOperationalNotReadyPct =
      typeof orgAnyPct === "number" ? round1(100 - orgAnyPct) : null;

    const mapCodes =
      Array.isArray(rep.map_codes) && rep.map_codes.length > 0
        ? rep.map_codes
        : [rep.geo_code];
    const center = centroids.get(mapCodes[0]) ?? centroids.get(cc) ?? {
      latitude: 59.33,
      longitude: 18.07,
    };
    const admin1Codes =
      cc === "SE" && SE_NUTS3_TO_ISO[rep.geo_code]
        ? [SE_NUTS3_TO_ISO[rep.geo_code]]
        : [];

    const scannedAtUtc = normalizeIsoTimestamp(rep.scanned_at_utc);
    exportedRegions.push({
      slug,
      displayName: displayNameLocal,
      displayNameEn,
      country: cm.nameEn,
      continent: cm.continent,
      geoLevel: rep.geo_level,
      mapCodes,
      geography: {
        latitude: center.latitude,
        longitude: center.longitude,
        countryCodes: [cc],
        admin1Codes,
        scope: rep.geo_level === "country" ? "country" : "subnational",
      },
      defaultLocale: cm.defaultLocale,
      locales,
      regulatoryAnchor: cm.reg,
      localAngle: {
        sv: `Strikt partiellt slumpurval (max 70 % och max 500 per län) ur Overture Maps + BigPicture-verifierade huvudkontor i ${displayNameLocal}.`,
        en: `Strict partial random sample (at most 70% and 500 per county) from Overture Maps + BigPicture headquarters-verified organizations in ${displayNameEn}.`,
      },
      scannedAtUtc,
      opensslVersion: String(rep.openssl_version ?? "OpenSSL 4.1.0"),
      probeGroups: String(rep.probe_groups ?? ""),
      hasDualLayer: hasOp,
      samplingMetadata: {
        samplingMethod: "stratified_probability",
        methodologyVersion: String(md.methodology_version ?? "v2"),
        geoCode: String(rep.geo_code),
        frameSources: [
          "Overture Maps Places (2026-11-18.0)",
          "BigPicture Global Company Dataset (2023 Q4)",
        ],
        frameSizeN: frameN,
        sampledN: hp.sampled,
        domainsResolved: hp.sampled,
        cohortFingerprint: String(rep.cohort_fingerprint ?? ""),
        maxSamplingFraction: maxF,
        minSubgroupCellN: Number(md.min_subgroup_cell_n ?? 15),
        suppressedBreakdowns,
        orgLevelOperationalNotReadyPct,
        stratifiedHomepageEstimate,
        operationalClusterEstimate,
        emailInfrastructure: md.email_infrastructure
          ? {
              sampledOrgs: Number(md.email_infrastructure.sampled_orgs ?? hp.sampled),
              counts: md.email_infrastructure.counts ?? {},
              percentages: md.email_infrastructure.percentages ?? {},
            }
          : null,
        operationalDiscovery: md.operational_discovery_sources
          ? {
              dnsPrefix: Number(md.operational_discovery_sources.dns_prefix ?? 0),
              htmlLink: Number(md.operational_discovery_sources.html_link ?? 0),
              probedPrefixCount: Array.isArray(md.operational_subdomains_probed)
                ? md.operational_subdomains_probed.length
                : 0,
              excludedOrphanWebmail: Number(
                md.excluded_orphan_webmail_endpoints ?? 0,
              ),
            }
          : null,
      },
      waves: [
        {
          waveId: String(rep.wave_id ?? "2026-12"),
          cohortFingerprint: String(rep.cohort_fingerprint ?? ""),
          scannedAtUtc,
          homepageNotReadyPct: hp.not_pqc_ready_pct,
          operationalNotReadyPct: op ? op.not_pqc_ready_pct : null,
        },
      ],
      samplingFrame: {
        estimatedFirmsInScope: frameN,
        targetSampleSize,
        targetRule,
      },
      summary: hp,
      operationalSummary: op,
      combinedSummary: combineBuckets(hp, op),
      tiers,
      operationalCategories,
      sectors,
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

  assertAggregateOnly(payload);
  writeFileSync(DEST_DATA, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(
    `Synced ${exportedRegions.length} verified v2 regions (aggregate-only) -> ${DEST_DATA}`,
  );
  console.log(`Copied neutral SVG/PNG press charts -> ${DEST_CHARTS}`);
  updateGeoCatalogPublishedSlugs(slugByGeoCode);
  runReleaseGenerator();
}

async function syncRemoteBundle() {
  const sourceUrl = process.env.TALVA_PQC_SOURCE_URL;
  if (!sourceUrl || !sourceUrl.startsWith("https://")) {
    throw new Error("TALVA_PQC_SOURCE_URL must be a public HTTPS URL");
  }
  const response = await fetch(sourceUrl, {
    headers: { accept: "application/json" },
  });
  if (!response.ok) {
    throw new Error(`PQC source returned HTTP ${response.status}`);
  }
  const payload = await response.json();
  if (
    payload.aggregateOnlyVerified !== true ||
    (!Array.isArray(payload.regions) && !Array.isArray(payload.releases))
  ) {
    throw new Error(
      "PQC source must be an aggregate-only bundle with regions or releases",
    );
  }
  assertAggregateOnly(payload);
  writeFileSync(DEST_DATA, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  runReleaseGenerator();
}

async function main() {
  if (process.env.TALVA_PQC_SOURCE_URL) {
    await syncRemoteBundle();
    return;
  }
  await syncFromV2BatchReports();
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
