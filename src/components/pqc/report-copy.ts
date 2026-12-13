import {
  getRegionDisplayName,
  type PqcRegionRecord,
  type PqcBucket,
} from "@/content/pqc-index";
import {
  SECTOR_LABELS,
  TIER_LABELS,
  formatDecimalPct,
  type PqcLocale,
} from "@/lib/pqc-stats";

export const reportCopy = {
  en: {
    why: "Why this study?",
    latest: "Latest measurement",
    otherSectors: "Other sectors",
    originals: "Original files",
    industryOther: "Tech, industry & other sectors",
    curatedGroups:
      "The curated list groups domains by sector. These groups do not measure employee counts.",
    education:
      "Education & research can include schools, libraries, online education and research organizations. The source gives no separate university count.",
    curatedEducation:
      "Education & research counts sampled sites. The source gives no separate university count.",
    archiveNote:
      "The original charts and CSV retain earlier labels. The education group covers education and research broadly. Its figures count sites or services. A university total is unavailable.",
    dated: "Dated report",
    exploratory: "Exploratory sample",
    probability: "Stratified sample",
    cite: "Cite Talva Research",
    chart: "Share without hybrid ML-KEM",
    download: "Download chart",
    services: "Online services",
    homepages: "Public homepages",
    of: "of",
    meaning: "What this means",
    explanation:
      "A homepage can run on different servers from a login page or webmail. A test of the homepage alone can miss differences in how those services protect connections.",
    scope:
      "The test looked for hybrid ML-KEM, a way to protect connections against future quantum computers. Services that didn’t use it can still use conventional encryption.",
    limit:
      "This exploratory sample describes the systems tested. It cannot establish a rate for the whole region.",
    more: "Explore the research",
    methodology: "Sampling and methodology",
    test: "We counted a connection as hybrid when it used TLS 1.3 with hybrid ML-KEM key exchange during the test. The percentages include only systems we could reach.",
    precision: "Statistical confidence",
    history: "Measurement history",
    source: "Sample source",
    design: "Sample entries",
    engine: "Test configuration",
    methodLink: "Full methodology and limitations",
    weighted: "Weighted homepage estimate",
    observed: "Observed homepage rate",
    projected: "Projected margin at the target sample size",
    note: "The Wilson interval for services in the CSV assumes independent observations. Services from the same organization may share settings, so that interval can overstate precision.",
    noInterval:
      "We report observed counts only. There is no regional confidence interval for this exploratory sample.",
    corrections: "Corrections",
    current: "This report",
    openLatest: "View latest measurement",
    other: "All regional findings",
    changed: "Different sample or method",
    change: "Change since the previous measurement",
    previous: "Previous sample",
    caveat: "A change between samples alone does not establish a trend.",
    share: "Share image",
    noHybrid: "Without hybrid",
    orgs: "sample entries",
    last: "Latest",
    press: "Press contact",
    reuse:
      "For editorial or research reuse, credit Talva Research and link to this dated report.",
    frame: "Sampling frame",
    resolved: "Domains resolved",
    languages: "Report languages",
  },
  sv: {
    why: "Varför denna studie?",
    latest: "Senaste mätningen",
    otherSectors: "Övriga branscher",
    originals: "Originalfiler",
    industryOther: "Teknik, industri & övriga branscher",
    curatedGroups:
      "Den manuellt sammanställda listan grupperar domäner efter bransch. Grupperna säger inget om antalet anställda.",
    education:
      "Utbildning och forskning kan omfatta skolor, bibliotek, nätutbildning och forskningsorganisationer. Antalet universitet redovisas inte separat.",
    curatedEducation:
      "Utbildning och forskning avser webbplatser i urvalet. Antalet universitet redovisas inte separat.",
    archiveNote:
      "Originaldiagram och CSV-filer har kvar äldre etiketter. Siffrorna för utbildning och forskning gäller webbplatser eller tjänster i urvalet. Antalet universitet redovisas inte separat.",
    dated: "Daterad rapport",
    exploratory: "Utforskande urval",
    probability: "Stratifierat urval",
    cite: "Citera Talva Research",
    chart: "Andel utan hybrid ML-KEM",
    download: "Ladda ned diagram",
    services: "Onlinetjänster",
    homepages: "Publika startsidor",
    of: "av",
    meaning: "Vad innebär resultatet?",
    explanation:
      "En organisations startsida kan ligga på andra servrar än inloggningen eller webbmejlen. Den som bara testar startsidan kan därför missa skillnader i hur anslutningarna skyddas.",
    scope:
      "Vi testade om anslutningen använde hybridnyckelutbyte med ML-KEM, ett skydd mot framtida kvantdatorer. Tjänster utan det skyddet kan fortfarande använda traditionell kryptering.",
    limit:
      "Det utforskande urvalet beskriver bara de testade systemen. Resultatet kan inte generaliseras till hela regionen.",
    more: "Fördjupning",
    methodology: "Urval och metod",
    test: "Vi räknade en anslutning som hybrid när den använde TLS 1.3 med hybridnyckelutbyte med ML-KEM vid testet. Andelarna avser bara de system vi kunde nå.",
    precision: "Statistisk osäkerhet",
    history: "Tidigare mätningar",
    source: "Urvalskälla",
    design: "Poster i urvalet",
    engine: "Testinställningar",
    methodLink: "Metod och begränsningar (engelska)",
    weighted: "Viktad skattning för startsidor",
    observed: "Uppmätt andel för startsidor",
    projected: "Beräknad felmarginal vid planerad urvalsstorlek",
    note: "Wilsonintervallet för tjänster i CSV-filen förutsätter oberoende observationer. Tjänster inom samma organisation kan ha samma inställningar, vilket kan göra att precisionen överskattas.",
    noInterval:
      "Vi redovisar enbart observerade värden. Det utforskande urvalet ger inget konfidensintervall för regionen.",
    corrections: "Rättelser",
    current: "Den här rapporten",
    openLatest: "Visa senaste mätningen",
    other: "Alla regionala resultat",
    changed: "Ändrat urval eller metod",
    change: "Förändring sedan föregående mätning",
    previous: "Föregående urval",
    caveat: "En skillnad mellan två mätningar visar i sig ingen trend.",
    share: "Delningsbild",
    noHybrid: "Utan hybrid",
    orgs: "poster i urvalet",
    last: "Senast",
    press: "Presskontakt",
    reuse:
      "Vid redaktionell användning eller forskning, ange Talva Research som källa och länka till den daterade rapporten.",
    frame: "Urvalsram",
    resolved: "Identifierade domäner",
    languages: "Rapportspråk",
  },
  de: {
    why: "Warum diese Studie?",
    latest: "Aktuelle Messung",
    otherSectors: "Andere Branchen",
    originals: "Originaldateien",
    industryOther: "Technologie, Industrie & weitere Branchen",
    curatedGroups:
      "Die kuratierte Liste gruppiert Domains nach Branche. Diese Einteilung gibt keine Auskunft über die Beschäftigtenzahl.",
    education:
      "Bildung und Forschung kann Schulen, Bibliotheken, Onlinebildung und Forschungseinrichtungen umfassen. Die Zahl der Universitäten wird nicht gesondert ausgewiesen.",
    curatedEducation:
      "Bildung und Forschung erfasst Websites der Stichprobe. Die Zahl der Universitäten wird nicht gesondert ausgewiesen.",
    archiveNote:
      "Die ursprünglichen Grafiken und CSV-Dateien behalten frühere Bezeichnungen bei. Die Angaben zu Bildung und Forschung zählen Websites oder Dienste. Die Zahl der Universitäten wird nicht separat ausgewiesen.",
    dated: "Messbericht",
    exploratory: "Explorative Stichprobe",
    probability: "Geschichtete Stichprobe",
    cite: "Talva Research zitieren",
    chart: "Anteil ohne hybrides ML-KEM",
    download: "Grafik herunterladen",
    services: "Onlinedienste",
    homepages: "Öffentliche Startseiten",
    of: "von",
    meaning: "Was bedeuten die Ergebnisse?",
    explanation:
      "Die Startseite einer Organisation kann auf anderen Servern laufen als ihr Anmeldeportal oder Webmail. Wer nur die Startseite prüft, kann Unterschiede beim Schutz der Verbindungen übersehen.",
    scope:
      "Wir haben geprüft, ob die Verbindung hybrides ML-KEM nutzt, um sich gegen künftige Quantencomputer zu schützen. Auch ohne diesen Schutz können Verbindungen herkömmlich verschlüsselt sein.",
    limit:
      "Diese explorative Stichprobe beschreibt nur die getesteten Systeme. Die Ergebnisse lassen sich nicht auf die gesamte Region übertragen.",
    more: "Details zur Studie",
    methodology: "Stichprobe und Methodik",
    test: "Als hybrid galt eine Verbindung, wenn sie im Test TLS 1.3 mit hybridem ML-KEM-Schlüsselaustausch nutzte. Die Prozentangaben beziehen sich nur auf erreichbare Systeme.",
    precision: "Statistische Genauigkeit",
    history: "Bisherige Messungen",
    source: "Datenquelle",
    design: "Stichprobeneinträge",
    engine: "Testkonfiguration",
    methodLink: "Methodik und Grenzen (Englisch)",
    weighted: "Gewichtete Schätzung für Startseiten",
    observed: "Beobachteter Anteil bei Startseiten",
    projected: "Geschätzte Fehlerspanne bei geplanter Stichprobengröße",
    note: "Das Wilson-Intervall für Dienste in der CSV-Datei geht von unabhängigen Beobachtungen aus. Dienste einer Organisation können dieselben Einstellungen haben, sodass die Genauigkeit überschätzt werden kann.",
    noInterval:
      "Wir geben nur die beobachteten Werte an. Für diese explorative Stichprobe gibt es kein regionales Konfidenzintervall.",
    corrections: "Korrekturen",
    current: "Dieser Bericht",
    openLatest: "Aktuelle Messung öffnen",
    other: "Alle regionalen Ergebnisse",
    changed: "Andere Stichprobe oder Methode",
    change: "Änderung seit der letzten Messung",
    previous: "Vorherige Stichprobe",
    caveat:
      "Eine Veränderung zwischen zwei Stichproben allein belegt keinen Trend.",
    share: "Grafik zum Teilen",
    noHybrid: "Ohne Hybrid",
    orgs: "Stichprobeneinträge",
    last: "Aktuell",
    press: "Pressekontakt",
    reuse:
      "Für redaktionelle und wissenschaftliche Zwecke bitte Talva Research als Quelle nennen und den datierten Bericht verlinken.",
    frame: "Auswahlrahmen",
    resolved: "Aufgelöste Domains",
    languages: "Sprachen des Berichts",
  },
};

