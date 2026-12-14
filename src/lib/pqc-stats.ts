import type { PqcBucket, PqcRegionRecord } from "@/content/pqc-index";

export type PqcLocale = "en" | "sv" | "de";

/** Match the source export: round exact half-tenths to the even tenth. */
export function observedPct(count: number, total: number) {
  if (!total) return 0;
  const tenths = (1000 * count) / total;
  const lower = Math.floor(tenths);
  return (
    (tenths - lower === 0.5 && lower % 2 === 0 ? lower : Math.round(tenths)) /
    10
  );
}

/** Count-based percentages, independent of the survey weights on a bucket. */
export function observedShares(bucket: PqcBucket) {
  const rate = (n: number) => observedPct(n, bucket.reachable);
  return {
    hybridPct: rate(bucket.hybrid_pqc),
    classicalPct: rate(bucket.classical_tls13),
    legacyPct: rate(bucket.legacy_tls),
    withoutPct: rate(bucket.reachable - bucket.hybrid_pqc),
  };
}

/** Stratified v4 totals use survey weights even if the source omits the CI. */
export function isWeightedResult(
  region: PqcRegionRecord,
  operational: boolean,
) {
  const sm = region.samplingMetadata;
  const bucket = operational ? region.operationalSummary : region.summary;
  return (
    !!bucket?.reachable &&
    sm.samplingMethod === "stratified_probability" &&
    (sm.methodologyVersion === "v4" ||
      publishedEstimate(region, operational) !== null)
  );
}

/** Only pair a published interval with its matching layer and point estimate. */
export function publishedEstimate(
  region: PqcRegionRecord,
  operational: boolean,
) {
  const sm = region.samplingMetadata;
  if (sm.samplingMethod === "exploratory_snapshot") return null;
  const estimate = operational
    ? sm.operationalClusterEstimate
    : sm.stratifiedHomepageEstimate;
  const bucket = operational ? region.operationalSummary : region.summary;
  return estimate &&
    bucket?.reachable &&
    estimate.weighted_not_ready_pct === bucket.not_pqc_ready_pct &&
    estimate.weighted_hybrid_pqc_pct === bucket.hybrid_pqc_pct &&
    estimate.ci95_lower_pct <= bucket.not_pqc_ready_pct &&
    estimate.ci95_upper_pct >= bucket.not_pqc_ready_pct
    ? estimate
    : null;
}

export interface ConfidenceStats {
  /** Wilson score 95% CI lower bound (0..100) */
  lowerPct: number;
  /** Wilson score 95% CI upper bound (0..100) */
  upperPct: number;
  /** Half-width in percentage points (±pp), finite-population corrected when populationN is given */
  moePct: number;
  /** Finite population correction factor (0..1], 1.0 when infinite population assumed */
  fpc: number;
}

const Z_95 = 1.959963984540054;

/**
 * Computes a 95% Wilson score confidence interval with optional finite-population
 * correction (FPC) for regional samples where n is a material fraction of local firms.
 */
export function computeConfidence95(
  successes: number,
  n: number,
  populationN?: number,
): ConfidenceStats {
  if (n <= 0) {
    return { lowerPct: 0, upperPct: 0, moePct: 0, fpc: 1 };
  }
  const p = Math.min(1, Math.max(0, successes / n));
  const z2 = Z_95 * Z_95;
  const denom = 1 + z2 / n;
  const center = (p + z2 / (2 * n)) / denom;
  const rawHalf =
    (Z_95 * Math.sqrt((p * (1 - p)) / n + z2 / (4 * n * n))) / denom;

  const fpc =
    populationN && populationN > n && populationN > 1
      ? Math.sqrt((populationN - n) / (populationN - 1))
      : 1;

  const half = rawHalf * fpc;
  return {
    lowerPct: round1(Math.max(0, (center - half) * 100)),
    upperPct: round1(Math.min(100, (center + half) * 100)),
    moePct: round1(half * 100),
    fpc: Math.round(fpc * 1000) / 1000,
  };
}

