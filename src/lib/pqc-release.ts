import rawReleases from "@/content/pqc-releases.json";
import type { PqcBucket, PqcRegionRecord } from "@/content/pqc-index";
import { SITE_URL } from "@/content/site";
import {
  computeConfidence95,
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
  opening: string;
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

/** Shared company boilerplate, kept separate from measured research findings. */
export const TALVA_ABOUT: Record<PqcLocale, string> = {
  en: "Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.",
  sv: "Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.",
  de: "Talva ist eine Plattform für die Entwicklung KI-gestützter Systeme und Anwendungen mit Post-Quanten-Sicherheit. Talva betreibt außerdem ein Forschungsprogramm, das untersucht, wie gut die Gesellschaft auf neue Sicherheitsherausforderungen im Bereich KI vorbereitet ist.",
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

  let headline: string;
  if (locale === "sv") {
    headline = `${notReadyCount} av ${sampleSize} testade ${operational ? "tjänster" : "webbplatser"} i ${displayName} använde inte hybridnyckelutbyte med ML-KEM`;
  } else if (locale === "de") {
    headline = `${notReadyCount} von ${sampleSize} getesteten ${operational ? "Diensten" : "Websites"} in ${displayName} nutzten im Test kein hybrides ML-KEM`;
  } else {
    headline = `${notReadyCount} of ${sampleSize} ${operational ? "services" : "homepages"} tested in ${displayName} did not use hybrid ML-KEM`;
  }

  const studyType = exploratory
    ? locale === "sv"
      ? "Utforskande ögonblicksbild"
      : locale === "de"
        ? "Explorative Momentaufnahme"
        : "Exploratory snapshot"
    : locale === "sv"
      ? "Stratifierat sannolikhetsurval"
      : locale === "de"
        ? "Stratifizierte Wahrscheinlichkeitsstichprobe"
        : "Stratified probability study";

  const when = formatReleaseDate(release.releaseDate, locale);
  const rawObservedPct =
    sampleSize > 0 ? (100 * notReadyCount) / sampleSize : 0;
  const isWeightedRollup =
    !exploratory &&
    sampleSize > 0 &&
    Math.abs(notReadyPct - rawObservedPct) >= 0.3;

  const opening =
    locale === "sv"
      ? isWeightedRollup
        ? `Talva Research undersökte ${sampleSize} ${operational ? "tjänster" : "webbplatser"} i ${displayName} den ${when}. Viktat över regionala strata använder uppskattningsvis ${exactPct} (${notReadyCount} av ${sampleSize} observerade) ännu inte hybridkryptering med ML-KEM, som skyddar trafiken mot framtidens kvantdatorer. Undersökningen bygger på ett stratifierat slumpmässigt urval.`
        : `Talva Research undersökte ${sampleSize} ${operational ? "tjänster" : "webbplatser"} i ${displayName} den ${when}. ${notReadyCount} av dem (${exactPct}) använder ännu inte hybridkryptering med ML-KEM, som skyddar trafiken mot framtidens kvantdatorer. ${exploratory ? "Mätningen är en utforskande stickprovsundersökning och går inte att räkna upp till hela regionen." : "Undersökningen bygger på ett stratifierat slumpmässigt urval."}`
      : locale === "de"
        ? isWeightedRollup
          ? `Talva Research hat ${sampleSize} ${operational ? "Dienste" : "Websites"} in ${displayName} untersucht (Stand: ${when}). Gewichtet über regionale Schichten nutzen schätzungsweise ${exactPct} (${notReadyCount} von ${sampleSize} beobachtet) noch keinen hybriden Schlüsselaustausch mit ML-KEM, der den Datenverkehr vor künftigen Quantencomputern schützt. Grundlage ist eine geschichtete Zufallsstichprobe.`
          : `Talva Research hat ${sampleSize} ${operational ? "Dienste" : "Websites"} in ${displayName} untersucht (Stand: ${when}). ${notReadyCount} davon (${exactPct}) nutzen noch keinen hybriden Schlüsselaustausch mit ML-KEM, der den Datenverkehr vor künftigen Quantencomputern schützt. ${exploratory ? "Es handelt sich um eine explorative Stichprobe; die Ergebnisse lassen sich nicht auf die gesamte Region hochrechnen." : "Grundlage ist eine geschichtete Zufallsstichprobe."}`
        : isWeightedRollup
          ? `In a Talva Research stratified probability study measured on ${when}, an estimated ${exactPct} of ${operational ? "operational endpoints" : "public homepages"} in ${displayName} (weighted across regional strata; ${notReadyCount} of ${sampleSize} observed) did not negotiate TLS 1.3 with hybrid ML-KEM key exchange, the post-quantum protection against future quantum-computer attacks.`
          : `In a Talva Research ${exploratory ? "exploratory snapshot" : "stratified probability study"} measured on ${when}, ${notReadyCount} of ${sampleSize} ${operational ? "operational endpoints" : "public homepages"} (${exactPct}) did not negotiate TLS 1.3 with hybrid ML-KEM key exchange, the post-quantum protection against future quantum-computer attacks.`;

  const confidence = exploratory
    ? null
    : computeConfidence95(
        notReadyCount,
        sampleSize,
        operational ? undefined : region.samplingMetadata.frameSizeN,
      );
  // The aggregate export retains its original opening. Press copy names the
  // region and describes the observed handshake (or weighted regional estimate).
  const pressText =
    locale === "sv"
      ? isWeightedRollup
        ? `I en studie den ${when} uppskattade Talva Research att ${exactPct} av ${operational ? "onlinetjänsterna" : "startsidorna"} i ${displayName} (viktat; ${notReadyCount} av ${sampleSize} observerade) inte använde hybridnyckelutbyte med ML-KEM, ett skydd mot framtida kvantdatorer.`
        : `I en ${exploratory ? "utforskande " : ""}studie den ${when} fann Talva Research att ${notReadyCount} av ${sampleSize} testade ${operational ? "onlinetjänster" : "startsidor"} i ${displayName} (${exactPct}) inte använde hybridnyckelutbyte med ML-KEM, ett skydd mot framtida kvantdatorer.`
      : locale === "de"
        ? isWeightedRollup
          ? `In einer Studie vom ${when} schätzte Talva Research, dass ${exactPct} der ${operational ? "Onlinedienste" : "Startseiten"} in ${displayName} (gewichtet; ${notReadyCount} von ${sampleSize} beobachtet) kein hybrides ML-KEM zum Schutz vor künftigen Quantencomputern nutzten.`
          : `In einer ${exploratory ? "explorativen " : ""}Studie vom ${when} stellte Talva Research fest, dass ${notReadyCount} von ${sampleSize} getesteten ${operational ? "Onlinediensten" : "Startseiten"} in ${displayName} (${exactPct}) kein hybrides ML-KEM zum Schutz vor künftigen Quantencomputern nutzten.`
        : isWeightedRollup
          ? `In a study on ${when}, Talva Research estimated that ${exactPct} of ${operational ? "online services" : "public homepages"} in ${displayName} (weighted across regional strata; ${notReadyCount} of ${sampleSize} observed) did not use hybrid ML-KEM, a safeguard against future quantum computers.`
          : `In ${exploratory ? "an exploratory snapshot" : "a study"} on ${when}, Talva Research found that ${notReadyCount} of ${sampleSize} ${operational ? "online services" : "public homepages"} tested in ${displayName} (${exactPct}) did not use hybrid ML-KEM, a safeguard against future quantum computers.`;
  const source =
    locale === "sv" ? "Källa" : locale === "de" ? "Quelle" : "Source";
  const chartCaption = pressText;
  const title =
    locale === "sv"
      ? `Postkvantindex för ${displayName} — ${release.releaseDate}`
      : locale === "de"
        ? `Post-Quanten-Index für ${displayName} — ${release.releaseDate}`
        : `${displayName} Post-Quantum Readiness Index — ${release.releaseDate}`;
  const sourceCredit = `${source}: Talva Research, ${title}.`;
  const citation = `${sourceCredit} ${PQC_PUBLISHER_CREDIT[locale]} ${pqcReleaseUrl(release, locale)}`;
  const description = `${studyType}. ${pressText}`;

  return {
    layer: operational ? "operational" : "homepages",
    bucket,
    sampleSize,
    notReadyCount,
    notReadyPct,
    exploratory,
    headline,
    opening,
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
      confidence: exploratoryConfidence(release, region.summary, false),
    },
  ];
  if (region.operationalSummary) {
    rows.push({
      layer: "operational_endpoints",
      segment: "All sampled reachable operational endpoints",
      bucket: region.operationalSummary,
      confidence: exploratoryConfidence(
        release,
        region.operationalSummary,
        true,
      ),
    });
  }
  for (const tier of region.tiers) {
    rows.push({
      layer: "public_homepages",
      segment: `Size: ${tier.tier}`,
      bucket: tier,
    });
    if (tier.operational)
      rows.push({
        layer: "operational_endpoints",
        segment: `Size: ${tier.tier}`,
        bucket: tier.operational,
      });
  }
  for (const category of region.operationalCategories)
    rows.push({
      layer: "operational_endpoints",
      segment: `System: ${category.category}`,
      bucket: category,
    });
  for (const sector of region.sectors) {
    rows.push({
      layer: "public_homepages",
      segment: `Sector: ${sector.sector}`,
      bucket: sector,
    });
    if (sector.operational)
      rows.push({
        layer: "operational_endpoints",
        segment: `Sector: ${sector.sector}`,
        bucket: sector.operational,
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
    "not_hybrid_pqc",
    "not_hybrid_pqc_pct",
    "ci95_lower_pct",
    "ci95_upper_pct",
    "source",
    "permanent_url",
  ];
  const dataRows = rows.map((row) => [
    release.releaseId,
    region.displayNameEn,
    release.releaseDate,
    region.samplingMetadata.samplingMethod,
    row.layer,
    row.segment,
    row.bucket.sampled,
    row.bucket.reachable,
    row.bucket.hybrid_pqc,
    row.bucket.reachable - row.bucket.hybrid_pqc,
    row.bucket.not_pqc_ready_pct,
    row.confidence?.lowerPct ?? "",
    row.confidence?.upperPct ?? "",
    "Talva Research",
    pqcReleaseUrl(release, "en"),
  ]);
  return `# Source: Talva Research. ${finding.opening}\n${[header, ...dataRows]
    .map((row) => row.map(csvCell).join(","))
    .join("\n")}\n`;
}

function exploratoryConfidence(
  release: PqcReleaseRecord,
  bucket: PqcBucket,
  operational: boolean,
): ConfidenceStats | null {
  if (release.region.samplingMetadata.samplingMethod === "exploratory_snapshot")
    return null;
  return computeConfidence95(
    bucket.reachable - bucket.hybrid_pqc,
    bucket.reachable,
    operational ? undefined : release.region.samplingMetadata.frameSizeN,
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
    description: finding.description,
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
  };
}