export function reportHeadline(region: PqcRegionRecord, locale: PqcLocale) {
  const name = getRegionDisplayName(region, locale);
  const op = region.operationalSummary;
  const rate = (op ?? region.summary).not_pqc_ready_pct;
  const percent = formatDecimalPct(rate, locale);
  if (locale === "sv")
    return `${percent} av de testade ${op ? "tjänsterna" : "startsidorna"} i ${name} använde inte hybridskydd mot kvantattacker`;
  if (locale === "de")
    return `${percent} der getesteten ${op ? "Dienste" : "Startseiten"} in ${name} nutzten kein hybrides Post-Quanten-Verfahren`;
  // Use familiar ratios only near a tenth. The chart always shows the measured rate.
  const tenth = Math.round(rate / 10);
  const words = [
    "",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
  ];
  const share =
    tenth > 0 && tenth < 10 && Math.abs(rate - tenth * 10) <= 1
      ? rate === 50
        ? "Half of"
        : `About ${words[tenth]} in ten`
      : `${percent} of`;
  return `${share} ${op ? "services" : "homepages"} tested in ${name} did not use hybrid post‑quantum protection`;
}

export function comparisonText(
  servicePct: number,
  homepagePct: number,
  locale: PqcLocale,
) {
  // Compare the published one-decimal rates, consistent with the figures shown.
  const gap = Math.round(servicePct * 10) - Math.round(homepagePct * 10);
  const points = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 1,
  }).format(Math.abs(gap) / 10);
  if (locale === "sv")
    return gap === 0
      ? "Andelen var lika stor i båda grupperna."
      : `Andelen var ${points} procentenheter ${gap > 0 ? "högre" : "lägre"} för onlinetjänster än för startsidor.`;
  if (locale === "de")
    return gap === 0
      ? "Der Anteil war in beiden Gruppen gleich."
      : `Bei Onlinediensten war der Anteil um ${points} Prozentpunkte ${gap > 0 ? "höher" : "niedriger"} als bei Startseiten.`;
  return gap === 0
    ? "The two samples had the same rate."
    : `The rate was ${points} percentage points ${gap > 0 ? "higher" : "lower"} for online services than for homepages.`;
}

