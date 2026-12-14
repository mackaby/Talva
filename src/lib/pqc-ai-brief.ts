import type { PqcBucket } from "@/content/pqc-index";
import { SITE_URL } from "@/content/site";
import {
  formatReleaseDate,
  getPqcReleaseFinding,
  isWeightedResult,
  pqcReleaseMarkdownUrl,
  pqcReleaseUrl,
  TALVA_ABOUT,
  TALVA_ABOUT_HEADING,
  type PqcReleaseRecord,
} from "@/lib/pqc-release";
import {
  formatDecimalPct,
  OP_CATEGORY_LABELS,
  SECTOR_LABELS,
  TIER_LABELS,
  type PqcLocale,
} from "@/lib/pqc-stats";

function pct(value: number, locale: PqcLocale): string {
  return formatDecimalPct(value, locale);
}

function intFmt(value: number, locale: PqcLocale): string {
  return new Intl.NumberFormat(
    locale === "sv" ? "sv-SE" : locale === "de" ? "de-DE" : "en-US",
  ).format(value);
}

function observedWithPct(bucket: PqcBucket): number {
  return bucket.reachable > 0
    ? Math.round((1000 * bucket.hybrid_pqc) / bucket.reachable) / 10
    : 0;
}

function observedWithoutPct(bucket: PqcBucket): number {
  return bucket.reachable > 0
    ? Math.round(
        (1000 * (bucket.reachable - bucket.hybrid_pqc)) / bucket.reachable,
      ) / 10
    : 0;
}

function sectorDisplay(sector: string, locale: PqcLocale): string {
  if (sector === "Tech & Industry") {
    return locale === "sv"
      ? "Teknik, industri & övriga branscher"
      : locale === "de"
        ? "Technik, Industrie & übrige Branchen"
        : "Tech, industry & other sectors";
  }
  return SECTOR_LABELS[locale]?.[sector] ?? sector;
}

function bucketRow(
  label: string,
  bucket: PqcBucket,
  locale: PqcLocale,
  useWeighted = false,
): string {
  const withP = useWeighted ? bucket.hybrid_pqc_pct : observedWithPct(bucket);
  const withoutP = useWeighted
    ? bucket.not_pqc_ready_pct
    : observedWithoutPct(bucket);
  const classicalP = useWeighted
    ? bucket.classical_tls13_pct
    : bucket.reachable > 0
      ? Math.round((1000 * bucket.classical_tls13) / bucket.reachable) / 10
      : 0;
  const legacyP = useWeighted
    ? bucket.legacy_tls_pct
    : bucket.reachable > 0
      ? Math.round((1000 * bucket.legacy_tls) / bucket.reachable) / 10
      : 0;
  return `| ${label} | ${intFmt(bucket.reachable, locale)} | ${pct(withP, locale)} (${intFmt(bucket.hybrid_pqc, locale)}) | ${pct(classicalP, locale)} (${intFmt(bucket.classical_tls13, locale)}) | ${pct(legacyP, locale)} (${intFmt(bucket.legacy_tls, locale)}) | ${pct(withoutP, locale)} (${intFmt(bucket.reachable - bucket.hybrid_pqc, locale)}) |`;
}

/**
 * Builds a complete, neutral, self-contained Markdown data brief for a dated
 * PQC release with upfront commercial disclosure, full 3-way TLS tables,
 * exact suppression accounting, and transparent methodological limitations.
 */
