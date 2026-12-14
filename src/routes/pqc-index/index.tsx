import { createFileRoute, Link } from "@tanstack/react-router";
import { ResearchLayout } from "@/components/pqc/ResearchLayout";
import { Breadcrumbs } from "@/components/content";
import { PqcRegionalOverview } from "@/components/pqc/PqcRegionalOverview";
import { useRef, useState } from "react";
import {
  RegionRequestPicker,
  type RegionRequestPreset,
} from "@/components/pqc/RegionRequestPicker";
import { pqcGlobalStats, pqcRegions } from "@/content/pqc-index";
import { SITE_URL } from "@/content/site";
import { formatDecimalPct } from "@/lib/pqc-stats";
import {
  getLatestPqcRelease,
  getPqcReleaseFinding,
  pqcReleasePath,
  pqcReleases,
  researchCreatorLd,
} from "@/lib/pqc-release";
import { breadcrumbLd, pageHead } from "@/lib/seo";

const latestReleases = pqcRegions.map(getLatestPqcRelease);

const datasetLd = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  "@id": `${SITE_URL}/pqc-index#dataset`,
  name: "Talva Post-Quantum Readiness Index",
  description:
    "Aggregate OpenSSL 4.1 TLS 1.3 + ML-KEM readiness measurements across European and US regions, comparing public homepages against operational endpoints (portals, APIs, login, VPN, webmail).",
  url: `${SITE_URL}/pqc-index`,
  creator: researchCreatorLd,
  dateModified: pqcGlobalStats.latestScanIso,
  isAccessibleForFree: true,
  measurementTechnique:
    "TLS 1.3 + hybrid ML-KEM (X25519MLKEM768 / SecP256r1MLKEM768 / SecP384r1MLKEM1024) ClientHello probing with wildcard DNS filtering.",
  publisher: { "@id": `${SITE_URL}/#organization` },
  distribution: pqcReleases.map((release) => ({
    "@type": "DataDownload",
    name: `${release.region.displayNameEn} ${release.releaseDate} aggregate CSV`,
    contentUrl: `${SITE_URL}${release.csvPath}`,
    encodingFormat: "text/csv",
  })),
  hasPart: pqcReleases.map((release) => ({
    "@type": "Dataset",
    name: `${release.region.displayNameEn} Post-Quantum Readiness Index — ${release.releaseDate}`,
    url: `${SITE_URL}${pqcReleasePath(release, "en")}`,
  })),
};