/**
 * Conservative worst-case (p = 0.5) 95% margin of error for a target sample size
 * under the 500-company / 50%-of-local-firms scaling rule.
 */
export function computeProjectedTargetMoe95(
  targetN: number,
  populationN: number,
): number {
  if (targetN <= 0) return 0;
  const fpc =
    populationN > targetN && populationN > 1
      ? Math.sqrt((populationN - targetN) / (populationN - 1))
      : 1;
  const moe = Z_95 * Math.sqrt(0.25 / targetN) * fpc;
  return round1(moe * 100);
}

/**
 * Computes target sample size per Talva's regional sampling policy:
 * scale up to 500 organizations for large regions, or 50% of in-scope local firms
 * for compact regional markets.
 */
export function computeTargetSampleSize(estimatedFirmsInScope: number): number {
  if (estimatedFirmsInScope <= 0) return 500;
  return Math.min(500, Math.round(estimatedFirmsInScope * 0.5));
}

export function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

export function formatPct(pct: number, locale: PqcLocale = "en"): string {
  const rounded = Math.round(pct);
  return locale === "en" ? `${rounded}%` : `${rounded} %`;
}

export function formatDecimalPct(
  pct: number,
  locale: PqcLocale = "en",
): string {
  const formatted = pct.toFixed(1);
  return locale === "en" ? `${formatted}%` : `${formatted.replace(".", ",")} %`;
}

export const LOCALE_NAMES: Record<PqcLocale, string> = {
  en: "English",
  sv: "Svenska",
  de: "Deutsch",
};

export const SECTOR_LABELS: Record<PqcLocale, Record<string, string>> = {
  en: {
    "Public & Municipal": "Public & municipal",
    "Healthcare & Life Science": "Healthcare & life science",
    "Finance & Insurance": "Finance & insurance",
    "Tech & Industry": "Tech & industry",
    "Higher Education & Research": "Education & research",
  },
  sv: {
    "Public & Municipal": "Offentlig sektor & kommuner",
    "Healthcare & Life Science": "Sjukvård & life science",
    "Finance & Insurance": "Bank, finans & försäkring",
    "Tech & Industry": "Teknik & industri",
    "Higher Education & Research": "Utbildning & forskning",
  },
  de: {
    "Public & Municipal": "Öffentlicher Sektor & Kommunen",
    "Healthcare & Life Science": "Gesundheit & Life Science",
    "Finance & Insurance": "Finanzen & Versicherungen",
    "Tech & Industry": "Technologie & Industrie",
    "Higher Education & Research": "Bildung & Forschung",
  },
};

export const TIER_LABELS: Record<PqcLocale, Record<string, string>> = {
  en: {
    enterprise: "Large enterprise",
    sme: "SME & mid-market",
    public: "Public, education & research",
  },
  sv: {
    enterprise: "Storbolag / enterprise",
    sme: "Små & medelstora företag (SMF)",
    public: "Offentlig sektor, utbildning & forskning",
  },
  de: {
    enterprise: "Großunternehmen (Enterprise)",
    sme: "KMU & Mittelstand",
    public: "Öffentlicher Sektor, Bildung & Forschung",
  },
};

export const OP_CATEGORY_LABELS: Record<PqcLocale, Record<string, string>> = {
  en: {
    "Auth & Login": "Auth & Login (SSO / IdP)",
    "Portals & E-Services": "Portals & E-Services",
    "APIs & Apps": "APIs & Applications",
    "VPN & Remote Access": "VPN & Remote Access",
    "Webmail & Exchange": "Webmail & Exchange",
  },
  sv: {
    "Auth & Login": "Inloggning & SSO / IdP",
    "Portals & E-Services": "Portaler & e-tjänster",
    "APIs & Apps": "API:er & applikationer",
    "VPN & Remote Access": "VPN & fjärråtkomst",
    "Webmail & Exchange": "Webbmejl & Exchange",
  },
  de: {
    "Auth & Login": "Anmeldung & SSO / IdP",
    "Portals & E-Services": "Portale & E-Services",
    "APIs & Apps": "APIs & Anwendungen",
    "VPN & Remote Access": "VPN & Fernzugriff",
    "Webmail & Exchange": "Webmail & Exchange",
  },
};

