import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download, Map } from "lucide-react";
import { ResearchPurpose } from "@/components/pqc/ResearchPurpose";
import { ResearchLayout } from "@/components/pqc/ResearchLayout";
import { pqcGlobalStats, pqcRegions } from "@/content/pqc-index";
import { SITE_URL } from "@/content/site";
import {
  getLatestPqcRelease,
  getPqcReleaseChange,
  TALVA_ABOUT,
  getPqcReleaseFinding,
  pqcReleasePath,
  pqcReleases,
  researchCreatorLd,
  type PqcReleaseRecord,
} from "@/lib/pqc-release";
import { breadcrumbLd, pageHead } from "@/lib/seo";

const latest = pqcRegions.map(getLatestPqcRelease);

// Lead story: the largest probability sample, so the front page leads with the most robust number.
const lead = [...latest].sort((a, b) => {
  const fa = getPqcReleaseFinding(a);
  const fb = getPqcReleaseFinding(b);
  return (
    Number(fb.exploratory === false) - Number(fa.exploratory === false) ||
    fb.sampleSize - fa.sampleSize
  );
})[0];

const groups = [
  { id: "europe", label: "Europe" },
  { id: "north-america", label: "North America" },
  { id: "other", label: "Other regions" },
] as const;

const months = Object.entries(
  pqcReleases.reduce<Record<string, PqcReleaseRecord[]>>((acc, r) => {
    const key = r.releaseDate.slice(0, 7);
    (acc[key] ??= []).push(r);
    return acc;
  }, {}),
).sort(([a], [b]) => b.localeCompare(a));

function monthLabel(key: string) {
  return new Date(`${key}-01T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export const Route = createFileRoute("/research")({
  head: () =>
    pageHead({
      title: "Talva Research — Post-quantum readiness findings and press desk",
      description:
        "Dated, citable findings on post-quantum (TLS 1.3 + ML-KEM) readiness by region, with charts, CSV data, citation text and a press contact for journalists.",
      path: "/research",
      ...(lead ? { image: SITE_URL + lead.shareImage } : {}),
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Talva Research",
          url: `${SITE_URL}/research`,
          creator: researchCreatorLd,
          publisher: { "@id": `${SITE_URL}/#organization` },
          hasPart: latest.map((r) => ({
            "@type": "Dataset",
            name: `${r.region.displayNameEn} Post-Quantum Readiness — ${r.releaseDate}`,
            url: `${SITE_URL}${pqcReleasePath(r, "en")}`,
          })),
        },
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Research", path: "/research" },
        ]),
      ],
    }),
  component: ResearchPage,
});

function RegionalFinding({ release }: { release: PqcReleaseRecord }) {
  const f = getPqcReleaseFinding(release);
  const change = getPqcReleaseChange(release);
  const path = pqcReleasePath(release, "en");
  return (
    <li className="grid items-center gap-x-5 gap-y-2 border-b border-border py-4 sm:grid-cols-[1fr_auto] lg:grid-cols-[1fr_16rem_12rem]">
      <div>
        <a
          href={path}
          className="inline-flex items-center gap-2 text-lg font-semibold"
        >
          {release.region.displayNameEn}{" "}
          <ArrowRight size={16} className="text-primary" aria-hidden />
        </a>
        <p className="mt-1 text-sm text-muted-foreground">
          <time>{release.releaseDate}</time> ·{" "}
          {f.exploratory ? "Exploratory" : "Probability sample"}
        </p>
      </div>
      <div className="text-sm tabular-nums">
        <strong className="mr-2 font-mono text-lg">
          {f.notReadyPct.toFixed(1)}%
        </strong>
        {f.notReadyCount} of {f.sampleSize}{" "}
        {f.layer === "operational" ? "endpoints" : "homepages"}
        {change &&
          change.sameLayer &&
          change.sameSamplingMethod &&
          change.sameCohort && (
            <p className="text-xs text-muted-foreground">
              {change.notReadyPctChange > 0 ? "+" : ""}
              {change.notReadyPctChange.toFixed(1)} pp vs{" "}
              {change.previous.releaseDate}
            </p>
          )}
      </div>
      <div className="flex items-center gap-5 text-sm text-primary lg:justify-end">
        <a
          href={path + "#cite"}
          aria-label={`Cite ${release.region.displayNameEn}`}
        >
          Cite
        </a>
        <a
          href={release.csvPath}
          download
          aria-label={`Download ${release.region.displayNameEn} CSV`}
        >
          CSV
        </a>
        <a
          href={release.shareImage}
          download
          aria-label={`Download ${release.region.displayNameEn} graphic`}
        >
          Graphic
        </a>
      </div>
    </li>
  );
}

