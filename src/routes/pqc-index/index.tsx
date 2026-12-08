import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Breadcrumbs } from "@/components/content";
import {
  InlineStackedBar,
  ReadinessLegend,
} from "@/components/pqc/ReadinessBar";
import { RegionRequestPicker } from "@/components/pqc/RegionRequestPicker";
import {
  pqcGlobalStats,
  pqcRegions,
  type PqcRegionRecord,
} from "@/content/pqc-index";
import { SITE_URL } from "@/content/site";
import {
  computeConfidence95,
  computeProjectedTargetMoe95,
} from "@/lib/pqc-stats";
import { breadcrumbLd, pageHead } from "@/lib/seo";

const datasetLd = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  name: "Talva Post-Quantum Readiness Index",
  description:
    "Aggregate passive OpenSSL 4.1 TLS 1.3 + ML-KEM readiness measurements across European and US regions, comparing public homepages against operational endpoints (portals, APIs, login, VPN, webmail).",
  url: `${SITE_URL}/pqc-index`,
  creator: { "@id": `${SITE_URL}/#organization` },
  dateModified: pqcGlobalStats.latestScanIso,
  isAccessibleForFree: true,
  measurementTechnique:
    "Passive TLS 1.3 + hybrid ML-KEM (X25519MLKEM768 / SecP256r1MLKEM768 / SecP384r1MLKEM1024) ClientHello probing with wildcard DNS filtering.",
};

export const Route = createFileRoute("/pqc-index/")({
  head: () =>
    pageHead({
      title:
        "Post-Quantum Readiness Index — Regional TLS & ML-KEM Data | Talva",
      description:
        "Aggregate passive TLS 1.3 + ML-KEM readiness data across European and US regions, with linkable regional reports, 95% confidence intervals, and press-ready SV/EN/DE charts.",
      path: "/pqc-index",
      jsonLd: [
        datasetLd,
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Post-Quantum Readiness Index", path: "/pqc-index" },
        ]),
      ],
    }),
  component: PqcIndexPage,
});

type ContinentFilter = "all" | "europe" | "north-america";