export interface RegionalUiCopy {
  kicker: string;
  backToIndex: string;
  dualLayerBadge: string;
  baselineBadge: string;
  measuredOn: string;
  kpiOpsNotReady: string;
  kpiHpNotReady: string;
  kpiHpReady: string;
  kpiLegacyTls: string;
  legendHybrid: string;
  legendClassical: string;
  legendLegacy: string;
  frontDoorVsOpsTitle: string;
  frontDoorVsOpsDesc: string;
  frontDoorRow: string;
  operationalRow: string;
  tierSectionTitle: string;
  tierSectionDesc: string;
  opCategoriesTitle: string;
  opCategoriesDesc: string;
  sectorsTitle: string;
  sectorsDesc: string;
  pressChartsTitle: string;
  pressChartsDesc: string;
  downloadPng: string;
  downloadSvg: string;
  copyCitation: string;
  copiedCitation: string;
  methodologyTitle: string;
  methodologySampleTitle: string;
  methodologyScalingTitle: string;
  evaluateCtaTitle: string;
  evaluateCtaDesc: string;
  evaluateCtaButton: string;
  notReadyLabel: string;
  hybridReadyLabel: string;
  colSegment: string;
  colReachable: string;
  colHybrid: string;
  colClassical: string;
  colLegacy: string;
  colNotReady: string;
  colOpsNotReady: string;
  editorialGuardrail: string;
}

