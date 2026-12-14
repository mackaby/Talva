import rawReleases from "@/content/pqc-releases.json";
import type { PqcBucket, PqcRegionRecord } from "@/content/pqc-index";
import { SITE_URL } from "@/content/site";
import {
  computeConfidence95,
  observedShares,
  formatDecimalPct,
  type ConfidenceStats,
  type PqcLocale,
} from "@/lib/pqc-stats";

export interface PqcCorrection {
  correctedAt: string;
  note: Partial<Record<PqcLocale, string>>;
}

export interface PqcReleaseRecord {
  releaseId: string;
  releaseDate: string;
  region: PqcRegionRecord;
  csvPath: string;
  shareImage: string;
  corrections: PqcCorrection[];
}

interface PqcReleaseArchive {
  schemaVersion: 1;
  releases: PqcReleaseRecord[];
}

const archive = rawReleases as PqcReleaseArchive;

export const pqcReleases = archive.releases;

/** Retains historical releases and preserves correction records when a release is regenerated. */
export function mergePqcReleaseArchive(
  existing: PqcReleaseRecord[],
  generated: PqcReleaseRecord[],
): PqcReleaseRecord[] {
  const merged = new Map(
    existing.map((release) => [release.releaseId, release]),
  );
  for (const release of generated) {
    const previous = merged.get(release.releaseId);
    merged.set(release.releaseId, {
      ...release,
      corrections:
        release.corrections.length > 0
          ? release.corrections
          : (previous?.corrections ?? []),
    });
  }
  return [...merged.values()].sort((a, b) =>
    a.releaseId.localeCompare(b.releaseId),
  );
}

export function releaseDateFor(region: PqcRegionRecord): string {
  return region.scannedAtUtc.slice(0, 10);
}

export function releaseIdFor(region: PqcRegionRecord): string {
  return `${region.slug}/${releaseDateFor(region)}`;
}

export function createReleaseRecord(region: PqcRegionRecord): PqcReleaseRecord {
  const releaseDate = releaseDateFor(region);
  const basePath = `/pqc-index/releases/${region.slug}/${releaseDate}`;
  return {
    releaseId: releaseIdFor(region),
    releaseDate,
    region,
    csvPath: `${basePath}/aggregate.csv`,
    shareImage: `${basePath}/share.png`,
    corrections: [],
  };
}

export function getPqcRelease(
  slug: string,
  date: string,
): PqcReleaseRecord | undefined {
  return pqcReleases.find(
    (release) => release.region.slug === slug && release.releaseDate === date,
  );
}

export function getLatestPqcRelease(region: PqcRegionRecord): PqcReleaseRecord {
  return getPqcReleaseHistory(region.slug)[0] ?? createReleaseRecord(region);
}

export function getPqcReleaseHistory(slug: string): PqcReleaseRecord[] {
  return pqcReleases
    .filter((release) => release.region.slug === slug)
    .sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
}

export function getPreviousPqcRelease(
  release: PqcReleaseRecord,
): PqcReleaseRecord | undefined {
  return getPqcReleaseHistory(release.region.slug).find(
    (candidate) => candidate.releaseDate < release.releaseDate,
  );
}

export interface PqcReleaseChange {
  previous: PqcReleaseRecord;
  notReadyPctChange: number;
  notReadyCountChange: number;
  sampleSizeChange: number;
  sameLayer: boolean;
  sameSamplingMethod: boolean;
  sameCohort: boolean;
}

/** Compares the same headline layer in two dated measurements. */
export function comparePqcReleases(
  release: PqcReleaseRecord,
  previous: PqcReleaseRecord,
): PqcReleaseChange {
  const currentFinding = getPqcReleaseFinding(release, "en");
  const previousFinding = getPqcReleaseFinding(previous, "en");
  const percentagePointChange =
    Math.round(
      (currentFinding.notReadyPct - previousFinding.notReadyPct) * 10,
    ) / 10;
  return {
    previous,
    notReadyPctChange: percentagePointChange === 0 ? 0 : percentagePointChange,
    notReadyCountChange:
      currentFinding.notReadyCount - previousFinding.notReadyCount,
    sampleSizeChange: currentFinding.sampleSize - previousFinding.sampleSize,
    sameLayer: currentFinding.layer === previousFinding.layer,
    sameSamplingMethod:
      release.region.samplingMetadata.samplingMethod ===
      previous.region.samplingMetadata.samplingMethod,
    sameCohort:
      release.region.samplingMetadata.cohortFingerprint ===
      previous.region.samplingMetadata.cohortFingerprint,
  };
}