function PqcIndexPage() {
  const [continent, setContinent] = useState<ContinentFilter>("all");
  const [query, setQuery] = useState("");

  const europeCount = useMemo(
    () => pqcRegions.filter((r) => r.continent === "europe").length,
    [],
  );
  const usCount = useMemo(
    () => pqcRegions.filter((r) => r.continent === "north-america").length,
    [],
  );

  const visibleRegions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...pqcRegions]
      .filter((r) => continent === "all" || r.continent === continent)
      .filter(
        (r) =>
          !q ||
          r.displayNameEn.toLowerCase().includes(q) ||
          r.displayName.toLowerCase().includes(q) ||
          r.country.toLowerCase().includes(q) ||
          r.slug.includes(q),
      )
      .sort((a: PqcRegionRecord, b: PqcRegionRecord) => {
        if (a.hasDualLayer !== b.hasDualLayer) return a.hasDualLayer ? -1 : 1;
        return b.combinedSummary.reachable - a.combinedSummary.reachable;
      });
  }, [continent, query]);

  const latestDate = pqcGlobalStats.latestScanIso.slice(0, 10);

  return (
    <SiteLayout>
      <div className="mx-auto max-w-4xl px-6 py-14">
        <Breadcrumbs
          items={[
            { name: "Home", to: "/" },
            { name: "Post-Quantum Readiness Index" },
          ]}
        />

        {/* Editorial masthead */}
        <header className="border-b border-border/60 pb-8">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-primary">
            Talva Research · Regional Dataset
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Post-Quantum Readiness Index
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Aggregate passive OpenSSL 4.1 TLS 1.3 + ML-KEM measurements across
            regional public homepages and operational endpoints (portals, APIs,
            login/SSO, VPN, and webmail). Every region has a permanent linkable
            report with localized press graphics and 95% confidence intervals.
          </p>
          <p className="mt-4 font-mono text-xs text-muted-foreground">
            Updated{" "}
            <time dateTime={pqcGlobalStats.latestScanIso}>{latestDate}</time> ·{" "}
            {pqcGlobalStats.totalRegions} regions ·{" "}
            {pqcGlobalStats.totalHomepages} organizations ·{" "}
            {pqcGlobalStats.totalEndpoints} endpoints · Aggregate data only
          </p>
        </header>

        {/* Filter bar + legend */}
        <section className="py-8" aria-labelledby="regions-heading">
          <h2 id="regions-heading" className="sr-only">
            Regional reports
          </h2>

          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div
              className="flex items-center gap-4 text-sm"
              role="group"
              aria-label="Filter by region group"
            >
              {(
                [
                  { id: "all", label: `All (${pqcRegions.length})` },
                  { id: "europe", label: `Europe (${europeCount})` },
                  { id: "north-america", label: `United States (${usCount})` },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setContinent(item.id)}
                  aria-pressed={continent === item.id}
                  className={
                    continent === item.id
                      ? "border-b-2 border-primary pb-1 font-medium text-foreground"
                      : "border-b-2 border-transparent pb-1 text-muted-foreground transition-colors hover:text-foreground"
                  }
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="w-full sm:w-56">
              <label htmlFor="pqc-region-filter" className="sr-only">
                Filter regions
              </label>
              <input
                id="pqc-region-filter"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter regions…"
                className="w-full border-b border-border/70 bg-transparent px-1 py-1 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="mb-5">
            <ReadinessLegend />
          </div>

          {/* Primary Editorial Data Table */}
          <div className="overflow-x-auto border-y border-border/60">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border/60 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="py-3 pr-4 font-medium">Region</th>
                  <th className="px-3 py-3 text-right font-medium">
                    Sample (n)
                  </th>
                  <th className="px-4 py-3 font-medium">TLS / ML-KEM Split</th>
                  <th className="px-3 py-3 text-right font-medium">
                    Not PQC-ready
                  </th>
                  <th className="py-3 pl-4 text-right font-medium">
                    Press charts
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {visibleRegions.map((region) => {
                  const hp = region.summary;
                  const op = region.operationalSummary;
                  const isProbability =
                    region.samplingMetadata.samplingMethod ===
                    "stratified_probability";
                  const hpCi = isProbability
                    ? computeConfidence95(
                        hp.hybrid_pqc,
                        hp.reachable,
                        region.samplingMetadata.frameSizeN ||
                          region.samplingFrame.estimatedFirmsInScope,
                      )
                    : null;
                  const opCi =
                    isProbability && op
                      ? computeConfidence95(op.hybrid_pqc, op.reachable)
                      : null;
                  const primaryChart =
                    region.charts[region.defaultLocale] ?? region.charts.en;

                  return (
                    <tr
                      key={region.slug}
                      className="align-top transition-colors hover:bg-card/40"
                    >
                      <td className="py-4 pr-4">
                        <Link
                          to="/pqc-index/$region"
                          params={{ region: region.slug }}
                          className="font-medium text-foreground hover:text-primary hover:underline"
                        >
                          {region.displayNameEn}
                        </Link>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {region.country}
                          {isProbability
                            ? " · Stratified sample"
                            : " · Exploratory snapshot"}
                        </p>
                      </td>

                      <td className="px-3 py-4 text-right font-mono text-xs tabular-nums text-muted-foreground">
                        {op ? (
                          <div className="space-y-2">
                            <div className="text-foreground">
                              {op.reachable}{" "}
                              <span className="text-muted-foreground">ops</span>
                            </div>
                            <div>
                              {hp.reachable}{" "}
                              <span className="text-muted-foreground">
                                orgs
                              </span>
                            </div>
                          </div>
                        ) : (
                          <span className="text-foreground">
                            {hp.reachable}
                          </span>
                        )}
                      </td>

                      <td className="w-52 px-4 py-4">
                        {op ? (
                          <div className="space-y-2.5">
                            <div>
                              <InlineStackedBar
                                label={`${region.displayNameEn} operational systems`}
                                hybridPct={op.hybrid_pqc_pct}
                                classicalPct={op.classical_tls13_pct}
                                legacyPct={op.legacy_tls_pct}
                              />
                              <p className="mt-1 font-mono text-[10px] text-muted-foreground">
                                Operational
                              </p>
                            </div>
                            <div>
                              <InlineStackedBar
                                label={`${region.displayNameEn} public homepages`}
                                hybridPct={hp.hybrid_pqc_pct}
                                classicalPct={hp.classical_tls13_pct}
                                legacyPct={hp.legacy_tls_pct}
                              />
                              <p className="mt-1 font-mono text-[10px] text-muted-foreground">
                                Homepages
                              </p>
                            </div>
                          </div>
                        ) : (
                          <div>
                            <InlineStackedBar
                              label={`${region.displayNameEn} public homepages`}
                              hybridPct={hp.hybrid_pqc_pct}
                              classicalPct={hp.classical_tls13_pct}
                              legacyPct={hp.legacy_tls_pct}
                            />
                            <p className="mt-1 font-mono text-[10px] text-muted-foreground">
                              {hp.hybrid_pqc_pct.toFixed(0)}% ML-KEM ·{" "}
                              {hp.classical_tls13_pct.toFixed(0)}% TLS 1.3 ·{" "}
                              {hp.legacy_tls_pct.toFixed(0)}% ≤1.2
                            </p>
                          </div>
                        )}
                      </td>

                      <td className="px-3 py-4 text-right font-mono text-xs tabular-nums">
                        {op ? (
                          <div className="space-y-2">
                            <div>
                              <span className="font-semibold text-destructive">
                                {op.not_pqc_ready_pct.toFixed(1)}%
                              </span>
                              {opCi && (
                                <span className="ml-1 text-[10px] text-muted-foreground">
                                  ±{opCi.moePct.toFixed(1)}
                                </span>
                              )}
                            </div>
                            <div>
                              <span className="text-foreground">
                                {hp.not_pqc_ready_pct.toFixed(1)}%
                              </span>
                              {hpCi && (
                                <span className="ml-1 text-[10px] text-muted-foreground">
                                  ±{hpCi.moePct.toFixed(1)}
                                </span>
                              )}
                            </div>
                          </div>
                        ) : (
                          <div>
                            <span className="font-semibold text-foreground">
                              {hp.not_pqc_ready_pct.toFixed(1)}%
                            </span>
                            {hpCi && (
                              <span className="ml-1 text-[10px] text-muted-foreground">
                                ±{hpCi.moePct.toFixed(1)}
                              </span>
                            )}
                          </div>
                        )}
                      </td>

                      <td className="py-4 pl-4 text-right font-mono text-xs">
                        <div className="inline-flex items-center justify-end gap-2">
                          {region.locales.map((loc) => (
                            <Link
                              key={loc}
                              to="/pqc-index/$region"
                              params={{ region: region.slug }}
                              search={{ lang: loc }}
                              className="uppercase text-muted-foreground hover:text-primary hover:underline"
                            >
                              {loc}
                            </Link>
                          ))}
                          {primaryChart?.png && (
                            <a
                              href={primaryChart.png}
                              download
                              title={`Download ${region.displayNameEn} 2x PNG`}
                              aria-label={`Download ${region.displayNameEn} PNG chart`}
                              className="inline-flex items-center text-muted-foreground hover:text-primary"
                            >
                              <Download className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {visibleRegions.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-8 text-center text-sm text-muted-foreground"
                    >
                      No matching regions.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Canonical Region Coverage Explorer & Report Request Picker */}
        <RegionRequestPicker />

        {/* Concise Methodology & Statistical Notes */}
        <section
          className="mt-4 border-t border-border/60 pt-8"
          aria-labelledby="methodology-heading"
        >
          <h2
            id="methodology-heading"
            className="text-lg font-semibold text-foreground"
          >
            Methodology &amp; statistical precision
          </h2>
          <dl className="mt-4 grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Passive TLS 1.3 + ML-KEM probe
              </dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">
                Standard OpenSSL 4.1 ClientHello advertising{" "}
                <code className="font-mono text-xs text-foreground">
                  X25519MLKEM768
                </code>
                ,{" "}
                <code className="font-mono text-xs text-foreground">
                  SecP256r1MLKEM768
                </code>
                , and{" "}
                <code className="font-mono text-xs text-foreground">
                  SecP384r1MLKEM1024
                </code>{" "}
                alongside classical groups. Operational subdomains are checked
                only after a wildcard DNS canary passes.
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Sampling design &amp; repeatability
              </dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">
                Margins of error (±pp) are reported exclusively for{" "}
                <strong className="font-medium text-foreground">
                  stratified probability samples
                </strong>{" "}
                drawn deterministically from official registries (scaling to{" "}
                <strong className="font-medium text-foreground">n = 500</strong>{" "}
                ~±{computeProjectedTargetMoe95(500, 3500).toFixed(1)} pp or 50%
                of local firms). Exploratory snapshots report observed counts
                only. Private registry IDs are stored locally with a public
                SHA-256 cohort fingerprint for wave-to-wave repeatability.
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Editorial &amp; privacy guardrail
              </dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">
                All published data is strictly aggregate—individual
                organizations are never named. Findings measure transport
                readiness against harvest-now, decrypt-later exposure ahead of
                2027–2030 transitions and do not imply active compromise.
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Editorial reuse
              </dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">
                Journalists and researchers may link directly to any regional
                URL and republish the SV/EN/DE SVG or 2x PNG graphics with
                attribution to Talva Research.
              </dd>
            </div>
          </dl>

          <p className="mt-8 border-t border-border/50 pt-6 text-xs text-muted-foreground">
            Published by{" "}
            <Link to="/platform" className="text-primary hover:underline">
              Talva
            </Link>{" "}
            (Malmö, Sweden). Every regional dataset is reproducible from passive
            TLS probes.
          </p>
        </section>
      </div>
    </SiteLayout>
  );
}