export const REGIONAL_UI_COPY: Record<PqcLocale, RegionalUiCopy> = {
  en: {
    kicker: "Post-Quantum Readiness Index · Regional Report",
    backToIndex: "All regions",
    dualLayerBadge: "Dual-layer audit (Homepages + Operational)",
    baselineBadge: "Initial regional baseline (Homepages)",
    measuredOn: "Measured",
    kpiOpsNotReady: "Operational systems not PQC-ready",
    kpiHpNotReady: "Public homepages not PQC-ready",
    kpiHpReady: "Homepages with hybrid ML-KEM",
    kpiLegacyTls: "Endpoints still on legacy TLS ≤1.2",
    legendHybrid: "Hybrid PQC (TLS 1.3 + ML-KEM)",
    legendClassical: "Classical TLS 1.3 only",
    legendLegacy: "Legacy TLS (≤1.2)",
    frontDoorVsOpsTitle: "Homepages and online services in the sample",
    frontDoorVsOpsDesc:
      "A homepage and a login service can use different infrastructure. Each row describes a separate set of tests.",
    frontDoorRow: "Public homepages",
    operationalRow: "Online services",
    tierSectionTitle: "Breakdown by organization type",
    tierSectionDesc:
      "The source groups public services, education and research together. It splits the other records by reported size band.",
    opCategoriesTitle: "Results by service type",
    opCategoriesDesc:
      "Each row counts reachable endpoints of one type. Small samples can produce large percentage differences.",
    sectorsTitle: "Breakdown by industry sector",
    sectorsDesc:
      "Aggregate transport-layer readiness across five regional sectors. Individual organizations remain anonymous.",
    pressChartsTitle: "Press graphics and original files",
    pressChartsDesc:
      "Free for editorial and research reuse with attribution to Talva Research. Available as vector SVG and 2x retina PNG.",
    downloadPng: "Download 2x PNG",
    downloadSvg: "Download SVG",
    copyCitation: "Copy press citation",
    copiedCitation: "Citation copied",
    methodologyTitle: "Methodology, sample confidence & scaling roadmap",
    methodologySampleTitle:
      "Statistical precision (95% Wilson CI + finite-population correction)",
    methodologyScalingTitle:
      "Scaling toward 500 organizations (or 50% of local firms)",
    evaluateCtaTitle: "Want a private post-quantum audit of your own systems?",
    evaluateCtaDesc:
      "Our domain-bound self-serve company evaluator is launching soon as a dedicated Talva app. Request private beta access to get early access when it opens.",
    evaluateCtaButton: "Request beta access",
    notReadyLabel: "not PQC-ready",
    hybridReadyLabel: "hybrid PQC",
    colSegment: "Segment",
    colReachable: "n",
    colHybrid: "Hybrid ML-KEM",
    colClassical: "Classical TLS 1.3",
    colLegacy: "Legacy ≤1.2",
    colNotReady: "Without hybrid (%)",
    colOpsNotReady: "Services without protection",
    editorialGuardrail:
      "Aggregate data only. Measures transport-layer readiness against harvest-now-decrypt-later exposure ahead of 2027–2030 compliance deadlines and does not imply active compromise.",
  },
  sv: {
    kicker: "Kvantberedskapsindex · Regional rapport",
    backToIndex: "Alla regioner",
    dualLayerBadge: "Hemsidor och digitala tjänster",
    baselineBadge: "Hemsidor i regionen",
    measuredOn: "Mätt",
    kpiOpsNotReady: "Digitala tjänster utan postkvantskydd",
    kpiHpNotReady: "Hemsidor utan postkvantskydd",
    kpiHpReady: "Hemsidor med postkvantskydd",
    kpiLegacyTls: "Tjänster kvar på äldre TLS ≤1.2",
    legendHybrid: "Postkvantskydd (TLS 1.3 med ML-KEM)",
    legendClassical: "Endast klassisk TLS 1.3",
    legendLegacy: "Äldre TLS (≤1.2)",
    frontDoorVsOpsTitle: "Hemsidor och digitala tjänster i urvalet",
    frontDoorVsOpsDesc:
      "Vi testade anslutningen till hemsidan och anslutningarna till de digitala tjänsterna var för sig.",
    frontDoorRow: "Publika hemsidor",
    operationalRow: "Digitala tjänster",
    tierSectionTitle: "Fördelning per organisationstyp",
    tierSectionDesc:
      "Källan grupperar offentlig sektor, utbildning och forskning tillsammans. Övriga poster delas in efter rapporterad storleksklass.",
    opCategoriesTitle: "Resultat per tjänstetyp",
    opCategoriesDesc:
      "Wildcard-filtrerade operativa subdomäner mätta med OpenSSL TLS 1.3 + ML-KEM-handskakning.",
    sectorsTitle: "Fördelning per bransch",
    sectorsDesc:
      "Aggregerad transportlagersberedskap i fem sektorer. Enskilda organisationer pekas aldrig ut.",
    pressChartsTitle: "Pressgrafik och originalfiler",
    pressChartsDesc:
      "Fri för redaktionell publicering och forskning med källhänvisning till Talva Research. Vektor-SVG och högupplöst 2x PNG.",
    downloadPng: "Ladda ned 2x PNG",
    downloadSvg: "Ladda ned SVG",
    copyCitation: "Kopiera källhänvisning",
    copiedCitation: "Kopierad",
    methodologyTitle: "Metod, felmarginal & uppskalning",
    methodologySampleTitle:
      "Statistisk precision (95 % Wilson-intervall med ändlig populationskorrigering)",
    methodologyScalingTitle:
      "Uppskalning mot 500 organisationer (eller 50 % av lokala bolag)",
    evaluateCtaTitle: "Vill du testa ditt eget företags kvantberedskap?",
    evaluateCtaDesc:
      "Vårt domänlåsta självtest för företag lanseras snart som en egen Talva-app. Anmäl intresse till stängd beta för förtur när verktyget öppnar.",
    evaluateCtaButton: "Ansök om beta",
    notReadyLabel: "ej kvantsäkra",
    hybridReadyLabel: "hybrid PQC",
    colSegment: "Segment",
    colReachable: "n",
    colHybrid: "Hybrid ML-KEM",
    colClassical: "Klassisk TLS 1.3",
    colLegacy: "Äldre ≤1.2",
    colNotReady: "Utan hybrid (%)",
    colOpsNotReady: "Tjänster utan skydd",
    editorialGuardrail:
      'Endast aggregerad data. Mäter teknisk transportberedskap mot "harvest now, decrypt later" inför 2027–2030 års krav och innebär inte pågående intrång.',
  },
  de: {
    kicker: "Post-Quanten-Index · Regionalbericht",
    backToIndex: "Alle Regionen",
    dualLayerBadge: "Zwei-Ebenen-Audit (Hauptseiten + Operative Systeme)",
    baselineBadge: "Regionale Basisstudie (Hauptseiten)",
    measuredOn: "Gemessen am",
    kpiOpsNotReady: "Operative Systeme nicht PQ-bereit",
    kpiHpNotReady: "Hauptseiten nicht PQ-bereit",
    kpiHpReady: "Hauptseiten mit Hybrid-ML-KEM",
    kpiLegacyTls: "Endpunkte noch auf TLS ≤1.2",
    legendHybrid: "Hybrid-PQC (TLS 1.3 + ML-KEM)",
    legendClassical: "Nur klassisches TLS 1.3",
    legendLegacy: "Älteres TLS (≤1.2)",
    frontDoorVsOpsTitle: "Startseiten und Onlinedienste in der Stichprobe",
    frontDoorVsOpsDesc:
      "Startseiten und Anmeldedienste können unterschiedliche Infrastruktur nutzen. Jede Zeile zeigt eine eigene Gruppe von Tests.",
    frontDoorRow: "Öffentliche Hauptseiten",
    operationalRow: "Onlinedienste",
    tierSectionTitle: "Aufschlüsselung nach Organisationstyp",
    tierSectionDesc:
      "Die Quelle fasst öffentlichen Sektor, Bildung und Forschung zusammen. Die übrigen Einträge sind nach gemeldeter Größenklasse gruppiert.",
    opCategoriesTitle: "Ergebnisse nach Art des Dienstes",
    opCategoriesDesc:
      "Wildcard-gefilterte operative Subdomains, gemessen per OpenSSL TLS 1.3 + ML-KEM-Handshake.",
    sectorsTitle: "Aufschlüsselung nach Sektor",
    sectorsDesc:
      "Aggregierte Transport-Bereitschaft über fünf Sektoren. Einzelne Organisationen bleiben anonym.",
    pressChartsTitle: "Pressegrafiken und Originaldateien",
    pressChartsDesc:
      "Frei für Redaktionen und Forschung mit Quellenangabe Talva Research. Als Vektor-SVG und 2x-PNG verfügbar.",
    downloadPng: "2x PNG herunterladen",
    downloadSvg: "SVG herunterladen",
    copyCitation: "Quellenangabe kopieren",
    copiedCitation: "Kopiert",
    methodologyTitle: "Methodik, Fehlermarge & Skalierung",
    methodologySampleTitle:
      "Statistische Präzision (95-%-Wilson-KI mit Endlichkeitskorrektur)",
    methodologyScalingTitle:
      "Skalierung auf bis zu 500 Unternehmen (bzw. 50 % lokaler Firmen)",
    evaluateCtaTitle: "Post-Quanten-Check für Ihr eigenes Unternehmen?",
    evaluateCtaDesc:
      "Unser domain-gebundenes Selbstbewertungs-Tool startet in Kürze als eigene Talva-App. Fordern Sie jetzt frühen Zugang zur Private Beta an.",
    evaluateCtaButton: "Beta-Zugang anfragen",
    notReadyLabel: "nicht PQ-bereit",
    hybridReadyLabel: "Hybrid-PQC",
    colSegment: "Segment",
    colReachable: "n",
    colHybrid: "Hybrid-ML-KEM",
    colClassical: "Klassisch TLS 1.3",
    colLegacy: "Älter ≤1.2",
    colNotReady: "Ohne Hybrid (%)",
    colOpsNotReady: "Dienste ohne Schutz",
    editorialGuardrail:
      'Nur aggregierte Daten. Misst die Transport-Bereitschaft gegen "Harvest Now, Decrypt Later" im Hinblick auf 2027–2030 und impliziert keinen aktiven Angriff.',
  },
};