export function getPqcReleaseChange(
  release: PqcReleaseRecord,
): PqcReleaseChange | null {
  const previous = getPreviousPqcRelease(release);
  return previous ? comparePqcReleases(release, previous) : null;
}

export function pqcReleasePath(
  release: PqcReleaseRecord,
  locale?: PqcLocale,
): string {
  const base = `/pqc-index/${release.region.slug}/${release.releaseDate}`;
  return locale && locale !== release.region.defaultLocale
    ? `${base}/${locale}`
    : base;
}

export function pqcReleaseMarkdownPath(
  release: PqcReleaseRecord,
  locale: PqcLocale = release.region.defaultLocale,
): string {
  const effective = release.region.locales.includes(locale)
    ? locale
    : release.region.defaultLocale;
  return `/pqc-index/releases/${release.region.slug}/${release.releaseDate}/report_${effective}.md`;
}

export function pqcReleaseMarkdownUrl(
  release: PqcReleaseRecord,
  locale: PqcLocale = release.region.defaultLocale,
): string {
  return `${SITE_URL}${pqcReleaseMarkdownPath(release, locale)}`;
}

export function pqcReleaseUrl(
  release: PqcReleaseRecord,
  locale?: PqcLocale,
): string {
  return `${SITE_URL}${pqcReleasePath(release, locale)}`;
}

export interface PqcReleaseFinding {
  layer: "homepages" | "operational";
  bucket: PqcBucket;
  sampleSize: number;
  notReadyCount: number;
  notReadyPct: number;
  exploratory: boolean;
  headline: string;
  introduction: string;
  weighted: boolean;
  chartCaption: string;
  sourceCredit: string;
  citation: string;
  pressText: string;
  title: string;
  description: string;
  confidence: ConfidenceStats | null;
}

/** Suggested publisher disclosure stays outside the measured finding and report title. */
export const PQC_PUBLISHER_CREDIT: Record<PqcLocale, string> = {
  en: "Talva is an app platform for building AI-driven systems with post-quantum security.",
  sv: "Talva är en appplattform för att bygga AI-drivna system med postkvantsäkerhet.",
  de: "Talva ist eine App-Plattform für KI-gestützte Systeme mit Post-Quanten-Sicherheit.",
};

export const TALVA_ABOUT_HEADING: Record<PqcLocale, string> = {
  sv: "Om Talva",
  en: "About Talva",
  de: "Über Talva",
};

/** Shared company boilerplate, kept separate from measured research findings. */
export const TALVA_ABOUT: Record<PqcLocale, string> = {
  en: "Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.",
  sv: "Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.",
  de: "Talva entwickelt eine Plattform für KI-Anwendungen mit Unterstützung für Post-Quanten-Kryptografie. Talva Research, das Forschungsprogramm des Unternehmens, veröffentlicht den Post-Quanten-Index.",
};

