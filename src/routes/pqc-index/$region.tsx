import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, Copy, Download } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import {
  InlineStackedBar,
  ReadinessLegend,
} from "@/components/pqc/ReadinessBar";
import {
  getPqcRegion,
  getRegionDisplayName,
  pqcRegions,
  type PqcBucket,
} from "@/content/pqc-index";
import { SITE_URL } from "@/content/site";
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
import { breadcrumbLd, pageHead } from "@/lib/seo";

function parseLocaleParam(raw: unknown): PqcLocale | undefined {
  if (raw === "en" || raw === "sv" || raw === "de") return raw;
  return undefined;
}

export const Route = createFileRoute("/pqc-index/$region")({
  validateSearch: (search: Record<string, unknown>): { lang?: PqcLocale } => {
    const lang = parseLocaleParam(search["lang"]);
    return lang ? { lang } : {};
  },
  loader: ({ params }) => {
    const region = getPqcRegion(params.region);
    if (!region) throw notFound();
    return { region };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { region } = loaderData;
    const headlineStat = region.operationalSummary
      ? `${Math.round(region.operationalSummary.not_pqc_ready_pct)}% of operational systems lack post-quantum TLS`
      : `${Math.round(region.summary.not_pqc_ready_pct)}% of sampled organizations lack post-quantum TLS`;

    const datasetLd = {
      "@context": "https://schema.org",
      "@type": "Dataset",
      name: `${region.displayNameEn} Post-Quantum TLS Readiness Study`,
      description: `Aggregate passive OpenSSL 4.1 TLS 1.3 + ML-KEM readiness audit across ${region.summary.reachable} organizations in ${region.displayNameEn}${region.operationalSummary ? ` and ${region.operationalSummary.reachable} operational endpoints` : ""}.`,
      url: `${SITE_URL}/pqc-index/${region.slug}`,
      dateModified: region.scannedAtUtc,
      spatialCoverage: {
        "@type": "Place",
        name: `${region.displayNameEn}, ${region.country}`,
      },
      creator: { "@id": `${SITE_URL}/#organization` },
      isAccessibleForFree: true,
    };

    return pageHead({
      title: `${region.displayNameEn} Post-Quantum Readiness — ${headlineStat} | Talva`,
      description: `Regional Post-Quantum TLS 1.3 + ML-KEM report for ${region.displayNameEn} (n=${region.summary.reachable}${region.operationalSummary ? `, +${region.operationalSummary.reachable} operational endpoints` : ""}). Press-ready SVG/PNG charts and 95% confidence intervals.`,
      path: `/pqc-index/${region.slug}`,
      jsonLd: [
        datasetLd,
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Post-Quantum Readiness Index", path: "/pqc-index" },
          { name: region.displayNameEn, path: `/pqc-index/${region.slug}` },
        ]),
      ],
    });
  },
  component: RegionalPqcReportPage,
});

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
    <div className="overflow-x-auto border-y border-border/60">
      <table className="w-full min-w-[560px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border/60 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            <th className="py-2.5 pr-4 font-medium">{copy.colSegment}</th>
            <th className="px-2 py-2.5 text-right font-medium">
              {copy.colReachable}
            </th>
            <th className="w-40 px-3 py-2.5 font-medium">TLS / ML-KEM</th>
            <th className="px-2 py-2.5 text-right font-medium">ML-KEM</th>
            <th className="px-2 py-2.5 text-right font-medium">≤1.2</th>
            <th className="px-2 py-2.5 text-right font-medium">
              {copy.colNotReady}
            </th>
            {extraColHeader && (
              <th className="py-2.5 pl-3 text-right font-medium">
                {extraColHeader}
              </th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-border/50">
          {rows.map((row) => (
            <tr key={row.key}>
              <td className="py-3 pr-4">
                <span className="font-medium text-foreground">{row.label}</span>
                {row.note && (
                  <span className="block text-xs text-muted-foreground">
                    {row.note}
                  </span>
                )}
              </td>
              <td className="whitespace-nowrap px-2 py-3 text-right font-mono text-xs tabular-nums text-muted-foreground">
                {row.bucket.reachable}
              </td>
              <td className="px-3 py-3">
                <InlineStackedBar
                  label={row.label}
                  hybridPct={row.bucket.hybrid_pqc_pct}
                  classicalPct={row.bucket.classical_tls13_pct}
                  legacyPct={row.bucket.legacy_tls_pct}
                />
              </td>
              <td className="whitespace-nowrap px-2 py-3 text-right font-mono text-xs tabular-nums text-[oklch(0.696_0.17_162.48)]">
                {formatDecimalPct(row.bucket.hybrid_pqc_pct, locale)}
              </td>
              <td className="whitespace-nowrap px-2 py-3 text-right font-mono text-xs tabular-nums text-destructive">
                {formatDecimalPct(row.bucket.legacy_tls_pct, locale)}
              </td>
              <td className="whitespace-nowrap px-2 py-3 text-right font-mono text-xs font-semibold tabular-nums text-foreground">
                {formatDecimalPct(row.bucket.not_pqc_ready_pct, locale)}
                {typeof row.moePct === "number" && row.moePct > 0 && (
                  <span className="ml-1 font-normal text-[10px] text-muted-foreground">
                    ±{row.moePct.toFixed(1)}
                  </span>
                )}
              </td>
              {extraColHeader && (
                <td className="whitespace-nowrap py-3 pl-3 text-right font-mono text-xs font-semibold tabular-nums text-destructive">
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

function RegionalPqcReportPage() {
  const { region } = Route.useLoaderData();
  const search = Route.useSearch();
  const initialLocale: PqcLocale =
    search.lang && region.locales.includes(search.lang)
      ? search.lang
      : region.defaultLocale;

  const [locale, setLocale] = useState<PqcLocale>(initialLocale);
  const [copiedCitation, setCopiedCitation] = useState(false);

  const copy = REGIONAL_UI_COPY[locale] ?? REGIONAL_UI_COPY.en;
  const displayName = getRegionDisplayName(region, locale);
  const regulatoryAnchor =
    region.regulatoryAnchor[locale] ??
    region.regulatoryAnchor[region.defaultLocale] ??
    region.regulatoryAnchor.en ??
    "";
  const localAngle =
    region.localAngle[locale] ??
    region.localAngle[region.defaultLocale] ??
    region.localAngle.en ??
    "";

  const hp = region.summary;
  const op = region.operationalSummary;
  const sm = region.samplingMetadata;
  const isProbability = sm.samplingMethod === "stratified_probability";
  const hpCi = isProbability
    ? computeConfidence95(
        hp.hybrid_pqc,
        hp.reachable,
        sm.frameSizeN || region.samplingFrame.estimatedFirmsInScope,
      )
    : null;
  const opCi =
    isProbability && op
      ? computeConfidence95(op.hybrid_pqc, op.reachable)
      : null;
  const projectedMoe = computeProjectedTargetMoe95(
    region.samplingFrame.targetSampleSize,
    region.samplingFrame.estimatedFirmsInScope,
  );

  const activeCharts =
    region.charts[locale] ??
    region.charts[region.defaultLocale] ??
    region.charts.en;
  const scanDate = region.scannedAtUtc.slice(0, 10);

  const headline = op
    ? locale === "sv"
      ? `${formatPct(op.not_pqc_ready_pct, "sv")} av operativa system i ${displayName} saknar kvantsäker TLS`
      : locale === "de"
        ? `${formatPct(op.not_pqc_ready_pct, "de")} der operativen Systeme in ${displayName} ohne Post-Quanten-TLS`
        : `${formatPct(op.not_pqc_ready_pct, "en")} of ${displayName} operational systems lack post-quantum TLS`
    : locale === "sv"
      ? `${formatPct(hp.not_pqc_ready_pct, "sv")} av granskade organisationer i ${displayName} saknar kvantsäker TLS`
      : locale === "de"
        ? `${formatPct(hp.not_pqc_ready_pct, "de")} der geprüften Organisationen in ${displayName} ohne Post-Quanten-TLS`
        : `${formatPct(hp.not_pqc_ready_pct, "en")} of sampled ${displayName} organizations lack post-quantum TLS`;

  const moeNoteSv = hpCi ? ` (±${hpCi.moePct.toFixed(1)} pp, 95 % KI)` : "";
  const moeNoteEn = hpCi ? ` (±${hpCi.moePct.toFixed(1)} pp, 95% CI)` : "";
  const moeNoteDe = hpCi ? ` (±${hpCi.moePct.toFixed(1)} pp, 95-%-KI)` : "";

  const citationText = op
    ? locale === "sv"
      ? `Källa: Talva Research (${displayName}, ${scanDate}). ${Math.round(op.not_pqc_ready_pct)} % av ${op.reachable} operativa system och ${Math.round(hp.not_pqc_ready_pct)} % av ${hp.reachable} publika huvudsidor saknar hybrid ML-KEM TLS 1.3${moeNoteSv}. ${SITE_URL}/pqc-index/${region.slug}`
      : `Source: Talva Research (${displayName}, ${scanDate}). ${Math.round(op.not_pqc_ready_pct)}% of ${op.reachable} operational endpoints and ${Math.round(hp.not_pqc_ready_pct)}% of ${hp.reachable} public homepages lack hybrid ML-KEM TLS 1.3${moeNoteEn}. ${SITE_URL}/pqc-index/${region.slug}`
    : locale === "sv"
      ? `Källa: Talva Research (${displayName}, ${scanDate}). ${Math.round(hp.not_pqc_ready_pct)} % av ${hp.reachable} granskade organisationer saknar hybrid ML-KEM TLS 1.3${moeNoteSv}. ${SITE_URL}/pqc-index/${region.slug}`
      : locale === "de"
        ? `Quelle: Talva Research (${displayName}, ${scanDate}). ${Math.round(hp.not_pqc_ready_pct)} % von ${hp.reachable} geprüften Organisationen fehlen hybrides ML-KEM TLS 1.3${moeNoteDe}. ${SITE_URL}/pqc-index/${region.slug}`
        : `Source: Talva Research (${displayName}, ${scanDate}). ${Math.round(hp.not_pqc_ready_pct)}% of ${hp.reachable} sampled organizations lack hybrid ML-KEM TLS 1.3${moeNoteEn}. ${SITE_URL}/pqc-index/${region.slug}`;

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(citationText);
      setCopiedCitation(true);
      setTimeout(() => setCopiedCitation(false), 2500);
    } catch {
      setCopiedCitation(false);
    }
  };

  const otherRegions = pqcRegions.filter((r) => r.slug !== region.slug);

  return (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-6 py-14">
        {/* Top utility row */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
          <Link
            to="/pqc-index"
            className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            {copy.backToIndex}
          </Link>

          {region.locales.length > 1 && (
            <div
              className="flex items-center gap-3"
              role="group"
              aria-label="Report language"
            >
              {region.locales.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setLocale(loc)}
                  aria-pressed={locale === loc}
                  className={
                    locale === loc
                      ? "border-b border-primary pb-0.5 font-medium text-foreground"
                      : "pb-0.5 text-muted-foreground hover:text-foreground"
                  }
                >
                  {LOCALE_NAMES[loc]}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Masthead */}
        <header>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-primary">
            {displayName} · {region.country} ·{" "}
            <time dateTime={region.scannedAtUtc}>{scanDate}</time>
          </p>
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
            {headline}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {localAngle}
          </p>
          {regulatoryAnchor && (
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {locale === "sv" ? (
                <>
                  Passiv TLS 1.3 + ML-KEM-mätning av{" "}
                  <strong className="font-medium text-foreground">
                    {hp.reachable} organisationer
                  </strong>
                  {op ? (
                    <>
                      {" "}
                      samt{" "}
                      <strong className="font-medium text-foreground">
                        {op.reachable} operativa tjänster
                      </strong>{" "}
                      (fördelade på {op.orgs_with_operational} organisationer)
                    </>
                  ) : null}{" "}
                  efter {regulatoryAnchor}.
                </>
              ) : locale === "de" ? (
                <>
                  Passiver TLS-1.3- &amp; ML-KEM-Audit von{" "}
                  <strong className="font-medium text-foreground">
                    {hp.reachable} Organisationen
                  </strong>
                  {op ? (
                    <>
                      {" "}
                      und{" "}
                      <strong className="font-medium text-foreground">
                        {op.reachable} operativen Endpunkten
                      </strong>{" "}
                      (bei {op.orgs_with_operational} Organisationen)
                    </>
                  ) : null}{" "}
                  nach {regulatoryAnchor}.
                </>
              ) : (
                <>
                  Passive TLS 1.3 + ML-KEM measurement across{" "}
                  <strong className="font-medium text-foreground">
                    {hp.reachable} organizations
                  </strong>
                  {op ? (
                    <>
                      {" "}
                      and{" "}
                      <strong className="font-medium text-foreground">
                        {op.reachable} operational endpoints
                      </strong>{" "}
                      (across {op.orgs_with_operational} organizations)
                    </>
                  ) : null}{" "}
                  following {regulatoryAnchor}.
                </>
              )}
            </p>
          )}
        </header>

        {/* Key Figures Hairline Strip */}
        <dl className="my-8 grid grid-cols-2 gap-6 border-y border-border/60 py-6 sm:grid-cols-4">
          {op ? (
            <>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {copy.kpiOpsNotReady}
                </dt>
                <dd className="mt-1.5 font-display text-3xl font-bold tabular-nums text-destructive">
                  {formatPct(op.not_pqc_ready_pct, locale)}
                </dd>
                <dd className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                  n={op.reachable}
                  {opCi ? ` (±${opCi.moePct.toFixed(1)} pp)` : ""}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {copy.kpiHpNotReady}
                </dt>
                <dd className="mt-1.5 font-display text-3xl font-bold tabular-nums text-foreground">
                  {formatPct(hp.not_pqc_ready_pct, locale)}
                </dd>
                <dd className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                  n={hp.reachable}
                  {hpCi ? ` (±${hpCi.moePct.toFixed(1)} pp)` : ""}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {copy.kpiHpReady}
                </dt>
                <dd className="mt-1.5 font-display text-3xl font-bold tabular-nums text-[oklch(0.696_0.17_162.48)]">
                  {formatPct(hp.hybrid_pqc_pct, locale)}
                </dd>
                <dd className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                  {hp.hybrid_pqc} / {hp.reachable}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {copy.kpiLegacyTls}
                </dt>
                <dd className="mt-1.5 font-display text-3xl font-bold tabular-nums text-destructive">
                  {formatPct(op.legacy_tls_pct, locale)}
                </dd>
                <dd className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                  {op.legacy_tls} / {op.reachable} ops
                </dd>
              </div>
            </>
          ) : (
            <>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {copy.kpiHpNotReady}
                </dt>
                <dd className="mt-1.5 font-display text-3xl font-bold tabular-nums text-foreground">
                  {formatPct(hp.not_pqc_ready_pct, locale)}
                </dd>
                <dd className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                  n={hp.reachable}
                  {hpCi ? ` (±${hpCi.moePct.toFixed(1)} pp)` : ""}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {copy.kpiHpReady}
                </dt>
                <dd className="mt-1.5 font-display text-3xl font-bold tabular-nums text-[oklch(0.696_0.17_162.48)]">
                  {formatPct(hp.hybrid_pqc_pct, locale)}
                </dd>
                <dd className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                  {hp.hybrid_pqc} / {hp.reachable}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {copy.legendClassical}
                </dt>
                <dd className="mt-1.5 font-display text-3xl font-bold tabular-nums text-[oklch(0.82_0.15_85)]">
                  {formatPct(hp.classical_tls13_pct, locale)}
                </dd>
                <dd className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                  {hp.classical_tls13} / {hp.reachable}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {copy.kpiLegacyTls}
                </dt>
                <dd className="mt-1.5 font-display text-3xl font-bold tabular-nums text-destructive">
                  {formatPct(hp.legacy_tls_pct, locale)}
                </dd>
                <dd className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                  {hp.legacy_tls} / {hp.reachable}
                </dd>
              </div>
            </>
          )}
        </dl>

        {/* Single shared legend for all data tables */}
        <div className="mb-8">
          <ReadinessLegend locale={locale} />
        </div>

        {/* 1. Front door vs operational systems */}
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
                  note:
                    locale === "sv"
                      ? `${op.orgs_with_operational} organisationer med verifierade operativa subdomäner`
                      : locale === "de"
                        ? `${op.orgs_with_operational} Organisationen mit verifizierten operativen Subdomains`
                        : `${op.orgs_with_operational} organizations with verified operational subdomains`,
                  bucket: op,
                  moePct: opCi?.moePct,
                },
              ]}
            />
          </section>
        )}

        {/* 2. Organization Size Tiers */}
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
              rows={region.tiers.map((t) => ({
                key: t.tier,
                label: TIER_LABELS[locale]?.[t.tier] ?? t.tier,
                bucket: t,
                extraCol: t.operational
                  ? `${formatDecimalPct(t.operational.not_pqc_ready_pct, locale)} (n=${t.operational.reachable})`
                  : "—",
              }))}
            />
          </section>
        )}

        {/* 3. Operational Endpoint Categories */}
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
              rows={region.operationalCategories.map((cat) => ({
                key: cat.category,
                label:
                  OP_CATEGORY_LABELS[locale]?.[cat.category] ?? cat.category,
                bucket: cat,
              }))}
            />
          </section>
        )}

        {/* 4. Sector Breakdown */}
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
            rows={region.sectors.map((sec) => ({
              key: sec.sector,
              label: SECTOR_LABELS[locale]?.[sec.sector] ?? sec.sector,
              bucket: sec,
              extraCol: sec.operational
                ? `${formatDecimalPct(sec.operational.not_pqc_ready_pct, locale)} (n=${sec.operational.reachable})`
                : undefined,
            }))}
          />
        </section>

        {/* 5. Publication-Ready Press Graphic */}
        <section className="mb-12" aria-labelledby="press-charts-heading">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h2
                id="press-charts-heading"
                className="text-lg font-semibold text-foreground"
              >
                {copy.pressChartsTitle}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {copy.pressChartsDesc}
              </p>
            </div>
            {region.locales.length > 1 && (
              <div className="flex items-center gap-2 font-mono text-xs">
                {region.locales.map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setLocale(loc)}
                    className={
                      locale === loc
                        ? "border-b border-primary pb-0.5 uppercase text-foreground"
                        : "pb-0.5 uppercase text-muted-foreground hover:text-foreground"
                    }
                  >
                    {loc}
                  </button>
                ))}
              </div>
            )}
          </div>

          {activeCharts?.svg && (
            <figure className="overflow-hidden rounded-lg border border-border/70 bg-white p-1.5">
              <img
                src={activeCharts.svg}
                alt={`${displayName} Post-Quantum Readiness chart (${LOCALE_NAMES[locale]})`}
                className="h-auto w-full"
                loading="lazy"
              />
            </figure>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs">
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
            <button
              type="button"
              onClick={handleCopyCitation}
              className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
            >
              {copiedCitation ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-[oklch(0.696_0.17_162.48)]"
                    aria-hidden
                  />
                  {copy.copiedCitation}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden />
                  {copy.copyCitation}
                </>
              )}
            </button>
          </div>

          <p className="mt-3 border-l-2 border-border pl-3 font-mono text-xs leading-relaxed text-muted-foreground">
            {citationText}
          </p>
        </section>

        {/* 6. Methodology & Margin of Error */}
        <section
          className="mb-12 border-t border-border/60 pt-8"
          aria-labelledby="methodology-panel-heading"
        >
          <h2
            id="methodology-panel-heading"
            className="mb-4 text-lg font-semibold text-foreground"
          >
            {copy.methodologyTitle}
          </h2>

          <dl className="divide-y divide-border/50 border-y border-border/60 text-sm">
            <div className="grid gap-1 py-2.5 sm:grid-cols-3">
              <dt className="text-muted-foreground">Sampling design</dt>
              <dd className="font-mono text-xs text-foreground sm:col-span-2">
                {isProbability
                  ? `Stratified probability sample (frame N = ${sm.frameSizeN}, sampled n = ${sm.sampledN}, resolved ${sm.domainsResolved})`
                  : `Exploratory regional snapshot (n = ${hp.reachable} curated organizations — observed counts only, no SRS MoE applied)`}
              </dd>
            </div>
            <div className="grid gap-1 py-2.5 sm:grid-cols-3">
              <dt className="text-muted-foreground">
                Organizations (homepages)
              </dt>
              <dd className="font-mono text-xs text-foreground sm:col-span-2">
                n = {hp.reachable}
                {hpCi
                  ? ` · 95% CI [${hpCi.lowerPct.toFixed(1)}%, ${hpCi.upperPct.toFixed(1)}%] · MoE ±${hpCi.moePct.toFixed(1)} pp (FPC ${hpCi.fpc.toFixed(3)})`
                  : " reachable"}
              </dd>
            </div>
            {op && (
              <div className="grid gap-1 py-2.5 sm:grid-cols-3">
                <dt className="text-muted-foreground">Operational endpoints</dt>
                <dd className="font-mono text-xs text-foreground sm:col-span-2">
                  n = {op.reachable} across {op.orgs_with_operational}{" "}
                  organizations
                  {opCi ? ` · MoE ±${opCi.moePct.toFixed(1)} pp` : ""}
                  {sm.orgLevelOperationalNotReadyPct !== null
                    ? ` · ${sm.orgLevelOperationalNotReadyPct.toFixed(1)}% of orgs have ≥1 non-PQC operational host`
                    : ""}
                </dd>
              </div>
            )}
            {sm.cohortFingerprint && (
              <div className="grid gap-1 py-2.5 sm:grid-cols-3">
                <dt className="text-muted-foreground">
                  Repeatability fingerprint
                </dt>
                <dd className="font-mono text-xs text-foreground sm:col-span-2">
                  sha256:{sm.cohortFingerprint} (private registry IDs stored
                  off-site for longitudinal wave re-scans)
                </dd>
              </div>
            )}
            <div className="grid gap-1 py-2.5 sm:grid-cols-3">
              <dt className="text-muted-foreground">Scaling benchmark</dt>
              <dd className="font-mono text-xs text-foreground sm:col-span-2">
                Target {region.samplingFrame.targetRule} (projected 95% MoE ±
                {projectedMoe.toFixed(1)} pp once probability-sampled)
              </dd>
            </div>
            <div className="grid gap-1 py-2.5 sm:grid-cols-3">
              <dt className="text-muted-foreground">
                Probe engine &amp; groups
              </dt>
              <dd className="break-all font-mono text-xs text-foreground sm:col-span-2">
                {(
                  region.opensslVersion.split("(")[0] ?? region.opensslVersion
                ).trim()}{" "}
                · {region.probeGroups}
              </dd>
            </div>
          </dl>

          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            {copy.editorialGuardrail}
          </p>
        </section>

        {/* 7. Other regions (quiet inline index) */}
        <footer className="border-t border-border/60 pt-6">
          <p className="mb-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            {locale === "sv"
              ? "Andra regioner"
              : locale === "de"
                ? "Weitere Regionen"
                : "Other regions"}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {otherRegions.map((other, idx) => (
              <span key={other.slug}>
                {idx > 0 && " · "}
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
        </footer>
      </article>
    </SiteLayout>
  );
}
