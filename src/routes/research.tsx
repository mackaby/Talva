import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download, FileText, Image, Mail, Map, Quote } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Breadcrumbs } from "@/components/content";
import { pqcGlobalStats, pqcRegions } from "@/content/pqc-index";
import { SITE_URL } from "@/content/site";
import {
  getLatestPqcRelease,
  getPqcReleaseChange,
  getPqcReleaseFinding,
  pqcReleasePath,
  pqcReleases,
  type PqcReleaseRecord,
} from "@/lib/pqc-release";
import { breadcrumbLd, pageHead } from "@/lib/seo";

const latest = pqcRegions.map(getLatestPqcRelease);

// Lead story: the largest probability sample, so the front page leads with the most robust number.
const lead = [...latest].sort((a, b) => {
  const fa = getPqcReleaseFinding(a);
  const fb = getPqcReleaseFinding(b);
  return Number(fb.exploratory === false) - Number(fa.exploratory === false) || fb.sampleSize - fa.sampleSize;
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
  return new Date(`${key}-01T00:00:00Z`).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
}

export const Route = createFileRoute("/research")({
  head: () =>
    pageHead({
      title: "Talva Research — Post-quantum readiness findings and press desk",
      description:
        "Dated, citable findings on post-quantum (TLS 1.3 + ML-KEM) readiness by region, with charts, CSV data, citation text and a press contact for journalists.",
      path: "/research",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Talva Research",
          url: `${SITE_URL}/research`,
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

function Badge({ exploratory }: { exploratory: boolean }) {
  return (
    <span
      className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
        exploratory ? "border-border text-muted-foreground" : "border-primary/40 text-primary"
      }`}
    >
      {exploratory ? "Exploratory" : "Probability sample"}
    </span>
  );
}

function ChangeNote({ release }: { release: PqcReleaseRecord }) {
  const change = getPqcReleaseChange(release);
  if (!change) return <span>First measurement</span>;
  const pp = change.notReadyPctChange;
  return (
    <span>
      {pp > 0 ? "+" : ""}
      {pp.toFixed(1)} pp vs {change.previous.releaseDate}
    </span>
  );
}

function FindingCard({ release }: { release: PqcReleaseRecord }) {
  const f = getPqcReleaseFinding(release);
  return (
    <article className="flex flex-col rounded-xl border border-border/70 bg-card/40 p-5 transition-colors hover:border-primary/50">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-mono text-xs text-muted-foreground">{release.releaseDate}</span>
        <Badge exploratory={f.exploratory} />
      </div>
      <h3 className="text-base font-semibold text-foreground">{release.region.displayNameEn}</h3>
      <p className="mt-3 text-4xl font-semibold tabular-nums text-foreground">
        {f.notReadyPct.toFixed(1)}%
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        of {f.layer === "operational" ? "operational endpoints" : "public homepages"} not post-quantum ready ({f.notReadyCount}/{f.sampleSize})
      </p>
      <p className="mt-2 font-mono text-xs text-muted-foreground">
        <ChangeNote release={release} />
      </p>
      <div className="mt-auto flex flex-wrap items-center gap-3 pt-5 text-sm">
        <Link
          to="/pqc-index/$region/$date/{-$locale}"
          params={{ region: release.region.slug, date: release.releaseDate }}
          className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
        >
          Read the finding <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <a href={release.csvPath} download className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground">
          <Download className="h-3.5 w-3.5" /> CSV
        </a>
        <a href={release.shareImage} download className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground">
          <Image className="h-3.5 w-3.5" /> Chart
        </a>
      </div>
    </article>
  );
}

function ResearchPage() {
  const leadFinding = lead ? getPqcReleaseFinding(lead) : null;
  const latestDate = pqcGlobalStats.latestScanIso.slice(0, 10);

  return (
    <SiteLayout>
      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-14">
        <Breadcrumbs items={[{ name: "Home", to: "/" }, { name: "Research" }]} />

        <header className="flex flex-col gap-4 border-b border-border/60 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Talva Research</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Research &amp; findings
            </h1>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Independent, dated measurements of how ready public systems are for post-quantum cryptography. Every finding is citable, downloadable and preserved.
            </p>
          </div>
          <nav aria-label="Research sections" className="flex flex-wrap gap-2 text-sm">
            <a href="#findings" className="rounded-full border border-border px-3 py-1 text-muted-foreground hover:text-foreground">Findings</a>
            <a href="#press" className="rounded-full border border-border px-3 py-1 text-muted-foreground hover:text-foreground">Press desk</a>
            <a href="#archive" className="rounded-full border border-border px-3 py-1 text-muted-foreground hover:text-foreground">Archive</a>
            <Link to="/pqc-index" className="rounded-full border border-primary/50 px-3 py-1 text-primary">Explore the data</Link>
          </nav>
        </header>

        {lead && leadFinding && (
          <section aria-labelledby="lead-heading" className="grid gap-8 border-b border-border/60 py-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Lead finding · {lead.releaseDate}</span>
                <Badge exploratory={leadFinding.exploratory} />
              </div>
              <h2 id="lead-heading" className="text-2xl font-semibold leading-snug text-foreground sm:text-3xl">
                {leadFinding.headline}
              </h2>
              <p className="mt-4 text-muted-foreground">{leadFinding.opening}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/pqc-index/$region/$date/{-$locale}"
                  params={{ region: lead.region.slug, date: lead.releaseDate }}
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                >
                  Read the full finding <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={lead.csvPath} download className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm text-foreground">
                  <Download className="h-4 w-4" /> Data (CSV)
                </a>
              </div>
            </div>
            <img
              src={lead.shareImage}
              alt={leadFinding.description}
              width={1200}
              height={630}
              className="h-auto w-full rounded-lg border border-border/70"
            />
          </section>
        )}

        <section id="findings" aria-labelledby="findings-heading" className="scroll-mt-28 py-10">
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="findings-heading" className="text-2xl font-semibold text-foreground">Latest findings by region</h2>
            <p className="text-sm text-muted-foreground">Updated {latestDate} · {latest.length} regions</p>
          </div>
          {groups.map((g) => {
            const items = latest.filter((r) => r.region.continent === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="mb-8">
                <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">{g.label}</h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((r) => <FindingCard key={r.releaseId} release={r} />)}
                </div>
              </div>
            );
          })}
          <Link to="/pqc-index" className="mt-2 flex items-center justify-between gap-4 rounded-xl border border-primary/40 bg-primary/5 p-5 hover:bg-primary/10">
            <span className="flex items-center gap-3">
              <Map className="h-5 w-5 shrink-0 text-primary" />
              <span>
                <span className="block font-medium text-foreground">Explore the map and compare regions</span>
                <span className="block text-sm text-muted-foreground">Filter, sort, compare three regions side by side and download filtered data.</span>
              </span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-primary" />
          </Link>
        </section>

        <section id="press" aria-labelledby="press-heading" className="scroll-mt-28 border-t border-border/60 py-10">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">For journalists</p>
          <h2 id="press-heading" className="mt-2 text-2xl font-semibold text-foreground">Press desk</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-border/70 p-5">
              <Quote className="h-5 w-5 text-primary" />
              <h3 className="mt-3 font-medium text-foreground">How to cite</h3>
              <p className="mt-2 text-sm text-muted-foreground">Use “Source: Talva Research” and link the dated release page. Each finding page has ready-to-copy citation text.</p>
            </div>
            <div className="rounded-xl border border-border/70 p-5">
              <Image className="h-5 w-5 text-primary" />
              <h3 className="mt-3 font-medium text-foreground">Charts &amp; data</h3>
              <p className="mt-2 text-sm text-muted-foreground">Every release includes a share image, SVG/PNG charts and an aggregate CSV. Editorial and research reuse is permitted with attribution.</p>
            </div>
            <div className="rounded-xl border border-border/70 p-5">
              <FileText className="h-5 w-5 text-primary" />
              <h3 className="mt-3 font-medium text-foreground">Read the scope</h3>
              <p className="mt-2 text-sm text-muted-foreground">Probability samples carry confidence intervals; exploratory samples do not and should not be generalised. Only aggregate results are published.</p>
            </div>
            <div className="rounded-xl border border-border/70 p-5">
              <Mail className="h-5 w-5 text-primary" />
              <h3 className="mt-3 font-medium text-foreground">Contact</h3>
              <p className="mt-2 text-sm text-muted-foreground">Questions, interviews or a region you want covered:</p>
              <a href="mailto:research@talva.dev?subject=Press%20enquiry" className="mt-2 inline-block text-sm font-medium text-primary hover:underline">research@talva.dev</a>
            </div>
          </div>
        </section>

        <section id="archive" aria-labelledby="archive-heading" className="scroll-mt-28 border-t border-border/60 py-10">
          <h2 id="archive-heading" className="text-2xl font-semibold text-foreground">Release archive</h2>
          <p className="mt-1 text-sm text-muted-foreground">Dated releases never change. Corrections are added openly to the release they affect.</p>
          {months.map(([key, items]) => (
            <div key={key} className="mt-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">{monthLabel(key)}</h3>
              <ul className="mt-2 divide-y divide-border/60 border-y border-border/60">
                {items.map((r) => {
                  const f = getPqcReleaseFinding(r);
                  return (
                    <li key={r.releaseId} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3">
                      <Link
                        to="/pqc-index/$region/$date/{-$locale}"
                        params={{ region: r.region.slug, date: r.releaseDate }}
                        className="min-w-0 truncate text-sm text-foreground hover:text-primary"
                      >
                        {r.region.displayNameEn} — {r.releaseDate}
                      </Link>
                      <span className="font-mono text-xs tabular-nums text-muted-foreground">{f.notReadyPct.toFixed(1)}% not ready</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </section>
      </div>
    </SiteLayout>
  );
}
