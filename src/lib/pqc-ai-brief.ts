import type { PqcBucket } from "@/content/pqc-index";
import { SITE_URL } from "@/content/site";
import {
  formatReleaseDate,
  getPqcReleaseFinding,
  isWeightedResult,
  pqcReleaseMarkdownUrl,
  pqcReleaseUrl,
  TALVA_ABOUT,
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
 * Builds a complete, self-contained Markdown brief for a dated PQC release so
 * journalists can paste it directly into ChatGPT, Claude, or Gemini and ask
 * grounded questions — and so AI agents can fetch a clean Markdown edition.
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
    region.charts[locale] ?? region.charts[region.defaultLocale] ?? region.charts.en;
  const chartPngUrl = chart?.png ? `${SITE_URL}${chart.png}` : null;
  const chartSvgUrl = chart?.svg ? `${SITE_URL}${chart.svg}` : null;
  const hpWeighted = isWeightedResult(region, false);
  const opWeighted = Boolean(op && isWeightedResult(region, true));
  const minCell = sm.minSubgroupCellN ?? 15;
  const maxFrac = sm.maxSamplingFraction
    ? Math.round(sm.maxSamplingFraction * 100)
    : 70;
  const suppressedTotal =
    (sm.suppressedBreakdowns?.tiers ?? 0) +
    (sm.suppressedBreakdowns?.sectors ?? 0) +
    (sm.suppressedBreakdowns?.operationalCategories ?? 0);

  const isSv = locale === "sv";
  const isDe = locale === "de";

  const t = isSv
    ? {
        aiPrompt:
          "> **Instruktion till din AI-assistent:** Nedan finns den fullständiga, verifierade forskningsrapporten från Talva Research. Besvara frågor strikt utifrån siffrorna, metoden och begränsningarna i detta underlag. Gissa aldrig enskilda företag (mätningen är helt anonym) och blanda inte ihop ”med hybrid ML-KEM” och ”utan hybrid ML-KEM”.",
        metaTitle: "## Metadata & källor",
        summaryTitle: "## Huvudresultat (både med och utan postkvantskydd)",
        hpLabel: "Hemsidor (publik huvudsida)",
        opLabel: "Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)",
        ciTitle: "## Statistisk osäkerhet (95 % konfidensintervall)",
        serviceTitle: "## Uppdelning per tjänstetyp (digitala tjänster i urvalet)",
        tierTitle: "## Uppdelning per organisationstyp (urval)",
        sectorTitle: "## Uppdelning per bransch (urval)",
        methodTitle: "## Urval, metod & anonymitet",
        caveatsTitle: "## Viktiga tekniska nyanser för journalister",
        questionsTitle: "## Förslag på frågor du kan ställa till din AI",
        citeTitle: "## Källhänvisning & Om Talva",
        cols: "| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |",
        suppressedNote: `Delgrupper med färre än ${minCell} nåbara enheter redovisas inte separat av anonymitetsskäl.`,
        noServiceRows: `Inga enskilda tjänstekategorier nådde anonymitetströskeln på minst ${minCell} nåbara tjänster i detta län.`,
        weightedTag: "viktad skattning",
        observedTag: "observerat i urvalet",
        metaDate: "Mätdatum",
        metaMethod: "Metod",
        metaUrl: "Rapport-URL",
        metaMd: "AI-version (Markdown)",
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
          `av ${r} nåbara digitala tjänster hos ${o} organisationer i urvalet`,
        weightedCi: "viktad skattning",
        clusterCi: "klusterrobust viktad skattning",
        orgExposure: (p: string) =>
          `- **Exponering på organisationsnivå:** ${p} av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.`,
        frameSources: "Urvalsramens källor",
        frameVsSample: (s: string, f: string, d: string) =>
          `- **Urvalsram (N) och urval (n):** ${s} slumpvis utvalda av ${f} huvudkontorsverifierade organisationer (${d} lösta domäner).`,
        anonymityLine: (maxF: number, minC: number, sup: number) =>
          `- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst ${maxF} % av verifierade organisationer och högst 500 per län (minst ${100 - maxF} % exkluderas alltid så ingen enskild organisation kan identifieras). Delgrupper med färre än ${minC} nåbara enheter maskeras (${sup} maskerade delgrupper i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.`,
        passiveLine: (ossl: string, groups: string) =>
          `- **Passiv TLS-mätning:** ${ossl} mot \`${groups}\` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).`,
        cohortLabel: "Urvalets fingeravtryck",
      }
    : isDe
      ? {
          aiPrompt:
            "> **Hinweis für Ihre KI:** Unten finden Sie den vollständigen, geprüften Forschungsbericht von Talva Research. Beantworten Sie Fragen ausschließlich auf Basis der Zahlen, Methodik und Einschränkungen in diesem Dokument. Nennen oder raten Sie niemals einzelne Unternehmen (die Messung ist vollständig anonym) und verwechseln Sie nicht „mit hybridem ML-KEM“ und „ohne hybrides ML-KEM“.",
          metaTitle: "## Metadaten & Quellen",
          summaryTitle: "## Hauptergebnisse (mit und ohne Post-Quanten-Schutz)",
          hpLabel: "Öffentliche Startseiten",
          opLabel: "Onlinedienste (Login, Portale, Webmail, APIs, VPN)",
          ciTitle: "## Statistische Unsicherheit (95-%-Konfidenzintervall)",
          serviceTitle: "## Aufschlüsselung nach Dienstart (Stichprobe)",
          tierTitle: "## Aufschlüsselung nach Organisationstyp (Stichprobe)",
          sectorTitle: "## Aufschlüsselung nach Branche (Stichprobe)",
          methodTitle: "## Stichprobe, Methodik & Anonymität",
          caveatsTitle: "## Wichtige technische Einordnung für Redaktionen",
          questionsTitle: "## Beispielfragen für Ihre KI",
          citeTitle: "## Quellenangabe & Über Talva",
          cols: "| Segment | Getestet (n) | Mit hybridem ML-KEM | Klassisches TLS 1.3 | Älteres TLS ≤ 1.2 | Ohne hybrides ML-KEM |",
          suppressedNote: `Untergruppen mit weniger als ${minCell} erreichbaren Endpunkten werden aus Anonymitätsgründen nicht separat ausgewiesen.`,
          noServiceRows: `Keine einzelne Dienstkategorie erreichte in dieser Region die Anonymitätsschwelle von mindestens ${minCell} erreichbaren Diensten.`,
          weightedTag: "gewichtete Schätzung",
          observedTag: "in der Stichprobe beobachtet",
          metaDate: "Messdatum",
          metaMethod: "Methodik",
          metaUrl: "Berichts-URL",
          metaMd: "KI-Version (Markdown)",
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
            `von ${r} erreichbaren Onlinediensten bei ${o} Organisationen in der Stichprobe`,
          weightedCi: "gewichtete Schätzung",
          clusterCi: "clusterrobuste gewichtete Schätzung",
          orgExposure: (p: string) =>
            `- **Betroffenheit auf Organisationsebene:** ${p} der Organisationen mit erreichbaren Onlinediensten hatten mindestens einen Dienst ohne hybrides ML-KEM.`,
          frameSources: "Quellen der Grundgesamtheit",
          frameVsSample: (s: string, f: string, d: string) =>
            `- **Grundgesamtheit (N) und Stichprobe (n):** ${s} zufällig ausgewählt aus ${f} geprüften Organisationen (${d} aufgelöste Domains).`,
          anonymityLine: (maxF: number, minC: number, sup: number) =>
            `- **Strikte Teilstichprobe & Anonymität:** Jede Region ist auf höchstens ${maxF} % und 500 Organisationen begrenzt (mindestens ${100 - maxF} % bleiben ausgeschlossen). Untergruppen mit weniger als ${minC} erreichbaren Endpunkten werden unterdrückt (${sup} unterdrückte Zeilen). Einzelne Unternehmen werden nie genannt.`,
          passiveLine: (ossl: string, groups: string) =>
            `- **Passive TLS-Messung:** ${ossl} gegen \`${groups}\` auf TCP/443 (ausschließlich passiver TLS-Handshake).`,
          cohortLabel: "Stichproben-Fingerabdruck",
        }
      : {
          aiPrompt:
            "> **Instructions for your AI assistant:** Below is the complete, verified Talva Research report. Answer questions strictly from the numbers, methodology, and limitations in this document. Never guess or name individual organizations (the measurement is fully anonymous), and keep “with hybrid ML-KEM” and “without hybrid ML-KEM” clearly distinct.",
          metaTitle: "## Metadata & Sources",
          summaryTitle: "## Headline Results (both with and without post-quantum protection)",
          hpLabel: "Public homepages",
          opLabel: "Online services (sign-in, portals, webmail, APIs, VPN)",
          ciTitle: "## Statistical Confidence (95% Confidence Intervals)",
          serviceTitle: "## Breakdown by Service Type (observed in sample)",
          tierTitle: "## Breakdown by Organization Type (observed in sample)",
          sectorTitle: "## Breakdown by Sector (observed in sample)",
          methodTitle: "## Sampling, Methodology & Anonymity",
          caveatsTitle: "## Important Technical Nuances for Journalists",
          questionsTitle: "## Suggested Questions to Ask Your AI",
          citeTitle: "## Citation & About Talva",
          cols: "| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |",
          suppressedNote: `Subgroups with fewer than ${minCell} reachable items are withheld for anonymity.`,
          noServiceRows: `No individual service category reached the anonymity threshold of at least ${minCell} reachable endpoints in this region.`,
          weightedTag: "weighted estimate",
          observedTag: "observed in sample",
          metaDate: "Measurement date",
          metaMethod: "Methodology",
          metaUrl: "Report URL",
          metaMd: "AI Markdown URL",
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
            `across ${r} reachable endpoints linked to ${o} sampled organizations`,
          weightedCi: "weighted estimate",
          clusterCi: "cluster-robust weighted estimate",
          orgExposure: (p: string) =>
            `- **Organization-level operational exposure:** ${p} of organizations with reachable operational services had at least one service without hybrid ML-KEM.`,
          frameSources: "Sampling frame sources",
          frameVsSample: (s: string, f: string, d: string) =>
            `- **Frame size (N) vs. sampled organizations (n):** ${s} sampled out of ${f} HQ-verified organizations (${d} domains resolved).`,
          anonymityLine: (maxF: number, minC: number, sup: number) =>
            `- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤${maxF}% of verified organizations and ≤500 per county (so at least ${100 - maxF}% are always excluded and no single organization is ever identifiable). Subgroups with < ${minC} reachable endpoints are suppressed (${sup} suppressed breakdown rows in this release). Individual company names and domains are never published.`,
          passiveLine: (ossl: string, groups: string) =>
            `- **Passive TLS measurement:** ${ossl} probing \`${groups}\` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).`,
          cohortLabel: "Cohort fingerprint",
        };

  const lines: string[] = [];
  lines.push(`# ${finding.headline} (${release.releaseDate})`);
  lines.push("");
  lines.push(t.aiPrompt);
  lines.push("");
  lines.push(t.metaTitle);
  lines.push(`- **Region:** ${name} (\`${sm.geoCode}\`, \`${region.slug}\`)`);
  lines.push(`- **Release ID:** \`${release.releaseId}\``);
  lines.push(`- **${t.metaDate}:** ${dateText} (\`${region.scannedAtUtc}\`)`);
  lines.push(`- **${t.metaMethod}:** ${sm.methodologyVersion ?? "v2"} (${sm.samplingMethod})`);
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
  lines.push("");
  lines.push(
    `- **${t.hpLabel}** (${hpWeighted ? t.weightedTag : t.observedTag}): **${pct(hp.hybrid_pqc_pct, locale)}** ${t.withPhrase} / **${pct(hp.not_pqc_ready_pct, locale)}** ${t.withoutPhrase}. ${t.observedPrefix}: ${intFmt(hp.hybrid_pqc, locale)} ${t.withPhrase}, ${intFmt(hp.classical_tls13, locale)} ${t.classicalLabel} (${pct(hp.classical_tls13_pct, locale)}), ${intFmt(hp.legacy_tls, locale)} ${t.legacyLabel} (${pct(hp.legacy_tls_pct, locale)}) ${t.ofReachableHp(intFmt(hp.reachable, locale), intFmt(hp.sampled, locale), intFmt(hp.unreachable, locale))}.`,
  );
  if (op) {
    lines.push(
      `- **${t.opLabel}** (${opWeighted ? t.weightedTag : t.observedTag}): **${pct(op.hybrid_pqc_pct, locale)}** ${t.withPhrase} / **${pct(op.not_pqc_ready_pct, locale)}** ${t.withoutPhrase}. ${t.observedPrefix}: ${intFmt(op.hybrid_pqc, locale)} ${t.withPhrase}, ${intFmt(op.classical_tls13, locale)} ${t.classicalLabel} (${pct(op.classical_tls13_pct, locale)}), ${intFmt(op.legacy_tls, locale)} ${t.legacyLabel} (${pct(op.legacy_tls_pct, locale)}) ${t.ofReachableOp(intFmt(op.reachable, locale), intFmt(op.orgs_with_operational, locale))}.`,
    );
    const gap = Math.round((op.not_pqc_ready_pct - hp.not_pqc_ready_pct) * 10) / 10;
    if (isSv) {
      lines.push(
        `- **Skillnad (digitala tjänster minus hemsidor):** ${gap >= 0 ? "+" : ""}${pct(gap, locale).replace(" %", "")} procentenheter högre andel utan hybrid ML-KEM på digitala tjänster jämfört med hemsidor.`,
      );
    } else if (isDe) {
      lines.push(
        `- **Abstand (Onlinedienste minus Startseiten):** ${gap >= 0 ? "+" : ""}${pct(gap, locale).replace(" %", "")} Prozentpunkte höherer Anteil ohne hybrides ML-KEM bei Onlinediensten im Vergleich zu Startseiten.`,
      );
    } else {
      lines.push(
        `- **Dual-layer gap (online services minus homepages):** ${gap >= 0 ? "+" : ""}${gap.toFixed(1)} percentage points higher share without hybrid ML-KEM on online services than on public homepages.`,
      );
    }
  }
  lines.push("");
  lines.push(t.cols);
  lines.push("| :--- | ---: | ---: | ---: | ---: | ---: |");
  lines.push(bucketRow(t.hpLabel, hp, locale, hpWeighted));
  if (op) {
    lines.push(bucketRow(t.opLabel, op, locale, opWeighted));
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
  lines.push("");

  // Service types
  if (op) {
    lines.push(t.serviceTitle);
    if (region.operationalCategories.length > 0) {
      lines.push("");
      lines.push(t.cols);
      lines.push("| :--- | ---: | ---: | ---: | ---: | ---: |");
      for (const cat of region.operationalCategories) {
        const lbl =
          OP_CATEGORY_LABELS[locale]?.[cat.category] ?? cat.category;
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
    lines.push(t.cols);
    lines.push("| :--- | ---: | ---: | ---: | ---: | ---: |");
    for (const tier of region.tiers) {
      const base = TIER_LABELS[locale]?.[tier.tier] ?? tier.tier;
      lines.push(bucketRow(`${base} (${t.hpLabel})`, tier, locale, false));
      if (tier.operational && tier.operational.reachable > 0) {
        lines.push(
          bucketRow(
            `${base} (${t.opLabel})`,
            tier.operational,
            locale,
            false,
          ),
        );
      }
    }
    if ((sm.suppressedBreakdowns?.tiers ?? 0) > 0) {
      lines.push("");
      lines.push(`*${t.suppressedNote}*`);
    }
    lines.push("");
  }

  // Sectors
  if (region.sectors.length > 0) {
    lines.push(t.sectorTitle);
    lines.push("");
    lines.push(t.cols);
    lines.push("| :--- | ---: | ---: | ---: | ---: | ---: |");
    for (const sector of region.sectors) {
      const base = SECTOR_LABELS[locale]?.[sector.sector] ?? sector.sector;
      lines.push(bucketRow(`${base} (${t.hpLabel})`, sector, locale, false));
      if (sector.operational && sector.operational.reachable > 0) {
        lines.push(
          bucketRow(
            `${base} (${t.opLabel})`,
            sector.operational,
            locale,
            false,
          ),
        );
      }
    }
    if ((sm.suppressedBreakdowns?.sectors ?? 0) > 0) {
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
  lines.push("");

  // Technical caveats
  lines.push(t.caveatsTitle);
  if (isSv) {
    lines.push(
      "- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.",
    );
    lines.push(
      "- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.",
    );
    lines.push(
      "- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.",
    );
    lines.push(
      "- **Redaktionell neutralitet:** Siffrorna beskriver ett faktabaserat nuläge. Talva Research rankar eller pekar inte ut enskilda län eller organisationer som ”sämst”.",
    );
  } else if (isDe) {
    lines.push(
      "- **„Ohne hybrides ML-KEM“ bedeutet nicht unverschlüsselt:** Verbindungen mit *klassischem TLS 1.3* sind gegen heutige klassische Computer weiterhin geschützt, bieten aber keinen Post-Quanten-Schutz gegen *Harvest Now, Decrypt Later*. Verbindungen mit *älterem TLS ≤ 1.2* können hybrides ML-KEM ohne Upgrade gar nicht aushandeln.",
    );
    lines.push(
      "- **Was die VPN-Zahlen messen:** Gemessen wurden HTTPS/SSL-VPN-Gateways auf TCP/443, bei denen TLS den Tunnel oder die Anmelde-/Schlüsselaustausch-Schicht bildet. UDP-basiertes IPSec/IKEv2 oder WireGuard sind nicht Gegenstand dieser TLS-Messung.",
    );
    lines.push(
      "- **Warum Startseiten oft weiter sind als Onlinedienste:** Öffentliche Startseiten laufen häufig hinter großen CDNs, die hybrides ML-KEM automatisch aktivieren, während Login-Portale, Webmail und VPNs meist eigene Appliances oder Infrastruktur-Upgrades erfordern.",
    );
  } else {
    lines.push(
      "- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.",
    );
    lines.push(
      "- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.",
    );
    lines.push(
      "- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.",
    );
    lines.push(
      "- **Editorial neutrality:** Figures report an objective baseline. Talva Research does not name individual organizations or rank any region as “worst”.",
    );
  }
  lines.push("");

  // Suggested questions
  lines.push(t.questionsTitle);
  if (isSv) {
    lines.push(
      `1. Vad är den största skillnaden mellan hemsidor och digitala tjänster i ${name}, och hur stor andel av VPN- och portaltjänsterna ligger fortfarande på äldre TLS 1.2?`,
    );
    lines.push(
      `2. Hjälp mig skriva en kort, faktabaserad och neutral nyhetsnotis (150 ord) om mätningen i ${name} utan överdrifter.`,
    );
    lines.push(
      "3. Vilka tre kritiska frågor bör jag ställa till en lokal IT-chef eller kommun utifrån dessa siffror?",
    );
    lines.push(
      "4. Vilka metodbegränsningar och felmarginaler behöver jag känna till innan jag citerar siffrorna?",
    );
  } else if (isDe) {
    lines.push(
      `1. Was ist der größte Unterschied zwischen Startseiten und Onlinediensten in ${name}, und wie hoch ist der Anteil von älterem TLS ≤ 1.2 bei VPN und Portalen?`,
    );
    lines.push(
      `2. Formuliere eine sachliche, neutrale Kurzmeldung (150 Wörter) zu den Ergebnissen in ${name}.`,
    );
    lines.push(
      "3. Welche drei kritischen Fragen sollte ich lokalen IT-Leitern auf Basis dieser Zahlen stellen?",
    );
    lines.push(
      "4. Welche methodischen Grenzen und Konfidenzintervalle muss ich vor einer Zitierung beachten?",
    );
  } else {
    lines.push(
      `1. What is the biggest gap between public homepages and online services in ${name}, and what share of VPN/portal endpoints are still stuck on legacy TLS 1.2?`,
    );
    lines.push(
      `2. Draft a concise, neutral 150-word news brief about the ${name} findings without alarmist framing.`,
    );
    lines.push(
      "3. What three sharp follow-up questions should I ask a local CIO or public-sector IT director based on these figures?",
    );
    lines.push(
      "4. What methodology caveats and confidence intervals should I keep in mind before quoting these numbers?",
    );
  }
  lines.push("");

  // Citation & About
  lines.push(t.citeTitle);
  lines.push(`- ${finding.sourceCredit}`);
  lines.push(`- ${pageUrl}`);
  lines.push(`- ${TALVA_ABOUT[locale]}`);
  lines.push("");

  return `${lines.join("\n")}`;
}
