import {
  getRegionDisplayName,
  type PqcRegionRecord,
} from "@/content/pqc-index";
import { formatDecimalPct, type PqcLocale } from "@/lib/pqc-stats";

export const reportCopy = {
  en: {
    latest: "Latest measurement",
    dated: "Dated report",
    exploratory: "Exploratory sample",
    probability: "Stratified sample",
    cite: "Cite Talva Research",
    chart: "Share without hybrid ML-KEM",
    download: "Download chart",
    organizations: (n: number) =>
      `Talva Research tested services at ${n} organizations.`,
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
    multiple:
      "Each service counts separately. One organization can run several services.",
    more: "Explore the research",
    methodology: "Sampling and methodology",
    test: "We counted a connection as hybrid when it used TLS 1.3 with hybrid ML-KEM key exchange during the test. The percentages include only systems we could reach.",
    precision: "Statistical confidence",
    history: "Measurement history",
    source: "Sample source",
    design: "Organizations sampled",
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
    orgs: "organizations",
    last: "Latest",
    press: "Press contact",
    reuse:
      "For editorial or research reuse, credit Talva Research and link to this dated report.",
    frame: "Sampling frame",
    resolved: "Domains resolved",
    languages: "Report languages",
  },
  sv: {
    latest: "Senaste mätningen",
    dated: "Daterad rapport",
    exploratory: "Utforskande urval",
    probability: "Stratifierat urval",
    cite: "Citera Talva Research",
    chart: "Andel utan hybrid ML-KEM",
    download: "Ladda ned diagram",
    organizations: (n: number) =>
      `Talva Research testade tjänster hos ${n} organisationer.`,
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
    multiple:
      "Varje tjänst räknas för sig. En organisation kan ha flera tjänster.",
    more: "Fördjupning",
    methodology: "Urval och metod",
    test: "Vi räknade en anslutning som hybrid när den använde TLS 1.3 med hybridnyckelutbyte med ML-KEM vid testet. Andelarna avser bara de system vi kunde nå.",
    precision: "Statistisk osäkerhet",
    history: "Tidigare mätningar",
    source: "Urvalskälla",
    design: "Organisationer i urvalet",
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
    orgs: "organisationer",
    last: "Senast",
    press: "Presskontakt",
    reuse:
      "Vid redaktionell användning eller forskning, ange Talva Research som källa och länka till den daterade rapporten.",
    frame: "Urvalsram",
    resolved: "Identifierade domäner",
    languages: "Rapportspråk",
  },
  de: {
    latest: "Aktuelle Messung",
    dated: "Messbericht",
    exploratory: "Explorative Stichprobe",
    probability: "Geschichtete Stichprobe",
    cite: "Talva Research zitieren",
    chart: "Anteil ohne hybrides ML-KEM",
    download: "Grafik herunterladen",
    organizations: (n: number) =>
      `Talva Research hat Dienste von ${n} Organisationen getestet.`,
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
    multiple:
      "Jeder Dienst zählt einzeln. Eine Organisation kann mehrere Dienste betreiben.",
    more: "Details zur Studie",
    methodology: "Stichprobe und Methodik",
    test: "Als hybrid galt eine Verbindung, wenn sie im Test TLS 1.3 mit hybridem ML-KEM-Schlüsselaustausch nutzte. Die Prozentangaben beziehen sich nur auf erreichbare Systeme.",
    precision: "Statistische Genauigkeit",
    history: "Bisherige Messungen",
    source: "Datenquelle",
    design: "Ausgewählte Organisationen",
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
    orgs: "Organisationen",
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
