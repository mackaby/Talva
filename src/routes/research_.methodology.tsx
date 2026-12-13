import { createFileRoute, Link } from "@tanstack/react-router";
import { ResearchLayout } from "@/components/pqc/ResearchLayout";
import { pageHead, breadcrumbLd } from "@/lib/seo";

export const Route = createFileRoute("/research_/methodology")({
  head: () =>
    pageHead({
      title: "PQC Index methodology and editorial policy | Talva Research",
      path: "/research/methodology",
      description:
        "How Talva Research measures hybrid ML-KEM on public homepages and operational services, calculates percentages and handles sampling, uncertainty and corrections.",
      jsonLd: [
        breadcrumbLd([
          { name: "Talva Research", path: "/research" },
          { name: "Methodology", path: "/research/methodology" },
        ]),
      ],
    }),
  component: Methodology,
});

function Methodology() {
  return (
    <ResearchLayout>
      <article className="mx-auto max-w-3xl px-5 py-12 sm:px-6 sm:py-16">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          Post-Quantum Readiness Index · Methodology v1
        </p>
        <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">
          What the index measures
        </h1>
        <p className="mt-5 text-xl leading-relaxed">
          The index measures whether a public service used hybrid post-quantum
          key exchange in a test connection. A single test cannot establish how
          an entire organization protects its data.
        </p>
        <div className="prose-talva">
          <h2>Which systems count?</h2>
          <p>
            We report public homepages separately from services such as login
            portals, APIs, webmail and VPNs. A homepage may use a different
            hosting provider or security configuration from the services behind
            it. Each reachable endpoint counts once within its group. An
            organization can contribute several endpoints.
          </p>
          <p>
            Each dated report lists the measurement date, sample source,
            reachable counts, software version and key exchange groups. The test
            checks which group the server and client agreed to use. We count a
            connection as hybrid when it uses TLS 1.3 with a hybrid ML-KEM
            group. Other outcomes among reachable systems count toward the
            percentage without hybrid ML-KEM. A connection can still be
            encrypted with a classical method.
          </p>
          <h2>How to verify a percentage</h2>
          <p>
            Download the aggregate CSV from a dated report. Subtract the hybrid
            count from the reachable count in the same row, divide by the
            reachable count and multiply by 100. We display one decimal place.
            Unreachable systems stay out of the denominator.
          </p>
          <p>
            For example, in the{" "}
            <a href="/pqc-index/skane-oresund/2026-12-07/en">
              7 December 2026 Skåne &amp; Öresund study
            </a>
            , 100 of 249 operational endpoints negotiated hybrid ML-KEM. The
            remaining 149 accounted for 59.8% of the endpoints tested. The full
            set of 249 endpoints came from 146 organizations.
          </p>
          <h2>How to interpret the sample</h2>
          <p>
            <strong>Exploratory snapshots</strong> use a curated sample. Report
            the counts and location together. These findings cannot be
            generalized to a whole country or region, and we do not assign a
            confidence interval.
          </p>
          <p>
            <strong>Stratified probability samples</strong> select organizations
            from groups within a defined list. The report identifies the source
            and size of that list. When provided, the weighted homepage estimate
            accounts for the sampling strata. Its confidence interval applies
            only to that estimate.
          </p>
          <p>
            The historical exports include 95% Wilson intervals for observed
            proportions in probability studies, with a finite population
            adjustment for homepages. Operational endpoints from the same
            organization can share settings. The endpoint interval treats them
            as independent and may overstate precision. We report the observed
            endpoint counts in press summaries and avoid regional projections.
          </p>
          <h2>Comparisons and privacy</h2>
          <p>
            Check that reports cover the same type of system, sampling method
            and organizations before comparing percentages. A difference between
            samples alone cannot establish a trend. Public downloads contain
            aggregate counts only. You can check the arithmetic, but cannot
            reconstruct individual tests from these files.
          </p>
          <h2 id="corrections">Editorial policy and corrections</h2>
          <p>
            Talva Research produces the index. Its publisher,{" "}
            <Link to="/platform">Talva</Link>, develops an app platform with a
            commercial interest in post-quantum security. The index measures
            public services and does not evaluate Talva’s product.
          </p>
          <p>
            New measurements get their own dated pages. Corrections appear as
            dated notes on the affected report. To flag an error, email{" "}
            <a href="mailto:research@talva.dev">research@talva.dev</a> with the
            report link, the figure or passage in question and any supporting
            evidence.
          </p>
          <p>
            <Link to="/research" hash="press">
              Press contacts and citation guidance
            </Link>
          </p>
        </div>
      </article>
    </ResearchLayout>
  );
}
