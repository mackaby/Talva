import { Link } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import {
  regionSummary,
  comparisonText,
  reportCopy,
  observedWithHybrid,
} from "./report-copy";
import { ArrowLeft, ChevronDown, Quote, Download } from "lucide-react";
import { reportChart, reportRows } from "./report-chart";
import { ResearchPurpose } from "./ResearchPurpose";
import { ResearchLayout } from "./ResearchLayout";
import { JournalistAiBox } from "./JournalistAiBox";
import { LocalSample } from "./LocalSample";
import { SampleFunnelInfographic } from "./SampleFunnelInfographic";
import { ResearchCitation } from "./ResearchCitation";
import {
  InlineStackedBar,
  ReadinessLegend,
} from "@/components/pqc/ReadinessBar";
import {
  getPqcReleaseChange,
  getPqcReleaseHistory,
  getPqcReleaseFinding,
  pqcReleasePath,
  formatReleaseDate,
  type PqcReleaseRecord,
} from "@/lib/pqc-release";
import { type PqcBucket } from "@/content/pqc-index";
import {
  computeConfidence95,
  computeProjectedTargetMoe95,
  observedShares,
  formatDecimalPct,
  LOCALE_NAMES,
  REGIONAL_UI_COPY,
  type PqcLocale,
} from "@/lib/pqc-stats";

function formatSignedNumber(value: number, locale: PqcLocale): string {
  return new Intl.NumberFormat(
    locale === "sv" ? "sv-SE" : locale === "de" ? "de-DE" : "en-US",
    { maximumFractionDigits: 1, signDisplay: "exceptZero" },
  ).format(value);
}

interface DataTableRow {
  key: string;
  label: string;
  note?: string | undefined;
  bucket: PqcBucket;
  moePct?: number | undefined;
}

