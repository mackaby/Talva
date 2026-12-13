import { Link } from "@tanstack/react-router";
import { ArrowLeft, Download, FileDown } from "lucide-react";
import { ResearchLayout } from "./ResearchLayout";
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
  pqcReleaseUrl,
  type PqcReleaseRecord,
} from "@/lib/pqc-release";
import { pqcRegions, type PqcBucket } from "@/content/pqc-index";
import {
  computeConfidence95,
  computeProjectedTargetMoe95,
  formatDecimalPct,
  formatPct,
  LOCALE_NAMES,
  OP_CATEGORY_LABELS,
  REGIONAL_UI_COPY,
  SECTOR_LABELS,
  TIER_LABELS,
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
  extraCol?: string | undefined;
}

function EditorialBreakdownTable({
  rows,
  locale,
  extraColHeader,
}: {
  rows: DataTableRow[];
  locale: PqcLocale;
  extraColHeader?: string | undefined;
}) {
  const copy = REGIONAL_UI_COPY[locale] ?? REGIONAL_UI_COPY.en;
  return (
    <div className="overflow-x-auto border-y border-border/60" tabIndex={0}>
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
              Not hybrid
            </th>
            <th scope="col" className="px-2 py-2.5 text-right font-medium">
              {copy.colNotReady}
            </th>
            {extraColHeader && (
              <th scope="col" className="py-2.5 pl-3 text-right font-medium">
                {extraColHeader}
              </th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-border/50">
          {rows.map((row) => (
            <tr key={row.key}>
              <th scope="row" className="py-3 pr-4 font-normal">
                <span className="font-medium text-foreground">{row.label}</span>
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
                  hybridPct={row.bucket.hybrid_pqc_pct}
                  classicalPct={row.bucket.classical_tls13_pct}
                  legacyPct={row.bucket.legacy_tls_pct}
                />
              </td>
              <td
                data-label="Hybrid"
                className="whitespace-nowrap px-2 py-3 text-right font-mono text-xs tabular-nums text-foreground"
              >
                {row.bucket.hybrid_pqc} / {row.bucket.reachable}
              </td>
              <td
                data-label="Without hybrid"
                className="whitespace-nowrap px-2 py-3 text-right font-mono text-xs tabular-nums text-foreground"
              >
                {row.bucket.reachable - row.bucket.hybrid_pqc} /{" "}
                {row.bucket.reachable}
              </td>
              <td
                data-label={copy.colNotReady}
                className="whitespace-nowrap px-2 py-3 text-right font-mono text-xs font-semibold tabular-nums text-foreground"
              >
                {formatDecimalPct(row.bucket.not_pqc_ready_pct, locale)}
                {typeof row.moePct === "number" && row.moePct > 0 && (
                  <span className="ml-1 block font-normal text-[10px] text-muted-foreground">
                    95% CI ±{row.moePct.toFixed(1)} pp
                  </span>
                )}
              </td>
              {extraColHeader && (
                <td
                  data-label={extraColHeader}
                  className="whitespace-nowrap py-3 pl-3 text-right font-mono text-xs font-semibold tabular-nums text-foreground"
                >
                  {row.extraCol ?? "—"}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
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
  const region = release.region;
  const copy = REGIONAL_UI_COPY[locale] ?? REGIONAL_UI_COPY.en;
  const displayName =
    locale === "en" ? region.displayNameEn : region.displayName;
  const finding = getPqcReleaseFinding(release, locale);
  const hp = region.summary;
  const op = region.operationalSummary;
  const sm = region.samplingMetadata;
  const isProbability = sm.samplingMethod === "stratified_probability";
  const hpCi = isProbability
    ? computeConfidence95(
        hp.reachable - hp.hybrid_pqc,
        hp.reachable,
        sm.frameSizeN,
      )
    : null;
  const projectedMoe = computeProjectedTargetMoe95(
    region.samplingFrame.targetSampleSize,
    region.samplingFrame.estimatedFirmsInScope,
  );
  const activeCharts =
    region.charts[locale] ??
    region.charts[region.defaultLocale] ??
    region.charts.en;
  const history = getPqcReleaseHistory(region.slug);
  const change = getPqcReleaseChange(release);
  const previousFinding = change
    ? getPqcReleaseFinding(change.previous, locale)
    : null;
  const otherRegions = pqcRegions.filter((item) => item.slug !== region.slug);
  return (
    <ResearchLayout locale={locale}>
      <article
        className="mx-auto max-w-4xl px-5 py-7 sm:px-6 sm:py-10"
        lang={locale}
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
          <Link
            to="/pqc-index"
            className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            {copy.backToIndex}
          </Link>
          {region.locales.length > 1 && (
            <nav
              className="flex items-center gap-3"
              aria-label="Permanent release languages"
            >
              {region.locales.map((item) => (
                <Link
                  key={item}
                  to="/pqc-index/$region/$date/{-$locale}"
                  params={{
                    region: region.slug,
                    date: release.releaseDate,
                    locale: item === region.defaultLocale ? undefined : item,
                  }}
                  aria-current={locale === item ? "page" : undefined}
                  className={
                    locale === item
                      ? "border-b border-primary pb-0.5 font-medium text-foreground"
                      : "pb-0.5 text-muted-foreground hover:text-foreground"
                  }
                >
                  {LOCALE_NAMES[item]}
                </Link>
              ))}
            </nav>
          )}
        </div>

        <header>
          <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
            <time className="text-primary" dateTime={region.scannedAtUtc}>
              {release.releaseDate}
            </time>
            <span className="rounded-full border border-border px-2.5 py-1 text-muted-foreground">
              {mode === "latest" ? "Latest measurement" : "Dated release"}
            </span>
            {finding.exploratory && (
              <span className="rounded-full border border-primary/40 px-2.5 py-1 text-primary">
                Exploratory snapshot
              </span>
            )}
          </div>
          <h1 className="max-w-4xl text-balance text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
            {finding.headline}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {locale === "en" ? (
              <>
                {op
                  ? `Talva Research tested post-quantum key exchange across ${op.orgs_with_operational} organizations. `
                  : "The test covered public homepages. "}
                {finding.exploratory
                  ? "This exploratory sample cannot be generalized to the region."
                  : "Each service counts separately, even when several belong to one organization."}
              </>
            ) : (
              finding.opening
            )}
          </p>
          {release.corrections.length > 0 && (
            <a
              className="mt-4 block text-primary underline"
              href="#corrections-heading"
            >
              Read the corrections to this release
            </a>
          )}
        </header>

        <ResearchCitation
          key={pqcReleasePath(release, locale)}
          release={release}
          locale={locale}
        />
        {change && previousFinding && (
          <section
            className="mb-10 border-y border-border/60 py-6"
            aria-labelledby="release-change-heading"
          >
            <h2
              id="release-change-heading"
              className="text-lg font-semibold text-foreground"
            >
              Change from the previous measurement
            </h2>
            {change.sameLayer && change.sameSamplingMethod ? (
              <div className="mt-4">
                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      Not-hybrid rate
                    </p>
                    <p className="mt-2 font-mono text-2xl font-medium tabular-nums text-foreground">
                      {formatSignedNumber(change.notReadyPctChange, locale)} pp
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {change.notReadyPctChange === 0
                        ? "No percentage-point change"
                        : change.notReadyPctChange < 0
                          ? "Fewer systems were not hybrid"
                          : "More systems were not hybrid"}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      Previous result
                    </p>
                    <p className="mt-2 font-mono text-sm text-foreground">
                      {previousFinding.notReadyCount} /{" "}
                      {previousFinding.sampleSize} ·{" "}
                      {formatDecimalPct(previousFinding.notReadyPct, locale)}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {change.previous.releaseDate}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      Sample size change
                    </p>
                    <p className="mt-2 font-mono text-sm text-foreground">
                      {formatSignedNumber(change.sampleSizeChange, locale)}{" "}
                      systems
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {previousFinding.sampleSize} → {finding.sampleSize}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Compared with the{" "}
                  <Link
                    to="/pqc-index/$region/$date/{-$locale}"
                    params={{
                      region: change.previous.region.slug,
                      date: change.previous.releaseDate,
                      locale:
                        locale === change.previous.region.defaultLocale ||
                        !change.previous.region.locales.includes(locale)
                          ? undefined
                          : locale,
                    }}
                    className="text-primary hover:underline"
                  >
                    {change.previous.releaseDate} release
                  </Link>
                  . This is an observed percentage-point difference, not proof
                  of a statistically significant trend.
                  {!change.sameCohort &&
                    " The sampled cohort changed, so check the scope before interpreting the movement."}
                </p>
              </div>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                The {change.previous.releaseDate} release used a different
                primary layer or sampling method, so no direct change is shown.
                Both dated findings remain available in the archive.
              </p>
            )}
          </section>
        )}

        {mode === "latest" && (
          <aside className="mb-10 border-l-2 border-primary pl-4 text-sm leading-relaxed text-muted-foreground">
            This regional URL always shows the latest measurement. Cite the{" "}
            <Link
              to="/pqc-index/$region/$date/{-$locale}"
              params={{
                region: region.slug,
                date: release.releaseDate,
                locale: locale === region.defaultLocale ? undefined : locale,
              }}
              className="text-primary hover:underline"
            >
              permanent {release.releaseDate} release
            </Link>{" "}
            in press materials.{" "}
            <a href="#release-archive" className="text-primary hover:underline">
              View the release archive
            </a>
            .
          </aside>
        )}

        <div className="mb-8">
          <ReadinessLegend locale={locale} />
        </div>

        {op && (
          <section className="mb-12" aria-labelledby="dual-layer-heading">
            <h2
              id="dual-layer-heading"
              className="mb-1.5 text-lg font-semibold text-foreground"
            >
              {copy.frontDoorVsOpsTitle}
            </h2>
            <p className="mb-4 text-sm text-muted-foreground">
              {copy.frontDoorVsOpsDesc}
            </p>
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
                  note: `${op.orgs_with_operational} organizations with verified operational subdomains`,
                  bucket: op,
                },
              ]}
            />
          </section>
        )}

        {region.tiers.length > 0 && (
          <section className="mb-12" aria-labelledby="tiers-heading">
            <h2
              id="tiers-heading"
              className="mb-1.5 text-lg font-semibold text-foreground"
            >
              {copy.tierSectionTitle}
            </h2>
            <p className="mb-4 text-sm text-muted-foreground">
              {copy.tierSectionDesc}
            </p>
            <EditorialBreakdownTable
              locale={locale}
              extraColHeader={copy.colOpsNotReady}
              rows={region.tiers.map((tier) => ({
                key: tier.tier,
                label: TIER_LABELS[locale]?.[tier.tier] ?? tier.tier,
                bucket: tier,
                extraCol: tier.operational
                  ? `${formatDecimalPct(tier.operational.not_pqc_ready_pct, locale)} (${tier.operational.reachable - tier.operational.hybrid_pqc}/${tier.operational.reachable})`
                  : "—",
              }))}
            />
          </section>
        )}

        {region.operationalCategories.length > 0 && (
          <section className="mb-12" aria-labelledby="op-categories-heading">
            <h2
              id="op-categories-heading"
              className="mb-1.5 text-lg font-semibold text-foreground"
            >
              {copy.opCategoriesTitle}
            </h2>
            <p className="mb-4 text-sm text-muted-foreground">
              {copy.opCategoriesDesc}
            </p>
            <EditorialBreakdownTable
              locale={locale}
              rows={region.operationalCategories.map((category) => ({
                key: category.category,
                label:
                  OP_CATEGORY_LABELS[locale]?.[category.category] ??
                  category.category,
                bucket: category,
              }))}
            />
          </section>
        )}

        <section className="mb-12" aria-labelledby="sectors-heading">
          <h2
            id="sectors-heading"
            className="mb-1.5 text-lg font-semibold text-foreground"
          >
            {copy.sectorsTitle}
          </h2>
          <p className="mb-4 text-sm text-muted-foreground">
            {copy.sectorsDesc}
          </p>
          <EditorialBreakdownTable
            locale={locale}
            extraColHeader={op ? copy.colOpsNotReady : undefined}
            rows={region.sectors.map((sector) => ({
              key: sector.sector,
              label: SECTOR_LABELS[locale]?.[sector.sector] ?? sector.sector,
              bucket: sector,
              extraCol: sector.operational
                ? `${formatDecimalPct(sector.operational.not_pqc_ready_pct, locale)} (${sector.operational.reachable - sector.operational.hybrid_pqc}/${sector.operational.reachable})`
                : undefined,
            }))}
          />
        </section>

        <section className="mb-12" aria-labelledby="press-charts-heading">
          <h2
            id="press-charts-heading"
            className="text-lg font-semibold text-foreground"
          >
            Downloadable charts and data
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Editorial and research reuse is permitted with “Source: Talva
            Research” and a link to this dated release.
          </p>
          <figure className="mt-5">
            <img
              src={release.shareImage}
              alt={finding.description}
              className="h-auto w-full rounded-lg border border-border/70"
              loading="lazy"
              width="1200"
              height="630"
            />
            <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
              {finding.pressText}
            </figcaption>
          </figure>
          {activeCharts?.svg && (
            <figure className="mt-5">
              <div className="overflow-hidden rounded-lg border border-border/70 bg-card p-1.5">
                <img
                  src={activeCharts.svg}
                  alt={`${displayName} chart: ${finding.opening}`}
                  className="h-auto w-full"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
                {finding.chartCaption}
              </figcaption>
            </figure>
          )}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs">
            {activeCharts?.png && (
              <a
                href={activeCharts.png}
                download
                className="inline-flex items-center gap-1.5 text-primary hover:underline"
              >
                <Download className="h-3.5 w-3.5" aria-hidden />
                {copy.downloadPng} ({locale.toUpperCase()})
              </a>
            )}
            {activeCharts?.svg && (
              <a
                href={activeCharts.svg}
                download
                className="inline-flex items-center gap-1.5 text-primary hover:underline"
              >
                <Download className="h-3.5 w-3.5" aria-hidden />
                {copy.downloadSvg} ({locale.toUpperCase()})
              </a>
            )}
            <a
              href={release.shareImage}
              download
              className="inline-flex items-center gap-1.5 text-primary hover:underline"
            >
              <Download className="h-3.5 w-3.5" aria-hidden />
              Share card (1200×630 PNG)
            </a>
            <a
              href={release.csvPath}
              download
              className="inline-flex items-center gap-1.5 text-primary hover:underline"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden />
              Aggregate CSV
            </a>
          </div>
        </section>

        <section
          className="mb-12 border-t border-border/60 pt-8"
          aria-labelledby="methodology-panel-heading"
        >
          <h2
            id="methodology-panel-heading"
            className="mb-4 scroll-mt-28 text-lg font-semibold text-foreground"
          >
            Methodology and scope
          </h2>
          <p className="mb-5 text-sm text-muted-foreground">
            Read the{" "}
            <Link to="/research/methodology" className="text-primary">
              measurement method and limitations
            </Link>{" "}
            or{" "}
            <a href="mailto:research@talva.dev" className="text-primary">
              contact Talva Research
            </a>
            .
          </p>
          <dl className="divide-y divide-border/50 border-y border-border/60 text-sm">
            <div className="grid gap-1 py-3 sm:grid-cols-3">
              <dt className="text-muted-foreground">Measured outcome</dt>
              <dd className="text-foreground sm:col-span-2">
                Whether each reachable sampled system negotiated TLS 1.3 with
                hybrid ML-KEM key exchange. Public homepages, operational
                endpoints, and organizations are reported separately.
              </dd>
            </div>
            <div className="grid gap-1 py-3 sm:grid-cols-3">
              <dt className="text-muted-foreground">Sample source</dt>
              <dd className="sm:col-span-2">
                {sm.frameSources.join(" · ") || "Source unavailable"}
              </dd>
            </div>
            <div className="grid gap-1 py-3 sm:grid-cols-3">
              <dt className="text-muted-foreground">Sampling design</dt>
              <dd className="font-mono text-xs text-foreground sm:col-span-2">
                {isProbability
                  ? `Stratified probability sample (frame N = ${sm.frameSizeN}, sampled n = ${sm.sampledN}, resolved ${sm.domainsResolved})`
                  : `Exploratory regional snapshot (sampled n = ${sm.sampledN}; observed counts only, no confidence interval applied)`}
              </dd>
            </div>
            <div className="grid gap-1 py-3 sm:grid-cols-3">
              <dt className="text-muted-foreground">Public homepages</dt>
              <dd className="font-mono text-xs text-foreground sm:col-span-2">
                n = {hp.reachable} reachable of {hp.sampled} sampled; not hybrid
                = {hp.reachable - hp.hybrid_pqc}
                {hpCi
                  ? ` · 95% CI [${hpCi.lowerPct.toFixed(1)}%, ${hpCi.upperPct.toFixed(1)}%] for this observed homepage estimate`
                  : ""}
              </dd>
            </div>
            {sm.stratifiedHomepageEstimate && (
              <div className="grid gap-1 py-3 sm:grid-cols-3">
                <dt className="text-muted-foreground">
                  Weighted homepage estimate
                </dt>
                <dd className="font-mono text-xs text-foreground sm:col-span-2">
                  {sm.stratifiedHomepageEstimate.weighted_not_ready_pct}% not
                  hybrid · 95% CI [
                  {sm.stratifiedHomepageEstimate.ci95_lower_pct}%,{" "}
                  {sm.stratifiedHomepageEstimate.ci95_upper_pct}%]. This
                  interval applies only to the weighted homepage estimate.
                </dd>
              </div>
            )}
            {op && (
              <div className="grid gap-1 py-3 sm:grid-cols-3">
                <dt className="text-muted-foreground">Operational endpoints</dt>
                <dd className="font-mono text-xs text-foreground sm:col-span-2">
                  n = {op.reachable} across {op.orgs_with_operational}{" "}
                  organizations; not hybrid = {op.reachable - op.hybrid_pqc}
                  {finding.confidence && (
                    <span className="mt-2 block font-sans text-sm text-muted-foreground">
                      The CSV’s Wilson interval treats endpoints as independent.
                      Services within an organization may share settings, so the
                      interval can overstate precision.
                    </span>
                  )}
                </dd>
              </div>
            )}
            <div className="grid gap-1 py-3 sm:grid-cols-3">
              <dt className="text-muted-foreground">Probe engine</dt>
              <dd className="break-all font-mono text-xs text-foreground sm:col-span-2">
                {(
                  region.opensslVersion.split("(")[0] ?? region.opensslVersion
                ).trim()}{" "}
                · {region.probeGroups}
              </dd>
            </div>
            <div className="grid gap-1 py-3 sm:grid-cols-3">
              <dt className="text-muted-foreground">Scaling benchmark</dt>
              <dd className="font-mono text-xs text-foreground sm:col-span-2">
                Target {region.samplingFrame.targetRule}; projected 95% MoE ±
                {projectedMoe.toFixed(1)} pp once probability-sampled.
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            {copy.editorialGuardrail}
          </p>
        </section>

        {release.corrections.length > 0 && (
          <section
            className="mb-12 rounded-lg border border-border p-5"
            aria-labelledby="corrections-heading"
          >
            <h2
              id="corrections-heading"
              className="text-lg font-semibold text-foreground"
            >
              Corrections
            </h2>
            <ul className="mt-3 space-y-3 text-sm text-muted-foreground">
              {release.corrections.map((correction) => (
                <li key={correction.correctedAt}>
                  <time
                    className="font-mono text-xs text-foreground"
                    dateTime={correction.correctedAt}
                  >
                    {correction.correctedAt}
                  </time>
                  : {correction.note[locale] ?? correction.note.en}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section
          id="release-archive"
          className="mb-12 scroll-mt-28 border-t border-border/60 pt-8"
          aria-labelledby="release-archive-heading"
        >
          <h2
            id="release-archive-heading"
            className="text-lg font-semibold text-foreground"
          >
            Release archive
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Return to any dated release to compare the result, sample and scope
            with the preceding measurement.
          </p>
          <div className="mt-4 overflow-x-auto border-y border-border/60">
            <table className="w-full border-collapse text-left text-sm max-sm:[&_:is(td,th):last-child]:hidden max-sm:[&_:is(td,th)]:px-1">
              <thead>
                <tr className="border-b border-border/60 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th scope="col" className="py-2.5 pr-4 font-medium">
                    Measured
                  </th>
                  <th scope="col" className="px-4 py-2.5 font-medium">
                    Not hybrid
                  </th>
                  <th scope="col" className="px-4 py-2.5 font-medium">
                    Change
                  </th>
                  <th scope="col" className="py-2.5 pl-4 font-medium">
                    Finding
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {history.map((item, index) => {
                  const itemFinding = getPqcReleaseFinding(item, locale);
                  const itemChange = getPqcReleaseChange(item);
                  const itemLocale = item.region.locales.includes(locale)
                    ? locale
                    : item.region.defaultLocale;
                  return (
                    <tr key={item.releaseId}>
                      <td className="whitespace-nowrap py-3 pr-4 align-top">
                        <Link
                          to="/pqc-index/$region/$date/{-$locale}"
                          params={{
                            region: item.region.slug,
                            date: item.releaseDate,
                            locale:
                              itemLocale === item.region.defaultLocale
                                ? undefined
                                : itemLocale,
                          }}
                          className="font-mono text-primary hover:underline"
                        >
                          {item.releaseDate}
                        </Link>
                        <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          {item.releaseId === release.releaseId
                            ? "This release"
                            : index === 0
                              ? "Latest"
                              : ""}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 align-top font-mono text-xs tabular-nums text-foreground">
                        {itemFinding.notReadyCount} / {itemFinding.sampleSize} ·{" "}
                        {formatDecimalPct(itemFinding.notReadyPct, locale)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 align-top font-mono text-xs text-muted-foreground">
                        {itemChange
                          ? itemChange.sameLayer &&
                            itemChange.sameSamplingMethod
                            ? `${formatSignedNumber(itemChange.notReadyPctChange, locale)} pp`
                            : "Scope changed"
                          : "Baseline"}
                      </td>
                      <td className="max-w-md py-3 pl-4 align-top text-xs leading-relaxed text-muted-foreground">
                        {itemFinding.headline}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {mode === "dated" && (
            <p className="mt-4 text-sm text-muted-foreground">
              <Link
                to="/pqc-index/$region"
                params={{ region: region.slug }}
                className="text-primary hover:underline"
              >
                Open the latest {displayName} measurement
              </Link>
              .
            </p>
          )}
        </section>

        <footer className="border-t border-border/60 pt-6">
          <p className="mb-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Other regions
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {otherRegions.map((other, index) => (
              <span key={other.slug}>
                {index > 0 && " · "}
                <Link
                  to="/pqc-index/$region"
                  params={{ region: other.slug }}
                  className="hover:text-primary hover:underline"
                >
                  {other.displayNameEn}
                </Link>
              </span>
            ))}
          </p>
          <p className="mt-5 break-all font-mono text-[11px] text-muted-foreground">
            Permanent URL: {pqcReleaseUrl(release, locale)}
          </p>
        </footer>
      </article>
    </ResearchLayout>
  );
}