function LeadFinding({ release }: { release: PqcReleaseRecord }) {
  const f = getPqcReleaseFinding(release);
  const path = pqcReleasePath(release, "en");
  const op = release.region.operationalSummary;
  const system = op ? "operational endpoints" : "public homepages";
  // A single SVG path per group keeps the server-rendered figure compact.
  const columns = Math.max(1, Math.ceil(Math.sqrt(f.sampleSize * 2.5)));
  const rows = Math.ceil(f.sampleSize / columns);
  function dots(start: number, n: number) {
    return Array.from(
      { length: n },
      (_, i) =>
        `M${((i + start) % columns) * 10 + 5} ${Math.floor((i + start) / columns) * 10 + 5}h.01`,
    ).join("");
  }
  return (
    <header className="grid items-center gap-9 border-b border-border py-7 sm:py-10 lg:grid-cols-[1.13fr_1fr] lg:gap-16 lg:py-16">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[.07em] sm:text-xs sm:tracking-[.13em] text-primary">
          PQC Index · <time>{release.releaseDate}</time> ·{" "}
          {f.exploratory ? "Exploratory" : "Probability sample"}
        </p>
        <h1 className="mt-4 text-balance text-3xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
          {f.headline}
        </h1>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
          Talva Research tested{" "}
          {op
            ? `services such as webmail and login portals linked to ${op.orgs_with_operational} sample entries`
            : "public homepages"}{" "}
          for post-quantum key exchange in TLS 1.3.{" "}
          {op
            ? `In a separate test, ${release.region.summary.not_pqc_ready_pct.toFixed(1)}% of ${release.region.summary.reachable} reachable homepages did not use hybrid ML-KEM.`
            : "The results describe the sampled sites only."}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-3 gap-y-3 sm:justify-start sm:gap-x-6">
          <a
            href={path}
            className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-3 sm:px-4 text-sm font-semibold text-primary-foreground"
          >
            Read report <ArrowRight size={16} aria-hidden />
          </a>
          <a
            href={path + "#cite"}
            className="text-sm font-semibold text-primary"
          >
            Cite finding
          </a>
          <a
            href={release.csvPath}
            download
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground"
          >
            <Download size={15} aria-hidden />
            CSV
          </a>
        </div>
      </div>
      <figure className="rounded-2xl border border-border bg-card p-5 sm:p-8">
        <figcaption className="text-sm font-medium text-muted-foreground">
          {release.region.displayNameEn} · {system}
        </figcaption>
        <div className="my-4 flex flex-wrap items-baseline gap-x-3">
          <strong className="font-display text-5xl tracking-tight text-primary">
            {f.notReadyPct.toFixed(1)}%
          </strong>
          <span className="text-base">without hybrid ML-KEM</span>
        </div>
        {f.sampleSize > 0 && (
          <svg
            viewBox={`0 0 ${columns * 10} ${rows * 10}`}
            className="my-6 w-full"
            aria-hidden="true"
            strokeWidth="6.6"
            strokeLinecap="round"
          >
            <path stroke="var(--primary)" d={dots(0, f.notReadyCount)} />
            <path
              stroke="var(--muted-foreground)"
              strokeOpacity=".5"
              d={dots(f.notReadyCount, f.bucket.hybrid_pqc)}
            />
          </svg>
        )}
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <span>
            <span className="mr-2 text-primary">●</span>
            {f.notReadyCount} without hybrid
          </span>
          <span>
            <span className="mr-2 text-muted-foreground/60">●</span>
            {f.bucket.hybrid_pqc} with hybrid
          </span>
        </div>
        <p className="mt-4 border-t border-border pt-3 text-sm text-muted-foreground">
          Each dot represents one tested {op ? "endpoint" : "homepage"}.
        </p>
      </figure>
    </header>
  );
}