export function usesCuratedDomains(region: PqcRegionRecord) {
  return region.samplingMetadata.frameSources.some((source) =>
    source.startsWith("regions.json"),
  );
}

export function usesBigPicture(region: PqcRegionRecord) {
  return region.samplingMetadata.frameSources.some((source) =>
    source.startsWith("BigPicture"),
  );
}

export function sectorLabel(
  region: PqcRegionRecord,
  sector: string,
  locale: PqcLocale,
) {
  // The BigPicture importer assigns unmatched industries to this bucket.
  if (sector === "Tech & Industry" && usesBigPicture(region))
    return reportCopy[locale].industryOther;
  return SECTOR_LABELS[locale][sector] ?? sector;
}

export function tierLabel(
  region: PqcRegionRecord,
  tier: string,
  locale: PqcLocale,
) {
  if (tier === "enterprise" && usesCuratedDomains(region))
    return reportCopy[locale].otherSectors;
  return TIER_LABELS[locale][tier] ?? tier;
}

// Facts for the "What this means" summary are computed once, language-neutral.
// Each locale supplies only phrasing, so adding a language means adding one
// entry to summaryPhrases (TypeScript requires it for every PqcLocale).
export interface RegionSummaryFacts {
  name: string;
  services: string | null;
  homepages: string;
  servicesPct: string | null;
  homepagesPct: string;
  gap: "higher" | "lower" | "similar" | null;
  spread: { high: string; highPct: string; low: string; lowPct: string } | null;
}