export const Route = createFileRoute("/pqc-index/")({
  head: () =>
    pageHead({
      title:
        "Post-Quantum Readiness Index — Regional TLS & ML-KEM Data | Talva",
      description:
        "Explore and compare aggregate TLS 1.3 + ML-KEM readiness by region, system type and sampling method. Download filtered data or request a new regional report.",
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

function PqcIndexPage() {
  const latestDate = pqcGlobalStats.latestScanIso.slice(0, 10);
  const [preset, setPreset] = useState<RegionRequestPreset | null>(null);
  const requestTrigger = useRef<HTMLElement | null>(null);
  const openRequest = (nextPreset: RegionRequestPreset) => {
    requestTrigger.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setPreset(nextPreset);
  };

  return (
    <ResearchLayout>
      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-14">
        <Breadcrumbs
          items={[
            { name: "Research", to: "/research" },
            { name: "Post-Quantum Readiness Index" },
          ]}
        />

        <header className="grid gap-8 border-b border-border/60 pb-10 lg:grid-cols-[1fr_280px] lg:items-end">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-primary">
              Talva Research · Regional Dataset
            </p>
            <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Post-Quantum Readiness Index
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Explore how many public homepages and operational systems have
              deployed hybrid post-quantum TLS across regional datasets.
            </p>
          </div>
          <div className="border-l-2 border-primary/50 pl-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Index coverage
            </p>
            <p className="mt-2 font-mono text-2xl font-medium text-foreground">
              {pqcGlobalStats.totalRegions} regions
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {pqcGlobalStats.totalEndpoints !== null && (
                <>
                  {pqcGlobalStats.totalEndpoints.toLocaleString("en-US")}{" "}
                  reachable homepages and services ·{" "}
                </>
              )}
              Aggregate data only
            </p>
            <p className="mt-3 font-mono text-[11px] text-muted-foreground">
              Updated{" "}
              <time dateTime={pqcGlobalStats.latestScanIso}>{latestDate}</time>
            </p>
          </div>
        </header>

        <PqcRegionalOverview regions={pqcRegions} onRequest={openRequest} />

        <section className="mt-12" aria-labelledby="latest-releases-heading">
          <div className="mb-5 max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
              Permanent research releases
            </p>
            <h2
              id="latest-releases-heading"
              className="mt-2 text-xl font-semibold text-foreground"
            >
              Citable findings with preserved samples and scope
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Each dated release preserves its own data, charts, citation and
              corrections. Regional URLs continue to show the latest
              measurement.
            </p>
          </div>
          <div className="overflow-x-auto border-y border-border/60">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border/60 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th scope="col" className="py-3 pr-4 font-medium">
                    Region and finding
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Measured
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Sampling
                  </th>
                  <th scope="col" className="py-3 pl-4 text-right font-medium">
                    Data
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {latestReleases.map((release) => {
                  const finding = getPqcReleaseFinding(release, "en");
                  return (
                    <tr key={release.releaseId}>
                      <th
                        scope="row"
                        className="max-w-xl py-4 pr-4 font-normal"
                      >
                        <Link
                          to="/pqc-index/$region/$date/{-$locale}"
                          params={{
                            region: release.region.slug,
                            date: release.releaseDate,
                            locale:
                              release.region.defaultLocale === "en"
                                ? undefined
                                : "en",
                          }}
                          className="font-medium text-foreground hover:text-primary"
                        >
                          {finding.headline}
                        </Link>
                        <span className="mt-1 block text-xs text-muted-foreground">
                          Talva Research · {finding.notReadyCount} of{" "}
                          {finding.sampleSize}{" "}
                          {finding.layer === "operational"
                            ? "services"
                            : "homepages"}{" "}
                          without hybrid ML-KEM
                          {finding.weighted &&
                            ` · Weighted estimate ${formatDecimalPct(finding.notReadyPct, "en")}`}
                        </span>
                      </th>
                      <td className="whitespace-nowrap px-4 py-4 font-mono text-xs text-muted-foreground">
                        {release.releaseDate}
                      </td>
                      <td className="px-4 py-4 text-xs text-muted-foreground">
                        {finding.exploratory
                          ? "Exploratory snapshot"
                          : "Stratified probability"}
                      </td>
                      <td className="whitespace-nowrap py-4 pl-4 text-right font-mono text-xs">
                        <a
                          href={release.csvPath}
                          download
                          className="text-primary hover:underline"
                        >
                          CSV
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {preset && (
          <RegionRequestPicker
            key={preset.nonce}
            preset={preset}
            onClose={() => setPreset(null)}
            onRestoreFocus={() =>
              requestTrigger.current?.focus({ preventScroll: true })
            }
          />
        )}

        <section
          className="mt-12 border-t border-border/60 pt-8"
          aria-labelledby="methodology-heading"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
              About the data
            </p>
            <h2
              id="methodology-heading"
              className="mt-2 text-xl font-semibold text-foreground"
            >
              Methodology &amp; statistical precision
            </h2>
          </div>
          <dl className="mt-6 grid gap-x-10 gap-y-7 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-foreground">
                TLS 1.3 + ML-KEM probe
              </dt>
              <dd className="mt-2 leading-relaxed text-muted-foreground">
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
              <dt className="font-mono text-xs uppercase tracking-wider text-foreground">
                Sampling design &amp; repeatability
              </dt>
              <dd className="mt-2 leading-relaxed text-muted-foreground">
                Each report identifies the source of its sample. Exploratory
                snapshots describe the systems tested. Probability samples
                select organizations, which can each contribute several
                endpoints.{" "}
                <Link to="/research/methodology" className="text-primary">
                  Read the full methodology
                </Link>
                .
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-foreground">
                Editorial &amp; privacy guardrail
              </dt>
              <dd className="mt-2 leading-relaxed text-muted-foreground">
                All published data is strictly aggregate—individual
                organizations are never named. Findings measure transport
                readiness against harvest-now, decrypt-later exposure ahead of
                2027–2030 transitions and do not imply active compromise.
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-foreground">
                Editorial reuse
              </dt>
              <dd className="mt-2 leading-relaxed text-muted-foreground">
                Credit Talva Research and link to the permanent dated report
                when reusing charts or data.{" "}
                <Link to="/research" hash="press" className="text-primary">
                  Press desk and citation guidance
                </Link>
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </ResearchLayout>
  );
}