export function buildPqcReleaseAiMarkdown(
  release: PqcReleaseRecord,
  locale: PqcLocale = release.region.defaultLocale,
): string {
  const { region } = release;
  const sm = region.samplingMetadata;
  const hp = region.summary;
  const op = region.operationalSummary;
  const finding = getPqcReleaseFinding(release, locale);
  const name = locale === "en" ? region.displayNameEn : region.displayName;
  const dateText = formatReleaseDate(release.releaseDate, locale);
  const pageUrl = pqcReleaseUrl(release, locale);
  const mdUrl = pqcReleaseMarkdownUrl(release, locale);
  const csvUrl = `${SITE_URL}${release.csvPath}`;
  const methodUrl = `${SITE_URL}/research/methodology`;
  const chart =
    region.charts[locale] ??
    region.charts[region.defaultLocale] ??
    region.charts.en;
  const chartPngUrl = chart?.png ? `${SITE_URL}${chart.png}` : null;
  const chartSvgUrl = chart?.svg ? `${SITE_URL}${chart.svg}` : null;
  const hpWeighted = isWeightedResult(region, false);
  const opWeighted = Boolean(op && isWeightedResult(region, true));
  const minCell = sm.minSubgroupCellN ?? 15;
  const maxFrac = sm.maxSamplingFraction
    ? Math.round(sm.maxSamplingFraction * 100)
    : 70;

  // Count both omitted whole breakdown rows AND omitted operational sub-rows
  // (e.g. a sector whose homepages meet n >= 15 while its operational endpoints < 15).
  const suppressedWhole =
    (sm.suppressedBreakdowns?.tiers ?? 0) +
    (sm.suppressedBreakdowns?.sectors ?? 0) +
    (sm.suppressedBreakdowns?.operationalCategories ?? 0);
  const suppressedSectorOps = op
    ? region.sectors.filter((s) => s.operational === null).length
    : 0;
  const suppressedTierOps = op
    ? region.tiers.filter((t) => t.operational === null).length
    : 0;
  const suppressedTotal =
    suppressedWhole + suppressedSectorOps + suppressedTierOps;

  const topCategory = op
    ? [...region.operationalCategories].sort(
        (a, b) => b.reachable - a.reachable,
      )[0]
    : undefined;
  const topCategoryShare =
    topCategory && op && op.reachable > 0
      ? Math.round((1000 * topCategory.reachable) / op.reachable) / 10
      : null;

  const webmailCat = op
    ? region.operationalCategories.find(
        (c) => c.category === "Webmail & Exchange",
      )
    : undefined;
  const nonMailCats = op
    ? region.operationalCategories.filter(
        (c) => c.category !== "Webmail & Exchange",
      )
    : [];
  const nonMailN = nonMailCats.reduce((acc, c) => acc + c.reachable, 0);
  const nonMailHybrid = nonMailCats.reduce((acc, c) => acc + c.hybrid_pqc, 0);
  const nonMailLegacy = nonMailCats.reduce((acc, c) => acc + c.legacy_tls, 0);
  const nonMailSummary =
    webmailCat &&
    nonMailN >= minCell &&
    (sm.suppressedBreakdowns?.operationalCategories ?? 0) === 0
      ? {
          n: nonMailN,
          hybridPct: Math.round((1000 * nonMailHybrid) / nonMailN) / 10,
          legacyPct: Math.round((1000 * nonMailLegacy) / nonMailN) / 10,
        }
      : null;
  const isSwedishSubnational =
    region.slug !== "se-sweden" && sm.geoCode.startsWith("SE");

  const isSv = locale === "sv";
  const isDe = locale === "de";

  const t = isSv
    ? {
        headerNote:
          "> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.",
        metaTitle: "## Metadata & källor",
        summaryTitle: "## Huvudresultat (både med och utan hybrid ML-KEM)",
        hpLabel: "Hemsidor",
        opLabel: "Digitala tjänster",
        hpLongLabel: "Hemsidor (publik huvudsida)",
        opLongLabel: "Digitala tjänster (domänbundna subdomäner)",
        ciTitle: "## Statistisk osäkerhet (95 % konfidensintervall)",
        serviceTitle: "## Uppdelning per tjänstetyp (oviktat urval)",
        tierTitle: "## Uppdelning per organisationstyp (oviktat urval)",
        sectorTitle: "## Uppdelning per bransch (oviktat urval)",
        methodTitle: "## Urval, metod & begränsningar",
        caveatsTitle: "## Teknisk tolkning & begränsningar",
        citeTitle: "## Källa och utgivare",
        attribution: "Föreslagen källhänvisning vid citering:",
        cols: "| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |",
        subgroupWarning: isSwedishSubnational
          ? `*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (\`se-sweden\`, n = 9 882): https://talva.dev/pqc-index/se-sweden/${release.releaseDate}.*`
          : "*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter).*",
        scopeLead: op
          ? `**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos ${intFmt(op.orgs_with_operational, locale)} av ${intFmt(hp.reachable, locale)} organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).`
          : "",
        suppressedNote: `Delgrupper med färre än ${minCell} nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger ${minCell}).`,
        suppressedRow: (label: string) =>
          `| ${label} | < ${minCell} (maskerad) | — | — | — | — |`,
        noServiceRows: `Inga enskilda tjänstekategorier nådde anonymitetströskeln på minst ${minCell} nåbara tjänster i denna region.`,
        weightedTag: "viktad skattning",
        observedTag: "observerat i urvalet",
        metaDate: "Mätdatum",
        metaMethod: "Metod",
        metaUrl: "Rapport-URL",
        metaMd: "Markdown-version",
        metaCsv: "Öppen data (CSV)",
        metaMethodUrl: "Fullständig metod",
        metaPng: "Pressgrafik (PNG, utan rubrik)",
        metaSvg: "Pressgrafik (SVG, utan rubrik)",
        metaReg: "Regulatorisk kontext",
        withPhrase: "med hybrid ML-KEM",
        withoutPhrase: "utan hybrid ML-KEM",
        observedPrefix: "Observerat i urvalet",
        classicalLabel: "klassisk TLS 1.3",
        legacyLabel: "äldre TLS ≤ 1.2",
        ofReachableHp: (r: string, s: string, u: string) =>
          `av ${r} nåbara hemsidor (${s} i urvalet, ${u} ej nåbara)`,
        ofReachableOp: (r: string, o: string) =>
          `av ${r} nåbara domänbundna digitala tjänster hos ${o} organisationer i urvalet`,
        weightedCi: "viktad skattning",
        clusterCi: "klusterrobust viktad skattning",
        orgExposure: (p: string) =>
          `- **Exponering på organisationsnivå:** ${p} av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.`,
        frameSources: "Urvalsramens källor",
        frameVsSample: (s: string, f: string, d: string) =>
          sm.methodologyVersion === "v4"
            ? `- **Urvalsram (N) och urval (n):** ${s} utvalda via disproportionerligt stratifierat slumpurval ur ${f} huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (${d} lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.`
            : `- **Urvalsram (N) och urval (n):** ${s} slumpvis utvalda av ${f} huvudkontorsverifierade organisationer med minst 11 anställda (${d} lösta domäner). Enmans- och mikroföretag (0–10 anställda) samt tvetydiga flerfilialkedjor ingår inte i urvalsramen.`,
        anonymityLine: (maxF: number, minC: number, sup: number) =>
          `- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst ${maxF} % av verifierade organisationer och högst 500 per län (minst ${100 - maxF} % exkluderas alltid). Delgrupper med färre än ${minC} nåbara enheter maskeras (${sup} ${sup === 1 ? "maskerad delgrupp/tjänsterad" : "maskerade delgrupper/tjänsterader"} i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.`,
        passiveLine: (ossl: string, groups: string) =>
          `- **Passiv TLS-mätning:** ${ossl} mot \`${groups}\` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).`,
        cohortLabel: "Urvalets fingeravtryck",
      }
    : isDe
      ? {
          headerNote:
            "> **Strukturierter Datenexport (Markdown) von Talva Research.** Kommerzieller Hinweis: Talva entwickelt Software und Plattformen mit Post-Quanten-Sicherheit. Nur aggregierte Messdaten; einzelne Organisationen werden nie genannt.",
          metaTitle: "## Metadaten & Quellen",
          summaryTitle: "## Hauptergebnisse (mit und ohne hybrides ML-KEM)",
          hpLabel: "Startseiten",
          opLabel: "Onlinedienste",
          hpLongLabel: "Öffentliche Startseiten",
          opLongLabel: "Onlinedienste (domain-gebundene Subdomains)",
          ciTitle: "## Statistische Unsicherheit (95-%-Konfidenzintervall)",
          serviceTitle:
            "## Aufschlüsselung nach Dienstart (ungewichtete Stichprobe)",
          tierTitle:
            "## Aufschlüsselung nach Organisationstyp (ungewichtete Stichprobe)",
          sectorTitle:
            "## Aufschlüsselung nach Branche (ungewichtete Stichprobe)",
          methodTitle: "## Stichprobe, Methodik & Grenzen",
          caveatsTitle: "## Technische Einordnung & Einschränkungen",
          citeTitle: "## Quelle und Herausgeber",
          attribution: "Empfohlene Quellenangabe bei Zitierung:",
          cols: "| Segment | Getestet (n) | Mit hybridem ML-KEM | Klassisches TLS 1.3 | Älteres TLS ≤ 1.2 | Ohne hybrides ML-KEM |",
          subgroupWarning: isSwedishSubnational
            ? `*Hinweis: Die folgenden Untergruppen sind ungewichtete Stichprobenzahlen ohne regionale Konfidenzintervalle. Kleine Gruppen (n = 15–35, insbesondere bei mehreren Diensten pro Organisation) weisen große Fehlerspannen (±15–20 Prozentpunkte) auf. Für größere Untergruppenstichproben siehe den nationalen Schweden-Bericht (\`se-sweden\`, n = 9.882): https://talva.dev/pqc-index/se-sweden/${release.releaseDate}/en.*`
            : "*Hinweis: Die folgenden Untergruppen sind ungewichtete Stichprobenzahlen ohne regionale Konfidenzintervalle. Kleine Gruppen (n = 15–35, insbesondere bei mehreren Diensten pro Organisation) weisen große Fehlerspannen (±15–20 Prozentpunkte) auf.*",
          scopeLead: op
            ? `**Abgrenzung:** Die Kennzahl für Onlinedienste bezieht sich ausdrücklich auf **domain-gebundene Dienste unter der eigenen Domain (Eigenbetrieb und Webhosting)** (gefunden bei ${intFmt(op.orgs_with_operational, locale)} von ${intFmt(hp.reachable, locale)} Organisationen mit erreichbarer Startseite), nicht auf reine Drittanbieter-SaaS-Domains (wie Microsoft 365 oder Google Workspace).`
            : "",
          suppressedNote: `Untergruppen mit weniger als ${minCell} erreichbaren Endpunkten werden aus Anonymitätsgründen nicht separat ausgewiesen (einschließlich einzelner Dienstzeilen in Branchen-/Größentabellen unter ${minCell}).`,
          suppressedRow: (label: string) =>
            `| ${label} | < ${minCell} (unterdrückt) | — | — | — | — |`,
          noServiceRows: `Keine einzelne Dienstkategorie erreichte in dieser Region die Anonymitätsschwelle von mindestens ${minCell} erreichbaren Diensten.`,
          weightedTag: "gewichtete Schätzung",
          observedTag: "in der Stichprobe beobachtet",
          metaDate: "Messdatum",
          metaMethod: "Methodik",
          metaUrl: "Berichts-URL",
          metaMd: "Markdown-Version",
          metaCsv: "Offene Daten (CSV)",
          metaMethodUrl: "Vollständige Methodik",
          metaPng: "Pressegrafik (PNG, ohne Titel)",
          metaSvg: "Pressegrafik (SVG, ohne Titel)",
          metaReg: "Regulatorischer Kontext",
          withPhrase: "mit hybridem ML-KEM",
          withoutPhrase: "ohne hybrides ML-KEM",
          observedPrefix: "In der Stichprobe beobachtet",
          classicalLabel: "klassisches TLS 1.3",
          legacyLabel: "älteres TLS ≤ 1.2",
          ofReachableHp: (r: string, s: string, u: string) =>
            `von ${r} erreichbaren Startseiten (${s} in der Stichprobe, ${u} nicht erreichbar)`,
          ofReachableOp: (r: string, o: string) =>
            `von ${r} erreichbaren domain-gebundenen Onlinediensten bei ${o} Organisationen in der Stichprobe`,
          weightedCi: "gewichtete Schätzung",
          clusterCi: "clusterrobuste gewichtete Schätzung",
          orgExposure: (p: string) =>
            `- **Betroffenheit auf Organisationsebene:** ${p} der Organisationen mit erreichbaren Onlinediensten hatten mindestens einen Dienst ohne hybrides ML-KEM.`,
          frameSources: "Quellen der Grundgesamtheit",
          frameVsSample: (s: string, f: string, d: string) =>
            sm.methodologyVersion === "v4"
              ? `- **Grundgesamtheit (N) und Stichprobe (n):** ${s} geschichtet zufällig ausgewählt aus ${f} geprüften Organisationen in **Overture Maps Places (2026-11-18.0)** und BigPicture (${d} aufgelöste Domains), gewichtet per Horvitz-Thompson-Schätzer.`
              : `- **Grundgesamtheit (N) und Stichprobe (n):** ${s} zufällig ausgewählt aus ${f} geprüften Organisationen mit mindestens 11 Beschäftigten (${d} aufgelöste Domains). Kleinstbetriebe (0–10 Beschäftigte) sind nicht enthalten.`,
          anonymityLine: (maxF: number, minC: number, sup: number) =>
            `- **Strikte Teilstichprobe & Anonymität:** Jede Region ist auf höchstens ${maxF} % und 500 Organisationen begrenzt (mindestens ${100 - maxF} % bleiben ausgeschlossen). Untergruppen mit weniger als ${minC} erreichbaren Endpunkten werden unterdrückt (${sup} ${sup === 1 ? "unterdrückte Untergruppe/Dienstzeile" : "unterdrückte Untergruppen/Dienstzeilen"}). Einzelne Unternehmen werden nie genannt.`,
          passiveLine: (ossl: string, groups: string) =>
            `- **Passive TLS-Messung:** ${ossl} gegen \`${groups}\` auf TCP/443 (ausschließlich passiver TLS-Handshake).`,
          cohortLabel: "Stichproben-Fingerabdruck",
        }
      : {
          headerNote:
            "> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.",
          metaTitle: "## Metadata & Sources",
          summaryTitle:
            "## Headline Results (both with and without hybrid ML-KEM)",
          hpLabel: "Homepages",
          opLabel: "Online services",
          hpLongLabel: "Public homepages",
          opLongLabel: "Online services (organization-hosted subdomains)",
          ciTitle: "## Statistical Confidence (95% Confidence Intervals)",
          serviceTitle: "## Breakdown by Service Type (unweighted sample)",
          tierTitle: "## Breakdown by Organization Type (unweighted sample)",
          sectorTitle: "## Breakdown by Sector (unweighted sample)",
          methodTitle: "## Sampling, Methodology & Limitations",
          caveatsTitle: "## Technical Interpretation & Caveats",
          citeTitle: "## Source and publisher",
          attribution: "Suggested source citation:",
          cols: "| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |",
          subgroupWarning: isSwedishSubnational
            ? `*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (\`se-sweden\`, n = 9,882): https://talva.dev/pqc-index/se-sweden/${release.releaseDate}/en.*`
            : "*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points).*",
          scopeLead: op
            ? `**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across ${intFmt(op.orgs_with_operational, locale)} of ${intFmt(hp.reachable, locale)} organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).`
            : "",
          suppressedNote: `Subgroups with fewer than ${minCell} reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below ${minCell}).`,
          suppressedRow: (label: string) =>
            `| ${label} | < ${minCell} (withheld) | — | — | — | — |`,
          noServiceRows: `No individual service category reached the anonymity threshold of at least ${minCell} reachable endpoints in this region.`,
          weightedTag: "weighted estimate",
          observedTag: "observed in sample",
          metaDate: "Measurement date",
          metaMethod: "Methodology",
          metaUrl: "Report URL",
          metaMd: "Markdown edition",
          metaCsv: "Aggregate CSV",
          metaMethodUrl: "Full methodology",
          metaPng: "Press chart (PNG, title-free)",
          metaSvg: "Press chart (SVG, title-free)",
          metaReg: "Regulatory context",
          withPhrase: "with hybrid ML-KEM",
          withoutPhrase: "without hybrid ML-KEM",
          observedPrefix: "Observed in sample",
          classicalLabel: "classical TLS 1.3",
          legacyLabel: "legacy TLS ≤ 1.2",
          ofReachableHp: (r: string, s: string, u: string) =>
            `out of ${r} reachable homepages (${s} sampled; ${u} unreachable)`,
          ofReachableOp: (r: string, o: string) =>
            `across ${r} reachable organization-hosted endpoints linked to ${o} sampled organizations`,
          weightedCi: "weighted estimate",
          clusterCi: "cluster-robust weighted estimate",
          orgExposure: (p: string) =>
            `- **Organization-level operational exposure:** ${p} of organizations with reachable operational services had at least one service without hybrid ML-KEM.`,
          frameSources: "Sampling frame sources",
          frameVsSample: (s: string, f: string, d: string) =>
            sm.methodologyVersion === "v4"
              ? `- **Frame size (N) vs. sampled organizations (n):** ${s} drawn via disproportionate stratified probability sampling from ${f} HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (${d} domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.`
              : `- **Frame size (N) vs. sampled organizations (n):** ${s} sampled out of ${f} HQ-verified organizations with at least 11 employees (${d} domains resolved). Micro-businesses (0–10 employees) and ambiguous multi-branch chains are excluded from the sampling frame.`,
          anonymityLine: (maxF: number, minC: number, sup: number) =>
            `- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤${maxF}% of verified organizations and ≤500 per county (at least ${100 - maxF}% are always excluded). Subgroups with < ${minC} reachable endpoints are withheld (${sup} ${sup === 1 ? "withheld subgroup/service row" : "withheld subgroup/service rows"} in this release). Individual company names and domains are never published.`,
          passiveLine: (ossl: string, groups: string) =>
            `- **Passive TLS measurement:** ${ossl} probing \`${groups}\` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).`,
          cohortLabel: "Cohort fingerprint",
        };

  const lines: string[] = [];
  lines.push(`# ${finding.headline} (${release.releaseDate})`);
  lines.push("");
  lines.push(t.headerNote);
  lines.push("");
  lines.push(t.metaTitle);
  lines.push(`- **Region:** ${name} (\`${sm.geoCode}\`, \`${region.slug}\`)`);
  lines.push(`- **Release ID:** \`${release.releaseId}\``);
  lines.push(`- **${t.metaDate}:** ${dateText} (\`${region.scannedAtUtc}\`)`);
  lines.push(
    `- **${t.metaMethod}:** ${sm.methodologyVersion ?? "v2"} (${sm.samplingMethod})`,
  );
  lines.push(`- **${t.metaUrl}:** ${pageUrl}`);
  lines.push(`- **${t.metaMd}:** ${mdUrl}`);
  lines.push(`- **${t.metaCsv}:** ${csvUrl}`);
  lines.push(`- **${t.metaMethodUrl}:** ${methodUrl}`);
  if (chartPngUrl) lines.push(`- **${t.metaPng}:** ${chartPngUrl}`);
  if (chartSvgUrl) lines.push(`- **${t.metaSvg}:** ${chartSvgUrl}`);
  if (region.regulatoryAnchor[locale] ?? region.regulatoryAnchor.en) {
    lines.push(
      `- **${t.metaReg}:** ${region.regulatoryAnchor[locale] ?? region.regulatoryAnchor.en}`,
    );
  }
  lines.push("");

  // Headline results
  lines.push(t.summaryTitle);
  lines.push("");
  lines.push(finding.pressText);
  if (t.scopeLead) {
    lines.push("");
    lines.push(t.scopeLead);
  }
  lines.push("");
  lines.push(
    `- **${t.hpLongLabel}** (${hpWeighted ? t.weightedTag : t.observedTag}): **${pct(hp.hybrid_pqc_pct, locale)}** ${t.withPhrase} / **${pct(hp.not_pqc_ready_pct, locale)}** ${t.withoutPhrase}. ${t.observedPrefix}: ${intFmt(hp.hybrid_pqc, locale)} ${t.withPhrase}, ${intFmt(hp.classical_tls13, locale)} ${t.classicalLabel} (${pct(hp.classical_tls13_pct, locale)}), ${intFmt(hp.legacy_tls, locale)} ${t.legacyLabel} (${pct(hp.legacy_tls_pct, locale)}) ${t.ofReachableHp(intFmt(hp.reachable, locale), intFmt(hp.sampled, locale), intFmt(hp.unreachable, locale))}.`,
  );
  if (op) {
    lines.push(
      `- **${t.opLongLabel}** (${opWeighted ? t.weightedTag : t.observedTag}): **${pct(op.hybrid_pqc_pct, locale)}** ${t.withPhrase} / **${pct(op.not_pqc_ready_pct, locale)}** ${t.withoutPhrase}. ${t.observedPrefix}: ${intFmt(op.hybrid_pqc, locale)} ${t.withPhrase}, ${intFmt(op.classical_tls13, locale)} ${t.classicalLabel} (${pct(op.classical_tls13_pct, locale)}), ${intFmt(op.legacy_tls, locale)} ${t.legacyLabel} (${pct(op.legacy_tls_pct, locale)}) ${t.ofReachableOp(intFmt(op.reachable, locale), intFmt(op.orgs_with_operational, locale))}.`,
    );
    const gap =
      Math.round((op.not_pqc_ready_pct - hp.not_pqc_ready_pct) * 10) / 10;
    if (isSv) {
      lines.push(
        `- **Skillnad (digitala tjänster minus hemsidor):** ${gap >= 0 ? "+" : ""}${pct(gap, locale).replace(" %", "")} procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.`,
      );
    } else if (isDe) {
      lines.push(
        `- **Abstand (Onlinedienste minus Startseiten):** ${gap >= 0 ? "+" : ""}${pct(gap, locale).replace(" %", "")} Prozentpunkte höherer Anteil ohne hybrides ML-KEM bei domain-gebundenen Onlinediensten im Vergleich zu Startseiten.`,
      );
    } else {
      lines.push(
        `- **Dual-layer gap (online services minus homepages):** ${gap >= 0 ? "+" : ""}${gap.toFixed(1)} percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.`,
      );
    }
  }
  lines.push("");
  lines.push(t.cols);
  lines.push("| :--- | ---: | ---: | ---: | ---: | ---: |");
  lines.push(bucketRow(t.hpLongLabel, hp, locale, hpWeighted));
  if (op) {
    lines.push(bucketRow(t.opLongLabel, op, locale, opWeighted));
  }
  lines.push("");

  // Confidence intervals
  lines.push(t.ciTitle);
  if (sm.stratifiedHomepageEstimate) {
    const e = sm.stratifiedHomepageEstimate;
    lines.push(
      `- **${t.hpLabel} (${t.weightedCi}):** ${pct(e.weighted_not_ready_pct, locale)} ${t.withoutPhrase} (95% CI: ${pct(e.ci95_lower_pct, locale)} – ${pct(e.ci95_upper_pct, locale)}, ±${e.moe95_pct.toFixed(1)} pp) / ${pct(e.weighted_hybrid_pqc_pct, locale)} ${t.withPhrase}.`,
    );
  }
  if (sm.operationalClusterEstimate) {
    const e = sm.operationalClusterEstimate;
    lines.push(
      `- **${t.opLabel} (${t.clusterCi}):** ${pct(e.weighted_not_ready_pct, locale)} ${t.withoutPhrase} (95% CI: ${pct(e.ci95_lower_pct, locale)} – ${pct(e.ci95_upper_pct, locale)}, ±${e.moe95_pct.toFixed(1)} pp) / ${pct(e.weighted_hybrid_pqc_pct, locale)} ${t.withPhrase}.`,
    );
  }
  if (sm.orgLevelOperationalNotReadyPct !== null) {
    lines.push(t.orgExposure(pct(sm.orgLevelOperationalNotReadyPct, locale)));
  }
  if (isSv) {
    lines.push(
      sm.methodologyVersion === "v4"
        ? "- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län."
        : "- **Om viktning i enskilda län vs. flerlänssammanslagningar:** Inom ett enskilt län är urvalet proportionellt mellan storleksgrupper (självviktande), vilket gör att den viktade punktskattningen sammanfaller med urvalssiffran medan estimatorn ger korrekta klusterrobusta konfidensintervall. I sammanslagningar över flera län (t.ex. NUTS 2/1 och hela Sverige) justerar viktningen även själva punktskattningen för länens olika urvalsgrader.",
    );
  } else if (isDe) {
    lines.push(
      sm.methodologyVersion === "v4"
        ? "- **Zur Gewichtung (disproportional geschichtete Stichprobe):** Etablierte Organisationen (≥11 Beschäftigte und öffentlicher Sektor) werden pro Region überrepräsentiert und anschließend über exakte Horvitz-Thompson- und Cluster-Ratio-Gewichte (N_h / n_h) zurückgewichtet, sodass gewichtete Schätzwerte auch innerhalb einer einzelnen Region von den ungewichteten Rohzahlen abweichen können."
        : "- **Gewichtung auf Einzelregions- vs. Mehrregionsebene:** Innerhalb einer einzelnen Region ist die Stichprobe proportional geschichtet (selbstgewichtend), sodass der Punktschätzer mit der Stichprobenquote übereinstimmt, während der Schätzer clusterrobuste Konfidenzintervalle liefert. Bei Zusammenfassungen mehrerer Regionen passt die Gewichtung auch den Punktschätzer an unterschiedliche Stichprobenanteile an.",
    );
  } else {
    lines.push(
      sm.methodologyVersion === "v4"
        ? "- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county."
        : "- **Weighting in single counties vs. multi-county rollups:** Within a single county, sampling is proportional across size strata (self-weighting), so the weighted point estimate matches the raw sample rate while the estimator supplies finite-population-corrected, cluster-robust confidence intervals. Across multi-county rollups (NUTS 2/1 and national totals), weighting adjusts the point estimate itself for unequal county sampling fractions.",
    );
  }
  lines.push("");

  // Service types
  if (op) {
    lines.push(t.serviceTitle);
    lines.push("");
    lines.push(t.subgroupWarning);
    if (region.operationalCategories.length > 0) {
      lines.push("");
      lines.push(t.cols);
      lines.push("| :--- | ---: | ---: | ---: | ---: | ---: |");
      for (const cat of region.operationalCategories) {
        const lbl = OP_CATEGORY_LABELS[locale]?.[cat.category] ?? cat.category;
        lines.push(bucketRow(lbl, cat, locale, false));
      }
      if ((sm.suppressedBreakdowns?.operationalCategories ?? 0) > 0) {
        lines.push("");
        lines.push(`*${t.suppressedNote}*`);
      }
    } else {
      lines.push("");
      lines.push(t.noServiceRows);
    }
    lines.push("");
  }

  // Organization tiers
  if (region.tiers.length > 0) {
    lines.push(t.tierTitle);
    lines.push("");
    lines.push(t.subgroupWarning);
    lines.push("");
    lines.push(t.cols);
    lines.push("| :--- | ---: | ---: | ---: | ---: | ---: |");
    for (const tier of region.tiers) {
      const base = TIER_LABELS[locale]?.[tier.tier] ?? tier.tier;
      lines.push(bucketRow(`${base} (${t.hpLabel})`, tier, locale, false));
      if (op) {
        if (tier.operational && tier.operational.reachable > 0) {
          lines.push(
            bucketRow(
              `${base} (${t.opLabel})`,
              tier.operational,
              locale,
              false,
            ),
          );
        } else if (tier.operational === null) {
          lines.push(t.suppressedRow(`${base} (${t.opLabel})`));
        }
      }
    }
    if ((sm.suppressedBreakdowns?.tiers ?? 0) > 0 || suppressedTierOps > 0) {
      lines.push("");
      lines.push(`*${t.suppressedNote}*`);
    }
    lines.push("");
  }

  // Sectors
  if (region.sectors.length > 0) {
    lines.push(t.sectorTitle);
    lines.push("");
    lines.push(t.subgroupWarning);
    lines.push("");
    lines.push(t.cols);
    lines.push("| :--- | ---: | ---: | ---: | ---: | ---: |");
    for (const sector of region.sectors) {
      const base = sectorDisplay(sector.sector, locale);
      lines.push(bucketRow(`${base} (${t.hpLabel})`, sector, locale, false));
      if (op) {
        if (sector.operational && sector.operational.reachable > 0) {
          lines.push(
            bucketRow(
              `${base} (${t.opLabel})`,
              sector.operational,
              locale,
              false,
            ),
          );
        } else if (sector.operational === null) {
          lines.push(t.suppressedRow(`${base} (${t.opLabel})`));
        }
      }
    }
    if (
      (sm.suppressedBreakdowns?.sectors ?? 0) > 0 ||
      suppressedSectorOps > 0
    ) {
      lines.push("");
      lines.push(`*${t.suppressedNote}*`);
    }
    lines.push("");
  }

  // Methodology & Anonymity
  lines.push(t.methodTitle);
  lines.push(`- **${t.frameSources}:** ${sm.frameSources.join(" + ")}`);
  lines.push(
    t.frameVsSample(
      intFmt(sm.sampledN, locale),
      intFmt(sm.frameSizeN, locale),
      intFmt(sm.domainsResolved, locale),
    ),
  );
  lines.push(t.anonymityLine(maxFrac, minCell, suppressedTotal));
  lines.push(
    t.passiveLine(
      (region.opensslVersion.split("(")[0] ?? region.opensslVersion).trim(),
      region.probeGroups,
    ),
  );
  lines.push(`- **${t.cohortLabel}:** \`${sm.cohortFingerprint}\``);
  if (sm.operationalDiscovery) {
    const od = sm.operationalDiscovery;
    const orphanN = od.excludedOrphanWebmail ?? 0;
    if (isSv) {
      const orphanTxt =
        orphanN > 0
          ? ` **MX-verifierat webbmejlfilter:** ${intFmt(orphanN, locale)} vilande/kvarlämnade \`webmail.*\`/\`mail.*\`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.`
          : "";
      lines.push(
        `- **Upptäcktsmetod för digitala tjänster:** ${intFmt(od.probedPrefixCount, locale)} svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (${intFmt(od.dnsPrefix, locale)} nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (${intFmt(od.htmlLink, locale)} nåbara slutpunkter).${orphanTxt}`,
      );
    } else if (isDe) {
      const orphanTxt =
        orphanN > 0
          ? ` **MX-geprüfter Webmail-Filter:** ${intFmt(orphanN, locale)} veraltete \`webmail.*\`/\`mail.*\`-Subdomains bei Organisationen mit aktivem Microsoft-365- oder Google-Workspace-MX wurden ausgeschlossen.`
          : "";
      lines.push(
        `- **Erkennung von Onlinediensten:** ${intFmt(od.probedPrefixCount, locale)} schwedische und englische Standardnamen über Wildcard-geschütztes DNS (${intFmt(od.dnsPrefix, locale)} Endpunkte) kombiniert mit öffentlichen Links von den eigenen Startseiten (${intFmt(od.htmlLink, locale)} Endpunkte).${orphanTxt}`,
      );
    } else {
      const orphanTxt =
        orphanN > 0
          ? ` **MX-verified webmail filter:** ${intFmt(orphanN, locale)} stale/orphan \`webmail.*\`/\`mail.*\` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.`
          : "";
      lines.push(
        `- **Operational subdomain discovery:** ${intFmt(od.probedPrefixCount, locale)} bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (${intFmt(od.dnsPrefix, locale)} reachable endpoints) combined with same-domain links from public homepages (${intFmt(od.htmlLink, locale)} reachable endpoints).${orphanTxt}`,
      );
    }
  }
  if (
    sm.emailInfrastructure &&
    Object.keys(sm.emailInfrastructure.percentages).length > 0
  ) {
    const entries = Object.entries(sm.emailInfrastructure.percentages)
      .sort((a, b) => b[1] - a[1])
      .map(
        ([k, v]) =>
          `${k}: ${pct(v, locale)} (${intFmt(sm.emailInfrastructure!.counts[k] ?? 0, locale)})`,
      )
      .join(" · ");
    if (isSv) {
      lines.push(
        `- **E-postinfrastruktur (publik DNS MX, n = ${intFmt(sm.emailInfrastructure.sampledOrgs, locale)}):** ${entries}.`,
      );
    } else if (isDe) {
      lines.push(
        `- **E-Mail-Infrastruktur (öffentliches DNS MX, n = ${intFmt(sm.emailInfrastructure.sampledOrgs, locale)}):** ${entries}.`,
      );
    } else {
      lines.push(
        `- **Email infrastructure (public DNS MX across all sampled orgs, n = ${intFmt(sm.emailInfrastructure.sampledOrgs, locale)}):** ${entries}.`,
      );
    }
  }
  lines.push("");

  // Technical caveats & methodological limitations
  lines.push(t.caveatsTitle);
  if (isSv) {
    lines.push(
      `- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (\`vpn.*\`, \`mail.*\`, \`portal.*\`, \`login.*\`, \`api.*\` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (${op ? `${intFmt(op.orgs_with_operational, locale)} av ${intFmt(hp.reachable, locale)} med nåbar hemsida` : "en delmängd"}) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.`,
    );
    if (topCategory && topCategoryShare !== null) {
      const topLbl =
        OP_CATEGORY_LABELS.sv?.[topCategory.category] ?? topCategory.category;
      const exMailNote =
        webmailCat && nonMailSummary
          ? ` Jämförelse: *Webbmejl & Exchange* har ${pct(webmailCat.hybrid_pqc_pct, locale)} med hybrid ML-KEM (${pct(webmailCat.legacy_tls_pct, locale)} äldre TLS ≤ 1.2), medan övriga ${intFmt(nonMailSummary.n, locale)} tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har ${pct(nonMailSummary.hybridPct, locale)} med hybrid ML-KEM (${pct(nonMailSummary.legacyPct, locale)} äldre TLS ≤ 1.2).`
          : "";
      lines.push(
        `- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *${topLbl}* den största enskilda andelen (${pct(topCategoryShare, locale)}, ${intFmt(topCategory.reachable, locale)} av ${intFmt(op!.reachable, locale)}).${exMailNote} Se respektive tjänstetyp separat i tabellen ovan.`,
      );
    }
    lines.push(
      sm.methodologyVersion === "v4"
        ? "- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning."
        : "- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.",
    );
    lines.push(
      "- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.",
    );
    lines.push(
      "- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.",
    );
    lines.push(
      "- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.",
    );
  } else if (isDe) {
    lines.push(
      `- **Erkennung von Onlinediensten (Auswahlrichtung auf eigene Subdomains):** Onlinedienste werden passiv über gängige Subdomains unter der eigenen Domain der Organisation ermittelt (\`vpn.*\`, \`mail.*\`, \`portal.*\`, \`login.*\`, \`api.*\`). Organisationen, die ausschließlich SaaS-Dienste auf Drittanbieter-Domains nutzen (z. B. Microsoft 365 oder Google Workspace), erscheinen nicht in dieser Schicht (${op ? `${intFmt(op.orgs_with_operational, locale)} von ${intFmt(hp.reachable, locale)} mit erreichbarer Startseite` : "eine Teilmenge"}).`,
    );
    if (topCategory && topCategoryShare !== null) {
      const topLbl =
        OP_CATEGORY_LABELS.de?.[topCategory.category] ?? topCategory.category;
      const exMailNote =
        webmailCat && nonMailSummary
          ? ` Vergleich: *Webmail & Exchange* erreicht ${pct(webmailCat.hybrid_pqc_pct, locale)} mit hybridem ML-KEM (${pct(webmailCat.legacy_tls_pct, locale)} älteres TLS ≤ 1.2), während die übrigen ${intFmt(nonMailSummary.n, locale)} Dienste **ohne Webmail** bei ${pct(nonMailSummary.hybridPct, locale)} mit hybridem ML-KEM (${pct(nonMailSummary.legacyPct, locale)} älteres TLS ≤ 1.2) liegen.`
          : "";
      lines.push(
        `- **Zusammensetzung der Gesamtzahl:** Die Gesamtzahl der Onlinedienste fasst alle entdeckten Endpunkte zusammen; *${topLbl}* stellt hier den größten Einzelanteil (${pct(topCategoryShare, locale)}, ${intFmt(topCategory.reachable, locale)} von ${intFmt(op!.reachable, locale)}).${exMailNote}`,
      );
    }
    lines.push(
      sm.methodologyVersion === "v4"
        ? "- **Datenquellen und Branchenkategorien:** Die Grundgesamtheit kombiniert aktuelle **Overture Maps Places (2026-11-18.0)** (eindeutig regional zugeordnete B2B-, Gesundheits-, Bildungs- und öffentliche Organisationen) mit BigPicture (Q4 2023) für Größenklassen etablierter Unternehmen. *Technik, Industrie & übrige Branchen* ist eine breite Sammelgruppe außerhalb von öffentlichem Sektor, Gesundheit, Finanzen und Hochschulen."
        : "- **Datenstand und Branchenkategorien:** BigPicture (Q4 2023) liefert die Domain-/Branchenzuordnung und wird gegen aktuelle **Overture Maps Places (2026-11-18.0)** gegengeprüft; nach 2023 gegründete Unternehmen sind unterrepräsentiert. *Technik, Industrie & übrige Branchen* ist eine breite Sammelgruppe außerhalb von öffentlichem Sektor, Gesundheit, Finanzen und Hochschulen.",
    );
    lines.push(
      "- **„Ohne hybrides ML-KEM“ bedeutet nicht unverschlüsselt:** Verbindungen mit *klassischem TLS 1.3* sind gegen heutige klassische Computer weiterhin geschützt, bieten aber keinen Post-Quanten-Schutz gegen *Harvest Now, Decrypt Later*. Verbindungen mit *älterem TLS ≤ 1.2* können hybrides ML-KEM ohne Upgrade gar nicht aushandeln.",
    );
    lines.push(
      "- **Was die VPN-Zahlen messen:** Gemessen wurden HTTPS/SSL-VPN-Gateways auf TCP/443, bei denen TLS den Tunnel oder die Anmelde-/Schlüsselaustausch-Schicht bildet. UDP-basiertes IPSec/IKEv2 oder WireGuard sind nicht Gegenstand dieser TLS-Messung.",
    );
  } else {
    lines.push(
      `- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (\`vpn.*\`, \`mail.*\`, \`portal.*\`, \`login.*\`, \`api.*\`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (${op ? `${intFmt(op.orgs_with_operational, locale)} of ${intFmt(hp.reachable, locale)} with reachable homepages` : "a subset"}) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.`,
    );
    if (topCategory && topCategoryShare !== null) {
      const topLbl =
        OP_CATEGORY_LABELS.en?.[topCategory.category] ?? topCategory.category;
      const exMailNote =
        webmailCat && nonMailSummary
          ? ` Comparison: *Webmail & Exchange* is at ${pct(webmailCat.hybrid_pqc_pct, locale)} with hybrid ML-KEM (${pct(webmailCat.legacy_tls_pct, locale)} legacy TLS ≤ 1.2), whereas the remaining ${intFmt(nonMailSummary.n, locale)} endpoints **excluding webmail** (auth, portals, APIs, VPN) are at ${pct(nonMailSummary.hybridPct, locale)} with hybrid ML-KEM (${pct(nonMailSummary.legacyPct, locale)} legacy TLS ≤ 1.2).`
          : "";
      lines.push(
        `- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *${topLbl}* accounts for the largest share (${pct(topCategoryShare, locale)}, ${intFmt(topCategory.reachable, locale)} of ${intFmt(op!.reachable, locale)}).${exMailNote} Inspect individual service-type rows separately.`,
      );
    }
    lines.push(
      sm.methodologyVersion === "v4"
        ? "- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education."
        : "- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.",
    );
    lines.push(
      "- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.",
    );
    lines.push(
      "- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.",
    );
    lines.push(
      "- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.",
    );
  }
  lines.push("");

  // Citation & About
  lines.push(t.citeTitle);
  lines.push("");
  lines.push(t.attribution);
  lines.push("");
  lines.push(`[${finding.sourceCredit}](${pageUrl})`);
  lines.push("");
  lines.push(`> **${TALVA_ABOUT_HEADING[locale]}**`);
  lines.push(">");
  lines.push(`> ${TALVA_ABOUT[locale]}`);
  lines.push("");

  return `${lines.join("\n")}`;
}