export function formatReleaseDate(date: string, locale: PqcLocale): string {
  const tag = locale === "sv" ? "sv-SE" : locale === "de" ? "de-DE" : "en-GB";
  return new Intl.DateTimeFormat(tag, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

/** Weighting is part of the study design, even if a rounded estimate matches the sample. */
export function isWeightedResult(
  region: PqcRegionRecord,
  operational: boolean,
) {
  const sm = region.samplingMetadata;
  if (sm.samplingMethod === "exploratory_snapshot") return false;
  const estimate = operational
    ? sm.operationalClusterEstimate
    : sm.stratifiedHomepageEstimate;
  const bucket = operational ? region.operationalSummary : region.summary;
  return (
    !!estimate && estimate.weighted_not_ready_pct === bucket?.not_pqc_ready_pct
  );
}

export function getPqcReleaseFinding(
  release: PqcReleaseRecord,
  locale: PqcLocale = "en",
): PqcReleaseFinding {
  const { region } = release;
  const operational = Boolean(region.operationalSummary);
  const bucket = region.operationalSummary ?? region.summary;
  const sampleSize = bucket.reachable;
  const notReadyCount = sampleSize - bucket.hybrid_pqc;
  const notReadyPct = bucket.not_pqc_ready_pct;
  const exploratory =
    region.samplingMetadata.samplingMethod === "exploratory_snapshot";
  const displayName =
    locale === "en" ? region.displayNameEn : region.displayName;
  const exactPct = formatDecimalPct(notReadyPct, locale);

  const when = formatReleaseDate(release.releaseDate, locale);
  const weighted = isWeightedResult(region, operational);
  const count = new Intl.NumberFormat(locale);
  const hp = count.format(region.summary.reachable);
  const op = count.format(sampleSize);
  const observed = count.format(notReadyCount);
  const samplePct = formatDecimalPct(observedShares(bucket).withoutPct, locale);
  const confidence = exploratoryConfidence(release, bucket, operational);
  const interval =
    weighted && confidence
      ? " (" +
        (locale === "en" ? "95% CI" : "95 % KI") +
        " " +
        formatDecimalPct(confidence.lowerPct, locale) +
        "–" +
        formatDecimalPct(confidence.upperPct, locale) +
        ")"
      : "";
  const { headline, description, distinction, pressText } = {
    sv: {
      headline: `Postkvantskydd i ${displayName}`,
      description: `Talva Research testade ${hp} ${region.summary.reachable === 1 ? "hemsida" : "hemsidor"}${operational ? ` och ${op} ${sampleSize === 1 ? "digital tjänst" : "digitala tjänster"}` : ""} i ${displayName} för att mäta hur vanligt postkvantskydd är.`,
      distinction:
        "Med hemsida menar vi den sida du ser när du går till organisationens webbadress. Digitala tjänster är till exempel inloggningssidor, kundportaler och webbmejl.",
      pressText:
        `Den ${when} testade Talva Research anslutningar i ${displayName}. ${observed} av ${op} ${operational ? "digitala tjänster" : "hemsidor"} i urvalet använde inte postkvantskydd med ML-KEM.` +
        (weighted
          ? ` Det motsvarar ${samplePct} i urvalet. Den viktade uppskattningen för regionen är ${exactPct}${interval}.`
          : exploratory
            ? " Resultatet gäller bara urvalet."
            : ""),
    },
    de: {
      headline: `Post-Quanten-Kryptografie in ${displayName}`,
      description: `Talva Research hat in ${displayName} ${hp} ${region.summary.reachable === 1 ? "Startseite" : "Startseiten"}${operational ? ` und ${op} ${sampleSize === 1 ? "Onlinedienst" : "Onlinedienste"}` : ""} auf Post-Quanten-Schutz geprüft.`,
      distinction:
        "Die Startseite ist der Einstieg in die Website einer Organisation. Zu den Onlinediensten zählen zum Beispiel Anmeldeseiten, Kundenportale und Webmail.",
      pressText:
        `Talva Research hat am ${when} Verbindungen in ${displayName} geprüft. In der Stichprobe kam bei ${observed} von ${op} ${operational ? "Onlinediensten" : "Startseiten"} kein hybrider Schlüsselaustausch mit ML-KEM zum Einsatz.` +
        (weighted
          ? ` Das entspricht ${samplePct} der Stichprobe. Der gewichtete Schätzwert für die Region liegt bei ${exactPct}${interval}.`
          : exploratory
            ? " Das Ergebnis gilt nur für die Stichprobe."
            : ""),
    },
    en: {
      headline: `Post-Quantum Readiness in ${displayName}`,
      description: `Talva Research tested ${hp} ${region.summary.reachable === 1 ? "homepage" : "homepages"}${operational ? ` and ${op} online ${sampleSize === 1 ? "service" : "services"}` : ""} in ${displayName} to measure how often connections used post-quantum protection.`,
      distinction:
        "We tested the main page of each website separately from online services such as sign-in pages, customer portals and webmail.",
      pressText:
        `Talva Research tested connections in ${displayName} on ${when}. In the sample, ${observed} of ${op} ${operational ? "online services" : "homepages"} did not use hybrid ML-KEM for post-quantum protection.` +
        (weighted
          ? ` That is ${samplePct} of the sample. The weighted estimate for the region is ${exactPct}${interval}.`
          : exploratory
            ? " These results apply only to the sample."
            : ""),
    },
  }[locale];

  const chartCaption = pressText;
  const title =
    locale === "sv"
      ? `Postkvantindex för ${displayName} — ${release.releaseDate}`
      : locale === "de"
        ? `Post-Quanten-Index für ${displayName} — ${release.releaseDate}`
        : `${displayName} Post-Quantum Readiness Index — ${release.releaseDate}`;
  const source = { sv: "Källa", de: "Quelle", en: "Source" }[locale];
  const sourceCredit = `${source}: Talva Research, ${title}.`;
  const citation = `${sourceCredit} ${PQC_PUBLISHER_CREDIT[locale]} ${pqcReleaseUrl(release, locale)}`;
  const introduction = operational
    ? `${description} ${distinction}`
    : description;

  return {
    layer: operational ? "operational" : "homepages",
    bucket,
    sampleSize,
    notReadyCount,
    notReadyPct,
    exploratory,
    headline,
    introduction,
    weighted,
    chartCaption,
    sourceCredit,
    citation,
    title,
    pressText,
    description,
    confidence,
  };
}

function csvCell(value: string | number): string {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

interface CsvRow {
  layer: string;
  segment: string;
  bucket: PqcBucket;
  weighted: boolean;
  confidence?: ConfidenceStats | null;
}

/** Builds the public aggregate CSV exclusively from the dated release snapshot. */
export function buildPqcReleaseCsv(release: PqcReleaseRecord): string {
  const { region } = release;
  const finding = getPqcReleaseFinding(release, "en");
  const rows: CsvRow[] = [
    {
      layer: "public_homepages",
      segment: "All sampled organizations' reachable homepages",
      bucket: region.summary,
      weighted: isWeightedResult(region, false),
      confidence: exploratoryConfidence(release, region.summary, false),
    },
  ];
  if (region.operationalSummary) {
    rows.push({
      layer: "operational_endpoints",
      segment: "All sampled reachable operational endpoints",
      bucket: region.operationalSummary,
      weighted: isWeightedResult(region, true),
      confidence: exploratoryConfidence(
        release,
        region.operationalSummary,
        true,
      ),
    });
  }
  // The v4 export estimates each size tier by stratum. Sector and
  // service-type percentages are direct observations, even in v4.
  const weightedTiers =
    region.samplingMetadata.methodologyVersion === "v4" && !finding.exploratory;
  for (const tier of region.tiers) {
    rows.push({
      layer: "public_homepages",
      segment: `Size: ${tier.tier}`,
      bucket: tier,
      weighted: weightedTiers,
    });
    if (tier.operational)
      rows.push({
        layer: "operational_endpoints",
        segment: `Size: ${tier.tier}`,
        bucket: tier.operational,
        weighted: weightedTiers,
      });
  }
  for (const category of region.operationalCategories)
    rows.push({
      layer: "operational_endpoints",
      segment: `System: ${category.category}`,
      bucket: category,
      weighted: false,
    });
  for (const sector of region.sectors) {
    rows.push({
      layer: "public_homepages",
      segment: `Sector: ${sector.sector}`,
      bucket: sector,
      weighted: false,
    });
    if (sector.operational)
      rows.push({
        layer: "operational_endpoints",
        segment: `Sector: ${sector.sector}`,
        bucket: sector.operational,
        weighted: false,
      });
  }

  const header = [
    "release_id",
    "region",
    "measurement_date",
    "sampling_method",
    "layer",
    "segment",
    "sampled",
    "reachable",
    "hybrid_pqc",
    "hybrid_pqc_pct",
    "classical_tls13",
    "classical_tls13_pct",
    "legacy_tls",
    "legacy_tls_pct",
    "not_hybrid_pqc",
    "not_hybrid_pqc_pct",
    "ci95_lower_pct",
    "ci95_upper_pct",
    "source",
    "permanent_url",
    "percentage_basis",
    "observed_hybrid_pqc_pct",
    "observed_classical_tls13_pct",
    "observed_legacy_tls_pct",
    "observed_not_hybrid_pqc_pct",
  ];
  const dataRows = rows.map((row) => {
    const sample = row.bucket.reachable ? observedShares(row.bucket) : null;
    return [
      release.releaseId,
      region.displayNameEn,
      release.releaseDate,
      region.samplingMetadata.samplingMethod,
      row.layer,
      row.segment,
      row.bucket.sampled,
      row.bucket.reachable,
      row.bucket.hybrid_pqc,
      row.bucket.hybrid_pqc_pct,
      row.bucket.classical_tls13,
      row.bucket.classical_tls13_pct,
      row.bucket.legacy_tls,
      row.bucket.legacy_tls_pct,
      row.bucket.reachable - row.bucket.hybrid_pqc,
      row.bucket.not_pqc_ready_pct,
      row.confidence?.lowerPct ?? "",
      row.confidence?.upperPct ?? "",
      "Talva Research",
      pqcReleaseUrl(release, "en"),
      row.weighted ? "weighted" : "observed",
      sample?.hybridPct ?? "",
      sample?.classicalPct ?? "",
      sample?.legacyPct ?? "",
      sample?.withoutPct ?? "",
    ];
  });
  return `# Source: Talva Research. ${finding.pressText} percentage_basis applies to the original rates. observed_* uses reachable counts. CI bounds refer to not_hybrid_pqc_pct.\n${[
    header,
    ...dataRows,
  ]
    .map((row) => row.map(csvCell).join(","))
    .join("\n")}\n`;
}

function exploratoryConfidence(
  release: PqcReleaseRecord,
  bucket: PqcBucket,
  operational: boolean,
): ConfidenceStats | null {
  const sm = release.region.samplingMetadata;
  if (sm.samplingMethod === "exploratory_snapshot") return null;
  const weighted = operational
    ? sm.operationalClusterEstimate
    : sm.stratifiedHomepageEstimate;
  if (
    weighted &&
    weighted.weighted_not_ready_pct === bucket.not_pqc_ready_pct
  ) {
    const moePct =
      Math.round(
        ((weighted.ci95_upper_pct - weighted.ci95_lower_pct) / 2) * 10,
      ) / 10;
    return {
      lowerPct: weighted.ci95_lower_pct,
      upperPct: weighted.ci95_upper_pct,
      moePct,
      fpc: 1,
    };
  }
  return computeConfidence95(
    bucket.reachable - bucket.hybrid_pqc,
    bucket.reachable,
    operational ? undefined : sm.frameSizeN,
  );
}

export function pqcReferenceFiles(
  release: PqcReleaseRecord,
  locale: PqcLocale,
) {
  const { title } = getPqcReleaseFinding(release, locale);
  const url = pqcReleaseUrl(release, locale);
  const year = release.releaseDate.slice(0, 4);
  const key = `talva-${release.region.slug}-${release.releaseDate}-${locale}`;
  return {
    bib: `@misc{${key},
  author = {{Talva Research}},
  title = {{${title.replaceAll("&", "\\&")}}},
  year = {${year}},
  note = {{${PQC_PUBLISHER_CREDIT[locale]}}},
  url = {${url}}
}\n`,
    ris: `TY  - RPRT\r\nAU  - Talva Research,\r\nTI  - ${title}\r\nPY  - ${year}\r\nN1  - ${PQC_PUBLISHER_CREDIT[locale]}\r\nUR  - ${url}\r\nER  - \r\n`,
  };
}

export const researchCreatorLd = {
  "@type": "Organization",
  "@id": `${SITE_URL}/research#team`,
  name: "Talva Research",
  url: `${SITE_URL}/research`,
  parentOrganization: { "@id": `${SITE_URL}/#organization` },
};

export function pqcReleaseDatasetLd(
  release: PqcReleaseRecord,
  locale: PqcLocale,
) {
  const finding = getPqcReleaseFinding(release, locale);
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "@id": `${pqcReleaseUrl(release, locale)}#dataset`,
    name: finding.title,
    inLanguage: locale,
    isPartOf: { "@id": `${SITE_URL}/pqc-index#dataset` },
    description: finding.pressText,
    url: pqcReleaseUrl(release, locale),
    datePublished: release.releaseDate,
    dateModified:
      release.corrections.at(-1)?.correctedAt ?? release.releaseDate,
    temporalCoverage: release.releaseDate,
    spatialCoverage: {
      "@type": "Place",
      name: `${release.region.displayNameEn}, ${release.region.country}`,
    },
    creator: researchCreatorLd,
    publisher: { "@id": `${SITE_URL}/#organization` },
    isAccessibleForFree: true,
    measurementTechnique:
      "TLS 1.3 handshake testing to determine whether hybrid ML-KEM key exchange is negotiated.",
    citation: finding.citation,
    distribution: {
      "@type": "DataDownload",
      contentUrl: `${SITE_URL}${release.csvPath}`,
      encodingFormat: "text/csv",
    },
    subjectOf: {
      "@type": "DigitalDocument",
      encodingFormat: "text/markdown",
      url: pqcReleaseMarkdownUrl(release, locale),
    },
  };
}
