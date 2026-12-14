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
    dated: "Research report",
    exploratory: "Exploratory sample",
    probability: "Stratified sample",
    cite: "Cite Talva Research",
    chart: "Share with post-quantum protection",
    download: "Download chart",
    services: "Online services",
    homepages: "Public homepages",
    of: "of",
    inSample: "in the sample",
    estimate: "Weighted estimate",
    weighting:
      "The estimates account for each organization’s chance of being selected.",
    meaning: "What this means",
    explanation:
      "When you click “Sign in” on a homepage, your browser may connect to a different server. We test the two connections separately because they can use different protection.",
    scope:
      "We checked for a specific form of post-quantum protection that combines ML-KEM with a conventional key exchange. Connections without this protection can still be encrypted.",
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
    why: "Varför gör vi mätningen?",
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
    dated: "Forskningsrapport",
    exploratory: "Explorativ studie",
    probability: "Stratifierat urval",
    cite: "Citera Talva Research",
    chart: "Andel med postkvantskydd",
    download: "Ladda ned diagram",
    services: "Digitala tjänster",
    homepages: "Hemsidor",
    of: "av",
    inSample: "i urvalet",
    estimate: "Viktad uppskattning",
    weighting:
      "Viktningen tar hänsyn till hur stor chans varje organisation hade att komma med i urvalet.",
    meaning: "Vad innebär resultatet?",
    explanation:
      "När du går från en organisations hemsida till inloggningen kan du ansluta till en annan server. Därför testar vi anslutningarna var för sig.",
    scope:
      "Vi undersökte en form av postkvantskydd där en ny teknik, ML-KEM, kombineras med ett traditionellt sätt att utbyta krypteringsnycklar. Även en anslutning utan det här skyddet kan vara krypterad.",
    limit:
      "Resultatet gäller bara det vi testade. Urvalet räcker inte för att dra slutsatser om hela regionen.",
    more: "Fördjupning",
    methodology: "Urval och metod",
    test: "Vi räknade en anslutning som postkvantskyddad om den använde TLS 1.3 och kombinerade ML-KEM med ett traditionellt nyckelutbyte. Bara anslutningar som svarade ingår i resultatet.",
    precision: "Statistisk osäkerhet",
    history: "Tidigare mätningar",
    source: "Urvalskälla",
    design: "Poster i urvalet",
    engine: "Testinställningar",
    methodLink: "Metod och begränsningar (engelska)",
    weighted: "Viktad uppskattning för hemsidor",
    observed: "Uppmätt andel för hemsidor",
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
    dated: "Forschungsbericht",
    exploratory: "Explorative Stichprobe",
    probability: "Geschichtete Stichprobe",
    cite: "Talva Research zitieren",
    chart: "Anteil mit Post-Quanten-Schutz",
    download: "Grafik herunterladen",
    services: "Onlinedienste",
    homepages: "Startseiten",
    of: "von",
    inSample: "in der Stichprobe",
    estimate: "Gewichtete Schätzung",
    weighting:
      "Die Gewichtung berücksichtigt, wie wahrscheinlich es war, dass eine Organisation ausgewählt wurde.",
    meaning: "Was bedeuten die Ergebnisse?",
    explanation:
      "Wenn Sie auf der Startseite auf „Anmelden“ klicken, kann Ihr Browser eine Verbindung zu einem anderen Server aufbauen. Wir prüfen die Verbindungen getrennt, weil sie unterschiedlich geschützt sein können.",
    scope:
      "Als Post-Quanten-Schutz gilt in dieser Studie die Kombination von ML-KEM mit einem herkömmlichen Schlüsselaustausch. Auch ohne diesen Schutz kann eine Verbindung verschlüsselt sein.",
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
      : `Andelen var ${points} procentenheter ${gap > 0 ? "högre" : "lägre"} för digitala tjänster än för hemsidor.`;
  if (locale === "de")
    return gap === 0
      ? "Der Anteil war in beiden Gruppen gleich."
      : `Bei Onlinediensten war der Anteil um ${points} Prozentpunkte ${gap > 0 ? "höher" : "niedriger"} als bei Startseiten.`;
  return gap === 0
    ? "Both groups had the same rate."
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
  gap: "higher" | "lower" | "similar" | null;
  spread: {
    operational: boolean;
    high: string;
    highPct: string;
    low: string;
    lowPct: string;
  } | null;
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
        ? `In the sample for ${f.name}, ${f.homepages} homepages and ${f.services} online services used post-quantum protection.`
        : `In the sample for ${f.name}, ${f.homepages} homepages used post-quantum protection.`,
    gap: (f) =>
      f.gap === "similar"
        ? "The shares were similar for both groups."
        : `Post-quantum protection was more common on ${f.gap === "higher" ? "homepages than on online services" : "online services than on homepages"}.`,
    spread: (s) =>
      `The share of tested ${s.operational ? "online services" : "homepages"} with post-quantum protection was ${s.lowPct} in “${s.low}” and ${s.highPct} in “${s.high}”.`,
  },
  sv: {
    total: (f) =>
      f.services
        ? `I urvalet för ${f.name} hade ${f.homepages} hemsidor och ${f.services} digitala tjänster postkvantskydd.`
        : `I urvalet för ${f.name} hade ${f.homepages} hemsidor postkvantskydd.`,
    gap: (f) =>
      f.gap === "similar"
        ? "Andelarna var ungefär lika stora i båda grupperna."
        : `Postkvantskydd var vanligare ${f.gap === "higher" ? "på hemsidor än i digitala tjänster" : "i digitala tjänster än på hemsidor"}.`,
    spread: (s) =>
      `I kategorin ”${s.low}” hade ${s.lowPct} av de testade ${s.operational ? "digitala tjänsterna" : "hemsidorna"} postkvantskydd. Motsvarande andel i ”${s.high}” var ${s.highPct}.`,
  },
  de: {
    total: (f) =>
      f.services
        ? `In der Stichprobe für ${f.name} nutzten ${f.homepages} Startseiten und ${f.services} Onlinedienste Post-Quanten-Schutz.`
        : `In der Stichprobe für ${f.name} nutzten ${f.homepages} Startseiten Post-Quanten-Schutz.`,
    gap: (f) =>
      f.gap === "similar"
        ? "Die Anteile waren in beiden Gruppen ähnlich."
        : `Bei ${f.gap === "higher" ? "Startseiten" : "Onlinediensten"} war der Schutz häufiger als bei ${f.gap === "higher" ? "Onlinediensten" : "Startseiten"}.`,
    spread: (s) =>
      `Der Anteil der getesteten ${s.operational ? "Onlinedienste" : "Startseiten"} mit Post-Quanten-Schutz lag in der Kategorie „${s.low}“ bei ${s.lowPct} und in der Kategorie „${s.high}“ bei ${s.highPct}.`,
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
  const pct = (b: PqcBucket) => formatDecimalPct(observedWithPct(b), locale);
  const readyRate = (b: PqcBucket) => b.hybrid_pqc / b.reachable;
  let gap: RegionSummaryFacts["gap"] = null;
  if (op) {
    const d = 100 * (readyRate(hp) - readyRate(op));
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
    .map(({ row, b }) => ({
      name: sectorLabel(region, row.sector, locale),
      b: b!,
    }))
    .sort((x, y) => readyRate(x.b) - readyRate(y.b));
  const low = groups[0];
  const high = groups[groups.length - 1];
  const spread =
    low && high && groups.length >= 2 && readyRate(high.b) - readyRate(low.b) > 0.0001
      ? {
          operational: !!op,
          low: low.name,
          lowPct: pct(low.b),
          high: high.name,
          highPct: pct(high.b),
        }
      : null;
  return {
    name: getRegionDisplayName(region, locale),
    services: op ? observedWithHybrid(op, locale) : null,
    homepages: observedWithHybrid(hp, locale),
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

// Sample tables and diagrams show the actual observations. Published top-line
// rates can instead be weighted regional estimates.
export function sampleBar(bucket: PqcBucket) {
  const pct = (n: number) =>
    bucket.reachable ? (100 * n) / bucket.reachable : 0;
  return {
    hybridPct: pct(bucket.hybrid_pqc),
    classicalPct: pct(bucket.classical_tls13),
    legacyPct: pct(bucket.legacy_tls),
  };
}

export function observedWithPct(bucket: PqcBucket) {
  return bucket.reachable ? (100 * bucket.hybrid_pqc) / bucket.reachable : 0;
}

export function observedWithHybrid(
  bucket: PqcBucket | null,
  locale: PqcLocale,
) {
  if (!bucket?.reachable) return "—";
  const count = new Intl.NumberFormat(locale);
  return `${count.format(bucket.hybrid_pqc)} ${reportCopy[locale].of} ${count.format(bucket.reachable)}`;
}

export function observedWithoutPct(bucket: PqcBucket) {
  return bucket.reachable
    ? (100 * (bucket.reachable - bucket.hybrid_pqc)) / bucket.reachable
    : 0;
}

export function observedWithoutHybrid(
  bucket: PqcBucket | null,
  locale: PqcLocale,
) {
  if (!bucket?.reachable) return "—";
  const count = new Intl.NumberFormat(locale);
  return `${count.format(bucket.reachable - bucket.hybrid_pqc)} ${reportCopy[locale].of} ${count.format(bucket.reachable)}`;
}