function EditorialBreakdownTable({
  rows,
  locale,
}: {
  rows: DataTableRow[];
  locale: PqcLocale;
}) {
  const copy = REGIONAL_UI_COPY[locale] ?? REGIONAL_UI_COPY.en;
  return (
    <>
      <ReadinessLegend locale={locale} />
      <div
        className="mt-4 overflow-x-auto border-y border-border/60"
        tabIndex={0}
      >
        <table className="research-breakdown w-full md:min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border/60 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              <th scope="col" className="py-2.5 pr-4 font-medium">
                {copy.colSegment}
              </th>
              <th scope="col" className="px-2 py-2.5 text-right font-medium">
                {copy.colReachable}
              </th>
              <th scope="col" className="w-40 px-3 py-2.5 font-medium">
                TLS / ML-KEM
              </th>
              <th scope="col" className="px-2 py-2.5 text-right font-medium">
                Hybrid
              </th>
              <th scope="col" className="px-2 py-2.5 text-right font-medium">
                {reportCopy[locale].noHybrid}
              </th>
              <th scope="col" className="px-2 py-2.5 text-right font-medium">
                {copy.colNotReady}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {rows.map((row) => (
              <tr key={row.key}>
                <th scope="row" className="py-3 pr-4 font-normal">
                  <span className="font-medium text-foreground">
                    {row.label}
                  </span>
                  {row.note && (
                    <span className="block text-xs text-muted-foreground">
                      {row.note}
                    </span>
                  )}
                </th>
                <td
                  data-label={copy.colReachable}
                  className="whitespace-nowrap px-2 py-3 text-right font-mono text-xs tabular-nums text-muted-foreground"
                >
                  {row.bucket.reachable}
                </td>
                <td data-label="TLS / ML-KEM" className="px-3 py-3">
                  <InlineStackedBar
                    label={row.label}
                    locale={locale}
                    {...observedShares(row.bucket)}
                  />
                </td>
                <td
                  data-label="Hybrid"
                  className="whitespace-nowrap px-2 py-3 text-right font-mono text-xs tabular-nums text-foreground"
                >
                  {row.bucket.hybrid_pqc} / {row.bucket.reachable}
                </td>
                <td
                  data-label={reportCopy[locale].noHybrid}
                  className="whitespace-nowrap px-2 py-3 text-right font-mono text-xs tabular-nums text-foreground"
                >
                  {row.bucket.reachable - row.bucket.hybrid_pqc} /{" "}
                  {row.bucket.reachable}
                </td>
                <td
                  data-label={copy.colNotReady}
                  className="whitespace-nowrap px-2 py-3 text-right font-mono text-xs font-semibold tabular-nums text-foreground"
                >
                  {formatDecimalPct(
                    observedShares(row.bucket).withoutPct,
                    locale,
                  )}
                  {typeof row.moePct === "number" && row.moePct > 0 && (
                    <span className="ml-1 block font-normal text-[10px] text-muted-foreground">
                      95% CI ±{row.moePct.toFixed(1)} pp
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function ReportDetails({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <details
      id={id}
      className="group scroll-mt-6 border-b border-border/70 [overflow-wrap:anywhere]"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-lg font-medium hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown
          size={18}
          aria-hidden
          className="shrink-0 text-muted-foreground group-open:rotate-180"
        />
      </summary>
      <div className="space-y-5 pb-8 leading-relaxed text-muted-foreground">
        {children}
      </div>
    </details>
  );
}

function RateBar({
  weighted,
  label,
  bucket,
  locale,
}: {
  label: string;
  weighted: boolean;
  bucket: PqcBucket;
  locale: PqcLocale;
}) {
  const withPct = bucket.hybrid_pqc_pct;
  const ui = reportCopy[locale];
  const sample = observedShares(bucket);
  const without = (pct: number) =>
    formatDecimalPct(pct, locale) + " " + ui.withoutProtection;
  return (
    <div>
      <div className="mb-2 flex flex-wrap items-end justify-between gap-2 tabular-nums">
        <div className="flex flex-col gap-0.5">
          <span className="font-medium sm:text-lg">{label}</span>
          <span className="text-sm text-muted-foreground">
            {observedWithHybrid(bucket, locale)} {ui.inSample} (
            {formatDecimalPct(sample.hybridPct, locale)}) ·{" "}
            {without(sample.withoutPct)}
          </span>
        </div>
        <div className="flex flex-col sm:items-end">
          {weighted && (
            <span className="block sm:text-right font-sans text-xs font-normal text-muted-foreground">
              {ui.estimate}
            </span>
          )}
          <div className="flex items-baseline gap-2">
            <strong className="font-display text-2xl font-semibold sm:text-3xl">
              {formatDecimalPct(withPct, locale)}
            </strong>
            {weighted && (
              <span className="text-sm text-muted-foreground">
                · {without(bucket.not_pqc_ready_pct)}
              </span>
            )}
          </div>
        </div>
      </div>
      <InlineStackedBar
        label={label}
        locale={locale}
        hybridPct={bucket.hybrid_pqc_pct}
        classicalPct={bucket.classical_tls13_pct}
        legacyPct={bucket.legacy_tls_pct}
        className="h-4 w-full sm:h-5"
      />
    </div>
  );
}

function revealPanel(hash: string) {
  const target = document.getElementById(hash.slice(1));
  const panel = target?.closest("details");
  if (panel && !panel.open) {
    panel.open = true;
    panel.scrollIntoView();
  }
}

export function PqcReleaseReport({
  release,
  locale,
  mode,
}: {
  release: PqcReleaseRecord;
  locale: PqcLocale;
  mode: "latest" | "dated";
}) {
  const { region } = release;
  const { summary: hp, operationalSummary: op, samplingMetadata: sm } = region;
  const ui = reportCopy[locale];
  const copy = REGIONAL_UI_COPY[locale];
  const finding = getPqcReleaseFinding(release, locale);
  const path = pqcReleasePath(release, locale);
  const history = getPqcReleaseHistory(region.slug);
  const rows = reportRows(region, locale);
  const summaryLines = regionSummary(region, locale);
  const chartDownload = {
    href: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(reportChart(release, locale))}`,
    download: `talva-${region.slug}-${release.releaseDate}-${locale}.svg`,
  };
  const activeCharts =
    region.charts[locale] ??
    region.charts[region.defaultLocale] ??
    region.charts.en;
  const hpCi = finding.exploratory
    ? null
    : computeConfidence95(
        hp.reachable - hp.hybrid_pqc,
        hp.reachable,
        sm.frameSizeN,
      );
  const weighted = sm.stratifiedHomepageEstimate;
  const projectedMoe = computeProjectedTargetMoe95(
    region.samplingFrame.targetSampleSize,
    region.samplingFrame.estimatedFirmsInScope,
  );

  // Restore deep links to the old section IDs on initial load and hash navigation.
  useEffect(() => {
    function reveal() {
      revealPanel(window.location.hash);
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, [path]);

  return (
    <ResearchLayout locale={locale}>
      <article
        lang={locale}
        className="mx-auto max-w-4xl px-5 pb-16 pt-7 sm:px-8 sm:pt-10"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
          <Link to="/pqc-index" className="inline-flex items-center gap-2">
            <ArrowLeft size={15} aria-hidden />
            {copy.backToIndex}
          </Link>
          {region.locales.length > 1 && (
            <nav aria-label={ui.languages} className="flex gap-4">
              {region.locales.map((item) => (
                <a
                  key={item}
                  href={pqcReleasePath(release, item)}
                  hrefLang={item}
                  lang={item}
                  aria-current={locale === item ? "page" : undefined}
                  className={
                    locale === item
                      ? "text-foreground underline decoration-primary underline-offset-4"
                      : ""
                  }
                >
                  {LOCALE_NAMES[item]}
                </a>
              ))}
            </nav>
          )}
        </div>
        <header>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            <time
              dateTime={region.scannedAtUtc}
              className="font-medium text-primary"
            >
              {formatReleaseDate(release.releaseDate, locale)}
            </time>
            <span>·</span>
            <span>{finding.exploratory ? ui.exploratory : ui.probability}</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">
              {mode === "latest" ? ui.latest : ui.dated}
            </span>
          </div>
          <h1 className="mt-4 text-balance font-display text-[clamp(2rem,4.2vw,3.35rem)] font-semibold leading-[1.1] tracking-[-0.035em] [overflow-wrap:anywhere]">
            {finding.headline}
          </h1>
          <p className="mt-4 max-w-[70ch] text-lg leading-relaxed text-muted-foreground">
            {finding.introduction}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="#cite"
              className="inline-flex items-center gap-2 font-medium text-primary"
            >
              <Quote aria-hidden size={16} />
              {ui.cite}
            </a>
            <a className="text-sm text-muted-foreground" href="#purpose">
              {ui.why}
            </a>
          </div>
          {release.corrections.length > 0 && (
            <aside
              id="corrections-heading"
              className="mt-6 border-l-2 border-signal pl-4"
            >
              <h2 className="font-semibold">{ui.corrections}</h2>
              {release.corrections.map((c) => (
                <p key={c.correctedAt}>
                  <time dateTime={c.correctedAt}>{c.correctedAt}</time> ·{" "}
                  {c.note[locale] ?? c.note.en}
                </p>
              ))}
            </aside>
          )}
        </header>
        <JournalistAiBox key={path + "-ai"} release={release} locale={locale} />
        <div
          id="primary-results"
          className="my-7 rounded-xl bg-card px-4 py-6 sm:my-10 sm:px-7 sm:py-7"
        >
          <figure>
            <figcaption className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-xl font-semibold">
                {ui.chart}
              </span>
              <a
                className="inline-flex items-center gap-1.5 text-sm text-primary print:hidden"
                {...chartDownload}
              >
                <Download size={15} aria-hidden />
                {ui.download}
              </a>
            </figcaption>
            <div className="mb-4">
              <ReadinessLegend locale={locale} />
            </div>
            <div className="space-y-4">
              {rows.map((row) => (
                <RateBar key={row.label} {...row} locale={locale} />
              ))}
            </div>
            {(op || finding.weighted) && (
              <p className="mt-5 text-base leading-relaxed">
                {op &&
                  comparisonText(
                    op.hybrid_pqc_pct,
                    hp.hybrid_pqc_pct,
                    locale,
                  )}{" "}
                {finding.weighted && ui.weighting} {op && ui.gapCaution}
              </p>
            )}
          </figure>
          <SampleFunnelInfographic region={region} locale={locale} />
          <LocalSample key={path + "-sample"} region={region} locale={locale} />
        </div>
        <section className="max-w-[70ch] space-y-4 text-lg leading-relaxed text-muted-foreground">
          <h2 className="text-2xl font-semibold text-foreground">
            {ui.meaning}
          </h2>
          {summaryLines.length > 0 && (
            <p className="text-foreground">{summaryLines.join(" ")}</p>
          )}
          {op && <p>{ui.explanation}</p>}
          <p>{ui.scope}</p>
          {finding.exploratory && <p>{ui.limit}</p>}
        </section>
        <ResearchPurpose locale={locale} />
        <ResearchCitation
          onPanelLink={revealPanel}
          key={path}
          release={release}
          locale={locale}
        />
        {activeCharts?.png && (
          <section
            aria-labelledby="visible-press-graphic-heading"
            className="mt-10 rounded-xl border border-border bg-card/60 p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <h2
                  id="visible-press-graphic-heading"
                  className="text-lg font-semibold text-foreground"
                >
                  {copy.pressChartsTitle}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {copy.pressChartsDesc}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-primary">
                <a href={activeCharts.png} download className="hover:underline">
                  {copy.downloadPng}
                </a>
                {activeCharts.svg && (
                  <a
                    href={activeCharts.svg}
                    download
                    className="hover:underline"
                  >
                    {copy.downloadSvg}
                  </a>
                )}
                <a href={release.csvPath} download className="hover:underline">
                  CSV
                </a>
              </div>
            </div>
            <img
              src={activeCharts.png}
              alt={finding.chartCaption}
              loading="lazy"
              className="mt-4 w-full rounded-lg border border-border/70 bg-[#FAF9F6]"
            />
          </section>
        )}
        <section key={path + "-details"} aria-labelledby="more-heading">
          <h2 id="more-heading" className="mb-2 text-2xl font-semibold">
            {ui.more}
          </h2>
          {op && (
            <ReportDetails
              id="dual-layer-heading"
              title={copy.frontDoorVsOpsTitle}
            >
              <p>{copy.frontDoorVsOpsDesc}</p>
              <EditorialBreakdownTable
                locale={locale}
                rows={[
                  {
                    key: "homepage",
                    label: copy.frontDoorRow,
                    bucket: hp,
                    moePct: hpCi?.moePct,
                  },
                  {
                    key: "operational",
                    label: copy.operationalRow,
                    note: `${op.orgs_with_operational} ${ui.orgs}`,
                    bucket: op,
                  },
                ]}
              />
            </ReportDetails>
          )}
          <ReportDetails id="methodology-panel-heading" title={ui.methodology}>
            <p>{ui.test}</p>
            <dl className="grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-y-4 [&>dd]:text-foreground [&>dd]:min-w-0 [&>dd]:[overflow-wrap:anywhere] [&>dt]:mt-2 sm:[&>dt]:mt-0">
              <dt>{ui.source}</dt>
              <dd>{sm.frameSources.join(" · ") || "—"}</dd>
              {!finding.exploratory && (
                <>
                  <dt>{ui.frame}</dt>
                  <dd>{sm.frameSizeN}</dd>
                </>
              )}
              <dt>{ui.design}</dt>
              <dd>
                {sm.sampledN} ·{" "}
                {finding.exploratory ? ui.exploratory : ui.probability}
              </dd>
              <dt>{ui.resolved}</dt>
              <dd>{sm.domainsResolved}</dd>
              <dt>{ui.homepages}</dt>
              <dd>
                {hp.reachable} {ui.of} {hp.sampled} · {ui.noHybrid}{" "}
                {hp.reachable - hp.hybrid_pqc}
              </dd>
              {op && (
                <>
                  <dt>{ui.services}</dt>
                  <dd>
                    {op.reachable} · {op.orgs_with_operational} {ui.orgs} ·{" "}
                    {ui.noHybrid} {op.reachable - op.hybrid_pqc}
                  </dd>
                </>
              )}
              <dt>{ui.engine}</dt>
              <dd>
                {region.opensslVersion.split("(")[0]} ·{" "}
                {region.probeGroups.split(":").join(", ")}
              </dd>
            </dl>
            <Link
              to="/research/methodology"
              className="inline-block text-primary"
            >
              {ui.methodLink}
            </Link>
          </ReportDetails>
          <ReportDetails id="confidence-heading" title={ui.precision}>
            {hpCi ? (
              <div className="space-y-3">
                <p>{ui.intervalScope}</p>
                <p>
                  {ui.observed} ·{" "}
                  {formatDecimalPct(observedShares(hp).withoutPct, locale)} ·
                  95% Wilson [{formatDecimalPct(hpCi.lowerPct, locale)} –{" "}
                  {formatDecimalPct(hpCi.upperPct, locale)}]
                </p>
                {weighted && (
                  <p>
                    {ui.weighted} ·{" "}
                    {formatDecimalPct(weighted.weighted_not_ready_pct, locale)}{" "}
                    · 95% [{formatDecimalPct(weighted.ci95_lower_pct, locale)} –{" "}
                    {formatDecimalPct(weighted.ci95_upper_pct, locale)}]
                  </p>
                )}
                {sm.operationalClusterEstimate ? (
                  <p>
                    {locale === "sv"
                      ? "Klusterrobust skattning för digitala tjänster"
                      : locale === "de"
                        ? "Clusterrobuste Schätzung für Onlinedienste"
                        : "Cluster-robust operational estimate"}{" "}
                    ·{" "}
                    {formatDecimalPct(
                      sm.operationalClusterEstimate.weighted_not_ready_pct,
                      locale,
                    )}{" "}
                    · 95% [
                    {formatDecimalPct(
                      sm.operationalClusterEstimate.ci95_lower_pct,
                      locale,
                    )}{" "}
                    –{" "}
                    {formatDecimalPct(
                      sm.operationalClusterEstimate.ci95_upper_pct,
                      locale,
                    )}
                    ]
                  </p>
                ) : (
                  op && <p>{ui.note}</p>
                )}
              </div>
            ) : (
              <p>{ui.noInterval}</p>
            )}
            {sm.sampledN < region.samplingFrame.targetSampleSize && (
              <p className="text-sm">
                {ui.projected} (n = {region.samplingFrame.targetSampleSize}) ·
                95% ±{" "}
                {projectedMoe.toLocaleString(locale, {
                  maximumFractionDigits: 1,
                })}{" "}
                pp
              </p>
            )}
          </ReportDetails>
          <ReportDetails id="release-archive" title={ui.history}>
            <div id="release-archive-heading" className="space-y-5">
              {history.map((item, index) => {
                const lang = item.region.locales.includes(locale)
                  ? locale
                  : item.region.defaultLocale;
                const result = getPqcReleaseFinding(item, lang);
                const change = getPqcReleaseChange(item);
                const previous =
                  change && getPqcReleaseFinding(change.previous, lang);
                return (
                  <div key={item.releaseId} className="space-y-1">
                    <a
                      className="font-medium text-primary"
                      href={pqcReleasePath(item, lang)}
                    >
                      {formatReleaseDate(item.releaseDate, lang)}
                    </a>
                    {item.releaseId === release.releaseId
                      ? ` · ${ui.current}`
                      : index === 0
                        ? ` · ${ui.last}`
                        : ""}
                    <p>{result.pressText}</p>
                    {change && previous && (
                      <div
                        id={
                          item.releaseId === release.releaseId
                            ? "release-change-heading"
                            : undefined
                        }
                        className="text-sm"
                      >
                        {change.sameLayer &&
                        change.sameSamplingMethod &&
                        change.sameCohort ? (
                          <p>
                            {ui.change} ·{" "}
                            {formatSignedNumber(
                              change.notReadyPctChange,
                              locale,
                            )}{" "}
                            pp. {ui.previous} · {previous.notReadyCount} {ui.of}{" "}
                            {previous.sampleSize} (
                            {formatDecimalPct(previous.notReadyPct, locale)}).{" "}
                            {ui.caveat}
                          </p>
                        ) : (
                          ui.changed
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            {mode === "dated" && (
              <Link
                className="inline-block text-primary"
                to="/pqc-index/$region"
                params={{ region: region.slug }}
                search={{ lang: locale }}
              >
                {ui.openLatest}
              </Link>
            )}
          </ReportDetails>
          <ReportDetails
            id="press-charts-heading"
            title={copy.pressChartsTitle}
          >
            <p>{ui.reuse}</p>
            <div className="flex flex-wrap gap-5 text-primary">
              <a {...chartDownload}>{ui.download} (SVG)</a>
              <a href={release.shareImage} download>
                {ui.share} (PNG)
              </a>
            </div>
            <img
              src={activeCharts?.png ?? chartDownload.href}
              alt={finding.chartCaption}
              loading="lazy"
              className="w-full rounded-lg border border-border/70 bg-[#FAF9F6]"
            />
            <h3 className="font-semibold text-foreground">{ui.originals}</h3>
            <p className="text-sm">{ui.archiveNote}</p>
            <div className="flex flex-wrap gap-5 text-primary">
              {activeCharts?.png && (
                <a href={activeCharts.png} download>
                  {copy.downloadPng}
                </a>
              )}
              {activeCharts?.svg && (
                <a href={activeCharts.svg} download>
                  {copy.downloadSvg}
                </a>
              )}
              <a href={release.csvPath} download>
                CSV
              </a>
            </div>
          </ReportDetails>
        </section>
        <Link
          to="/research"
          hash="findings"
          className="mt-9 inline-flex items-center gap-2 text-primary"
        >
          <ArrowLeft size={16} aria-hidden />
          {ui.other}
        </Link>
      </article>
    </ResearchLayout>
  );
}
