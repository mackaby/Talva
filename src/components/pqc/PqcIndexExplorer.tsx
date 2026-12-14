import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Plus,
  Search,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  InlineStackedBar,
  ReadinessLegend,
} from "@/components/pqc/ReadinessBar";
import type { PqcRegionRecord } from "@/content/pqc-index";
import {
  buildPqcExplorerCsv,
  filterAndSortPqcRegions,
  getPqcLayerBucket,
  paginatePqcRegions,
  summarizePqcRegions,
  type PqcContinentFilter,
  type PqcLayer,
  type PqcSampleFilter,
  type PqcSort,
} from "@/lib/pqc-explorer";
import {
  isWeightedResult,
  observedPct,
  observedShares,
  publishedEstimate,
} from "@/lib/pqc-stats";

const number = new Intl.NumberFormat("en-US");
const MAX_COMPARISONS = 3;

const continentLabels: Record<PqcContinentFilter, string> = {
  all: "All parts of the world",
  europe: "Europe",
  "north-america": "North America",
  other: "Other regions",
};

export function PqcIndexExplorer({
  regions,
  layer,
  onLayerChange,
  onRequest,
}: {
  regions: PqcRegionRecord[];
  layer: PqcLayer;
  onLayerChange: (layer: PqcLayer) => void;
  onRequest: () => void;
}) {
  const [query, setQuery] = useState("");
  const [continent, setContinent] = useState<PqcContinentFilter>("all");
  const [country, setCountry] = useState("all");
  const [sample, setSample] = useState<PqcSampleFilter>("all");
  const [sort, setSort] = useState<PqcSort>("readiness-desc");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);
  const [compared, setCompared] = useState<string[]>([]);

  const countries = useMemo(
    () => [...new Set(regions.map((region) => region.country))].sort(),
    [regions],
  );

  const filteredRegions = useMemo(
    () =>
      filterAndSortPqcRegions(regions, {
        query,
        continent,
        country,
        sample,
        layer,
        sort,
      }),
    [regions, query, continent, country, sample, layer, sort],
  );
  const pagination = paginatePqcRegions(filteredRegions, page, pageSize);
  const summary = useMemo(
    () => summarizePqcRegions(filteredRegions, layer),
    [filteredRegions, layer],
  );
  const covering =
    summary?.counted.size === 1
      ? summary.counted.values().next().value
      : undefined;
  const weightedBucket =
    covering && isWeightedResult(covering, layer === "operational")
      ? getPqcLayerBucket(covering, layer)
      : null;
  const samplePct = summary?.systems
    ? observedPct(summary.ready, summary.systems).toFixed(1) + "%"
    : "—";
  const comparedRegions = compared
    .map((slug) => regions.find((region) => region.slug === slug))
    .filter((region): region is PqcRegionRecord => Boolean(region));

  const resetPage = () => setPage(1);
  const resetFilters = () => {
    setQuery("");
    setContinent("all");
    setCountry("all");
    setSample("all");
    setSort("readiness-desc");
    resetPage();
  };

  const toggleCompared = (slug: string) => {
    setCompared((current) => {
      if (current.includes(slug))
        return current.filter((item) => item !== slug);
      if (current.length >= MAX_COMPARISONS) return current;
      return [...current, slug];
    });
  };

  const exportCsv = () => {
    const blob = new Blob([buildPqcExplorerCsv(filteredRegions, layer)], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `talva-pqc-index-${layer}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="py-10" aria-labelledby="explorer-heading">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
            Interactive explorer
          </p>
          <h2
            id="explorer-heading"
            className="mt-2 text-2xl font-semibold text-foreground"
          >
            Compare regional deployment
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            PQC-ready means a reachable system negotiated hybrid TLS 1.3 +
            ML-KEM. Switch system types, filter the index, and select up to
            three regions to compare.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={onRequest}>
            Request a region
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={exportCsv}
            disabled={!filteredRegions.length}
          >
            <Download aria-hidden />
            Export filtered CSV
          </Button>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-2 overflow-hidden rounded-xl border border-border/70 bg-card/30 lg:grid-cols-4">
        <SummaryCell
          label="Regions in view"
          value={number.format(filteredRegions.length)}
        />
        <SummaryCell
          label={
            layer === "homepages"
              ? "Reachable homepages"
              : "Operational systems"
          }
          value={summary ? number.format(summary.systems) : "—"}
        />
        <SummaryCell
          label={
            weightedBucket
              ? "PQC-ready in sample (" + samplePct + ")"
              : "PQC-ready in sample"
          }
          value={summary ? number.format(summary.ready) : "—"}
        />
        <SummaryCell
          label={
            weightedBucket
              ? "Weighted PQC-ready share"
              : "Sample PQC-ready share"
          }
          value={
            weightedBucket
              ? weightedBucket.hybrid_pqc_pct.toFixed(1) + "%"
              : samplePct
          }
          accent
        />
      </div>

      {!summary || filteredRegions.length > summary.counted.size ? (
        <p
          className="mt-2 text-xs leading-relaxed text-muted-foreground"
          role="status"
        >
          {!summary ? (
            "Some regions overlap. A combined sample total is unavailable for this selection."
          ) : covering ? (
            <>
              Totals use the {covering.displayNameEn} report. It already
              includes the smaller regions shown below.
            </>
          ) : (
            "Each area counts once. Totals exclude smaller regions already covered by a larger report in this selection."
          )}
        </p>
      ) : null}
      <div className="mt-6 rounded-xl border border-border/70 bg-card/20">
        <div className="flex flex-col gap-4 border-b border-border/60 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="inline-flex w-fit rounded-lg border border-border/70 bg-background p-1"
            role="group"
            aria-label="System type"
          >
            {(
              [
                ["homepages", "Public homepages"],
                ["operational", "Operational systems"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={layer === value}
                onClick={() => {
                  onLayerChange(value);
                  resetPage();
                }}
                className={`rounded-md px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  layer === value
                    ? "bg-secondary text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="font-mono text-[11px] text-muted-foreground">
            Sample counts include only systems that responded.
          </p>
        </div>

        <div className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-[minmax(220px,1.5fr)_1fr_1fr_1fr]">
          <label className="relative block">
            <span className="sr-only">
              Search regions, countries, or geographic codes
            </span>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                resetPage();
              }}
              placeholder="Search region, country, or code…"
              className="h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </label>
          <FilterSelect
            label="Part of the world"
            value={continent}
            onChange={(value) => {
              setContinent(value as PqcContinentFilter);
              resetPage();
            }}
            options={(Object.keys(continentLabels) as PqcContinentFilter[]).map(
              (value) => ({
                value,
                label: continentLabels[value],
              }),
            )}
          />
          <FilterSelect
            label="Country"
            value={country}
            onChange={(value) => {
              setCountry(value);
              resetPage();
            }}
            options={[
              { value: "all", label: "All countries" },
              ...countries.map((value) => ({ value, label: value })),
            ]}
          />
          <FilterSelect
            label="Sampling method"
            value={sample}
            onChange={(value) => {
              setSample(value as PqcSampleFilter);
              resetPage();
            }}
            options={[
              { value: "all", label: "All sampling methods" },
              { value: "stratified_probability", label: "Stratified samples" },
              { value: "exploratory_snapshot", label: "Exploratory snapshots" },
            ]}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/50 px-4 py-3">
          <p className="text-xs text-muted-foreground" aria-live="polite">
            {filteredRegions.length === regions.length
              ? `Showing all ${regions.length} published regions`
              : `${filteredRegions.length} of ${regions.length} regions match`}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="rounded text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Reset filters
          </button>
        </div>
      </div>

      {filteredRegions.length > 0 && (
        <div className="mt-6 grid gap-6 rounded-xl border border-border/70 bg-card/20 p-5 lg:grid-cols-[1fr_220px]">
          <div>
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-sm font-semibold text-foreground">
                Share using hybrid ML-KEM
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                First {Math.min(5, filteredRegions.length)} in view
              </span>
            </div>
            <div className="mt-4 space-y-3">
              {filteredRegions.slice(0, 5).map((region) => {
                const bucket = getPqcLayerBucket(region, layer)!;
                return (
                  <div
                    key={region.slug}
                    className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_48px] items-center gap-2 text-xs sm:grid-cols-[220px_1fr_60px] sm:gap-3"
                  >
                    <Link
                      to="/pqc-index/$region"
                      params={{ region: region.slug }}
                      className="truncate font-medium text-foreground hover:text-primary"
                    >
                      {region.displayNameEn}
                    </Link>
                    <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-chart-2 transition-[width] duration-300 motion-reduce:transition-none"
                        style={{ width: `${bucket.hybrid_pqc_pct}%` }}
                      />
                    </div>
                    <span className="text-right font-mono font-medium tabular-nums text-chart-2">
                      {bucket.hybrid_pqc_pct.toFixed(1)}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="border-t border-border/60 pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
            <h3 className="text-sm font-semibold text-foreground">
              How to read it
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Bars show the share using hybrid ML-KEM. Weighted estimates
              account for how organizations were sampled. The 95% confidence
              intervals refer to the share without hybrid ML-KEM.
            </p>
            <div className="mt-4 [&>div]:gap-x-3 [&>div]:text-[10px]">
              <ReadinessLegend />
            </div>
          </div>
        </div>
      )}

      {comparedRegions.length > 0 && (
        <div
          className="mt-6 rounded-xl border border-primary/30 bg-primary/5 p-5"
          aria-labelledby="comparison-heading"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3
                id="comparison-heading"
                className="text-sm font-semibold text-foreground"
              >
                Region comparison
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {comparedRegions.length} of {MAX_COMPARISONS} selected ·{" "}
                {layer === "homepages"
                  ? "Public homepages"
                  : "Operational systems"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCompared([])}
              className="text-xs text-primary hover:underline"
            >
              Clear all
            </button>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {comparedRegions.map((region) => {
              const bucket = getPqcLayerBucket(region, layer);
              if (!bucket) return null;
              const published = publishedEstimate(
                region,
                layer === "operational",
              );
              return (
                <div
                  key={region.slug}
                  className="rounded-lg border border-border/70 bg-background/70 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium text-foreground">
                        {region.displayNameEn}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {region.country}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleCompared(region.slug)}
                      className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      aria-label={`Remove ${region.displayNameEn} from comparison`}
                    >
                      <X className="h-3.5 w-3.5" aria-hidden />
                    </button>
                  </div>
                  <p className="mt-4 text-xs text-muted-foreground">
                    {isWeightedResult(region, layer === "operational")
                      ? "Weighted PQC-ready share"
                      : "PQC-ready in sample"}
                  </p>
                  <p className="mt-1 font-mono text-2xl font-medium text-chart-2">
                    {bucket.hybrid_pqc_pct.toFixed(1)}%
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {number.format(bucket.hybrid_pqc)} of{" "}
                    {number.format(bucket.reachable)} ready in the sample (
                    {observedShares(bucket).hybridPct.toFixed(1)}%)
                  </p>
                  <InlineStackedBar
                    locale="en"
                    className="mt-4 h-2 w-full"
                    label={`${region.displayNameEn} comparison`}
                    hybridPct={bucket.hybrid_pqc_pct}
                    classicalPct={bucket.classical_tls13_pct}
                    legacyPct={bucket.legacy_tls_pct}
                  />
                  <p className="mt-3 text-xs">
                    {bucket.not_pqc_ready_pct.toFixed(1)}% not ready
                  </p>
                  <PublishedInterval estimate={published} />
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-6 overflow-hidden rounded-xl border border-border/70">
        <div className="flex flex-col gap-3 border-b border-border/60 bg-card/30 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-sm font-semibold text-foreground">
            All regional measurements
          </h3>
          <FilterSelect
            label="Sort regions"
            value={sort}
            onChange={(value) => {
              setSort(value as PqcSort);
              resetPage();
            }}
            options={[
              { value: "readiness-desc", label: "Highest PQC-ready share" },
              { value: "readiness-asc", label: "Lowest PQC-ready share" },
              { value: "sample-desc", label: "Largest reachable sample" },
              { value: "name-asc", label: "Region name A–Z" },
            ]}
            className="sm:w-56"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border/60 bg-card/20 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <th className="w-12 px-4 py-3 font-medium">Compare</th>
                <th className="px-3 py-3 font-medium">Region</th>
                <th className="px-3 py-3 text-right font-medium">Sample</th>
                <th className="px-3 py-3 text-right font-medium">PQC-ready</th>
                <th className="w-56 px-4 py-3 font-medium">TLS composition</th>
                <th className="px-3 py-3 text-right font-medium">Not ready</th>
                <th className="w-20 px-4 py-3 text-right font-medium">
                  Report
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {pagination.items.map((region) => {
                const bucket = getPqcLayerBucket(region, layer)!;
                const published = publishedEstimate(
                  region,
                  layer === "operational",
                );
                const observed = observedShares(bucket);
                const isCompared = compared.includes(region.slug);
                const compareDisabled =
                  !isCompared && compared.length >= MAX_COMPARISONS;
                return (
                  <tr
                    key={region.slug}
                    className="transition-colors hover:bg-card/30"
                  >
                    <td className="px-4 py-4">
                      <button
                        type="button"
                        onClick={() => toggleCompared(region.slug)}
                        disabled={compareDisabled}
                        aria-pressed={isCompared}
                        aria-label={`${isCompared ? "Remove" : "Add"} ${region.displayNameEn} ${isCompared ? "from" : "to"} comparison`}
                        title={
                          compareDisabled
                            ? "Remove a region before adding another"
                            : undefined
                        }
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-md border transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${
                          isCompared
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                        }`}
                      >
                        {isCompared ? (
                          <Check className="h-3.5 w-3.5" aria-hidden />
                        ) : (
                          <Plus className="h-3.5 w-3.5" aria-hidden />
                        )}
                      </button>
                    </td>
                    <td className="px-3 py-4">
                      <Link
                        to="/pqc-index/$region"
                        params={{ region: region.slug }}
                        className="font-medium text-foreground hover:text-primary hover:underline"
                      >
                        {region.displayNameEn}
                      </Link>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {region.country} · {region.samplingMetadata.geoCode}
                      </p>
                    </td>
                    <td className="px-3 py-4 text-right font-mono text-xs tabular-nums text-foreground">
                      {number.format(bucket.hybrid_pqc)} of{" "}
                      {number.format(bucket.reachable)}
                      <p className="mt-1 font-sans text-[11px] text-muted-foreground">
                        {observed.hybridPct.toFixed(1)}% ready
                      </p>
                    </td>
                    <td className="px-3 py-4 text-right">
                      <span className="font-mono text-sm font-medium tabular-nums text-chart-2">
                        {bucket.hybrid_pqc_pct.toFixed(1)}%
                      </span>
                      <p className="mt-1 font-mono text-[10px] tabular-nums text-muted-foreground">
                        {isWeightedResult(region, layer === "operational")
                          ? "Weighted"
                          : "Observed"}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <InlineStackedBar
                        locale="en"
                        label={`${region.displayNameEn} ${layer}`}
                        hybridPct={bucket.hybrid_pqc_pct}
                        classicalPct={bucket.classical_tls13_pct}
                        legacyPct={bucket.legacy_tls_pct}
                      />
                      <p className="mt-1.5 font-mono text-[10px] text-muted-foreground">
                        {bucket.classical_tls13_pct.toFixed(1)}% TLS 1.3 ·{" "}
                        {bucket.legacy_tls_pct.toFixed(1)}% legacy
                      </p>
                    </td>
                    <td className="px-3 py-4 text-right">
                      <span className="font-mono text-xs tabular-nums text-foreground">
                        {bucket.not_pqc_ready_pct.toFixed(1)}%
                      </span>
                      <PublishedInterval estimate={published} />
                    </td>
                    <td className="px-4 py-4 text-right">
                      <Link
                        to="/pqc-index/$region"
                        params={{ region: region.slug }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                        aria-label={`Open ${region.displayNameEn} report`}
                      >
                        Open
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredRegions.length === 0 && (
          <div className="px-6 py-14 text-center">
            <p className="font-medium text-foreground">
              No published regions match these filters.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Clear the filters, or use the request form below to suggest a new
              region.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-5"
              onClick={resetFilters}
            >
              Clear filters
            </Button>
          </div>
        )}

        {filteredRegions.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-border/60 bg-card/20 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <label htmlFor="pqc-page-size">Rows per page</label>
              <select
                id="pqc-page-size"
                value={pageSize}
                onChange={(event) => {
                  setPageSize(Number(event.target.value));
                  resetPage();
                }}
                className="h-8 rounded-md border border-input bg-background px-2 text-xs text-foreground focus:border-primary focus:outline-none"
              >
                {[8, 16, 32].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
              <span className="hidden sm:inline">·</span>
              <span>
                {(pagination.page - 1) * pageSize + 1}–
                {Math.min(pagination.page * pageSize, filteredRegions.length)}{" "}
                of {filteredRegions.length}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(pagination.page - 1)}
                disabled={pagination.page === 1}
              >
                <ChevronLeft aria-hidden />
                Previous
              </Button>
              <span className="min-w-20 text-center font-mono text-xs text-muted-foreground">
                {pagination.page} / {pagination.pageCount}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(pagination.page + 1)}
                disabled={pagination.page === pagination.pageCount}
              >
                Next
                <ChevronRight aria-hidden />
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function PublishedInterval({
  estimate,
}: {
  estimate: ReturnType<typeof publishedEstimate>;
}) {
  if (!estimate) return null;
  return (
    <p className="mt-1 whitespace-nowrap text-[11px] tabular-nums text-muted-foreground">
      95% CI {estimate.ci95_lower_pct.toFixed(1)}%–
      {estimate.ci95_upper_pct.toFixed(1)}%
      <span className="block">±{estimate.moe95_pct.toFixed(1)} pp</span>
    </p>
  );
}

function SummaryCell({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="border-b border-r border-border/50 p-4 last:border-r-0 even:border-r-0 lg:border-b-0 lg:even:border-r lg:last:border-r-0">
      <p
        className={`font-mono text-xl font-medium tabular-nums sm:text-2xl ${accent ? "text-chart-2" : "text-foreground"}`}
      >
        {value}
      </p>
      <p className="mt-1 text-[11px] text-muted-foreground">{label}</p>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  className?: string;
}) {
  return (
    <label className={className}>
      <span className="sr-only">{label}</span>
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-ring"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