type SummaryPhrases = {
  total: (f: RegionSummaryFacts) => string;
  gap: (f: RegionSummaryFacts) => string;
  spread: (s: NonNullable<RegionSummaryFacts["spread"]>) => string;
};

const summaryPhrases: Record<PqcLocale, SummaryPhrases> = {
  en: {
    total: (f) =>
      f.services
        ? `Across ${f.name}, ${f.services} tested online services and ${f.homepages} public homepages did not use hybrid ML-KEM.`
        : `Across ${f.name}, ${f.homepages} public homepages did not use hybrid ML-KEM.`,
    gap: (f) =>
      f.gap === "similar"
        ? `Online services and homepages were about equally often without it (${f.servicesPct} and ${f.homepagesPct}).`
        : `Online services such as logins and webmail lacked it ${f.gap === "higher" ? "more" : "less"} often than homepages: ${f.servicesPct} compared with ${f.homepagesPct}.`,
    spread: (s) =>
      `Among industries large enough to report, the share without it ranged from ${s.lowPct} in ${s.low} to ${s.highPct} in ${s.high}.`,
  },
  sv: {
    total: (f) =>
      f.services
        ? `I ${f.name} saknade ${f.services} testade onlinetjänster och ${f.homepages} publika startsidor hybridnyckelutbyte med ML-KEM.`
        : `I ${f.name} saknade ${f.homepages} publika startsidor hybridnyckelutbyte med ML-KEM.`,
    gap: (f) =>
      f.gap === "similar"
        ? `Skyddet saknades ungefär lika ofta i onlinetjänsterna som på startsidorna (${f.servicesPct} respektive ${f.homepagesPct}).`
        : `Onlinetjänster som inloggningar och webbmejl saknade skyddet ${f.gap === "higher" ? "oftare" : "mer sällan"} än startsidorna: ${f.servicesPct} jämfört med ${f.homepagesPct}.`,
    spread: (s) =>
      `Bland de branscher som är stora nog att redovisas var andelen utan skydd lägst inom ${s.low} (${s.lowPct}) och högst inom ${s.high} (${s.highPct}).`,
  },
  de: {
    total: (f) =>
      f.services
        ? `In ${f.name} nutzten ${f.services} getesteten Onlinediensten und ${f.homepages} öffentlichen Startseiten kein hybrides ML-KEM.`
        : `In ${f.name} nutzten ${f.homepages} öffentlichen Startseiten kein hybrides ML-KEM.`,
    gap: (f) =>
      f.gap === "similar"
        ? `Bei Onlinediensten und Startseiten fehlte der Schutz etwa gleich häufig (${f.servicesPct} bzw. ${f.homepagesPct}).`
        : `Onlinedienste wie Logins und Webmail hatten den Schutz ${f.gap === "higher" ? "häufiger" : "seltener"} nicht als Startseiten: ${f.servicesPct} gegenüber ${f.homepagesPct}.`,
    spread: (s) =>
      `Unter den Branchen, die groß genug für eine Auswertung sind, reichte der Anteil ohne Schutz von ${s.lowPct} (${s.low}) bis ${s.highPct} (${s.high}).`,
  },
};