function ResearchPage() {
  const latestDate = pqcGlobalStats.latestScanIso.slice(0, 10);
  return (
    <ResearchLayout>
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {lead && <LeadFinding release={lead} />}
        <ResearchPurpose />
        <section
          id="findings"
          aria-labelledby="findings-heading"
          className="scroll-mt-28 py-10"
        >
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="findings-heading"
              className="text-2xl font-semibold text-foreground"
            >
              Latest findings by region
            </h2>
            <p className="text-sm text-muted-foreground">
              Updated {latestDate} · {latest.length} regions
            </p>
          </div>
          <p className="mb-7 max-w-3xl leading-relaxed text-muted-foreground">
            Figures show the share of tested systems that did not negotiate
            hybrid ML-KEM. Exploratory samples describe only the systems tested
            and cannot establish regional rankings.{" "}
            <Link className="text-primary" to="/research/methodology">
              How we measure
            </Link>
          </p>
          {groups.map((g) => {
            const items = latest.filter((r) => r.region.continent === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="mb-8">
                <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {g.label}
                </h3>
                <ul className="border-t border-border">
                  {items.map((r) => (
                    <RegionalFinding key={r.releaseId} release={r} />
                  ))}
                </ul>
              </div>
            );
          })}
          <Link
            to="/pqc-index"
            className="mt-2 flex items-center justify-between gap-4 rounded-xl border border-primary/40 bg-primary/5 p-5 hover:bg-primary/10"
          >
            <span className="flex items-center gap-3">
              <Map className="h-5 w-5 shrink-0 text-primary" />
              <span>
                <span className="block font-medium text-foreground">
                  Explore the map and compare regions
                </span>
                <span className="block text-sm text-muted-foreground">
                  Filter, sort, compare three regions side by side and download
                  filtered data.
                </span>
              </span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-primary" />
          </Link>
        </section>

        <section
          id="press"
          aria-labelledby="press-heading"
          className="scroll-mt-28 border-t border-border/60 py-10"
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
            For journalists
          </p>
          <h2
            id="press-heading"
            className="mt-2 text-2xl font-semibold text-foreground"
          >
            Press desk
          </h2>
          <div className="mt-5 grid gap-8 leading-relaxed text-muted-foreground md:grid-cols-2">
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground">Source credit</h3>
              <p>
                Credit{" "}
                <strong className="text-foreground">Talva Research</strong> and
                link to the dated report. Keep the date, sample size and type of
                system with the figure.
              </p>
              {lead && (
                <a
                  className="block text-primary"
                  href={pqcReleasePath(lead, "en") + "#cite"}
                >
                  Copy the lead finding and source link →
                </a>
              )}
              <p>
                Charts and aggregate data are available for editorial and
                research reuse with attribution and a link to the release.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground">
                Optional background for editors
              </h3>
              <p>{TALVA_ABOUT.en}</p>
              <p>
                For interviews, questions about the data or corrections, email{" "}
                <a className="text-primary" href="mailto:research@talva.dev">
                  research@talva.dev
                </a>
                .
              </p>
              <a href="#archive" className="block text-primary">
                Browse the release archive ↓
              </a>
            </div>
          </div>
        </section>

        <section
          id="archive"
          aria-labelledby="archive-heading"
          className="scroll-mt-28 border-t border-border/60 py-10"
        >
          <h2
            id="archive-heading"
            className="text-2xl font-semibold text-foreground"
          >
            Release archive
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Dated releases never change. Corrections are added openly to the
            release they affect.
          </p>
          {months.map(([key, items]) => (
            <div key={key} className="mt-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {monthLabel(key)}
              </h3>
              <ul className="mt-2 divide-y divide-border/60 border-y border-border/60">
                {items.map((r) => {
                  const f = getPqcReleaseFinding(r);
                  return (
                    <li
                      key={r.releaseId}
                      className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3"
                    >
                      <Link
                        to="/pqc-index/$region/$date/{-$locale}"
                        params={{
                          region: r.region.slug,
                          date: r.releaseDate,
                          locale:
                            r.region.defaultLocale === "en" ? undefined : "en",
                        }}
                        className="min-w-0 text-sm text-foreground hover:text-primary"
                      >
                        {r.region.displayNameEn} — {r.releaseDate}
                      </Link>
                      <span className="font-mono text-xs tabular-nums text-muted-foreground">
                        {f.notReadyPct.toFixed(1)}% without hybrid
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </section>
      </div>
    </ResearchLayout>
  );
}