const SIMILAR_GAP_PP = 3;

export function regionSummaryFacts(
  region: PqcRegionRecord,
  locale: PqcLocale,
): RegionSummaryFacts | null {
  const hp = region.summary;
  if (!hp?.reachable) return null;
  const op = region.operationalSummary?.reachable
    ? region.operationalSummary
    : null;
  const pct = (b: PqcBucket) =>
    formatDecimalPct((100 * (b.reachable - b.hybrid_pqc)) / b.reachable, locale);
  const rate = (b: PqcBucket) => (b.reachable - b.hybrid_pqc) / b.reachable;
  let gap: RegionSummaryFacts["gap"] = null;
  if (op) {
    const d = 100 * (rate(op) - rate(hp));
    gap = Math.abs(d) < SIMILAR_GAP_PP ? "similar" : d > 0 ? "higher" : "lower";
  }
  // Compare only reportable industries, and never the catch-all bucket.
  const minN = region.samplingMetadata?.minSubgroupCellN ?? 15;
  const groups = region.sectors
    .map((row) => ({ row, b: op ? row.operational : row }))
    .filter(
      ({ row, b }) =>
        b &&
        b.reachable >= minN &&
        !(row.sector === "Tech & Industry" && usesBigPicture(region)),
    )
    .map(({ row, b }) => ({ name: sectorLabel(region, row.sector, locale), b: b! }))
    .sort((x, y) => rate(x.b) - rate(y.b));
  const low = groups[0];
  const high = groups[groups.length - 1];
  const spread =
    low && high && groups.length >= 2 && rate(high.b) - rate(low.b) > 0.0001
      ? { low: low.name, lowPct: pct(low.b), high: high.name, highPct: pct(high.b) }
      : null;
  return {
    name: getRegionDisplayName(region, locale),
    services: op ? observedWithoutHybrid(op, locale) : null,
    homepages: observedWithoutHybrid(hp, locale),
    servicesPct: op ? pct(op) : null,
    homepagesPct: pct(hp),
    gap,
    spread,
  };
}

export function regionSummary(region: PqcRegionRecord, locale: PqcLocale) {
  const f = regionSummaryFacts(region, locale);
  if (!f) return [];
  const p = summaryPhrases[locale];
  return [
    p.total(f),
    f.gap ? p.gap(f) : null,
    f.spread ? p.spread(f.spread) : null,
  ].filter((x): x is string => Boolean(x));
}

export function observedWithoutHybrid(
  bucket: PqcBucket | null,
  locale: PqcLocale,
) {
  if (!bucket?.reachable) return "—";
  return `${bucket.reachable - bucket.hybrid_pqc} ${reportCopy[locale].of} ${bucket.reachable}`;
}
