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
          Post-Quantum Readiness Index · Methodology v4
        </p>
        <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">
          What the index measures
        </h1>
        <p className="mt-5 text-xl leading-relaxed">
          The index measures whether a public service negotiated hybrid
          post-quantum key exchange in a passive TLS test connection. A single
          external handshake cannot establish how an entire organization
          protects its internal data.
        </p>
        <div className="prose-talva">
          <h2>Which systems count?</h2>
          <p>
            We report public homepages separately from organization-hosted
            operational services such as login and SSO portals, intranets and
            customer portals, APIs, webmail and SSL/HTTPS VPN gateways. A
            homepage often sits behind a CDN or web host with different defaults
            from the self-hosted services behind it. In Methodology v4,
            operational subdomains on an organization’s own domain are
            discovered passively through two sources: (1) wildcard-guarded DNS
            checks across 92 bilingual Swedish and English service prefixes
            (covering VPN/Citrix/RDS, intranet/portals, ADFS/SSO/BankID, APIs
            and webmail), and (2) same-domain links extracted from a single
            normal fetch of the organization’s public homepage (filtering out
            marketing, CDN, job and test subdomains). Each organization
            contributes at most six operational endpoints (up to two per service
            category). Alongside TLS handshakes, public DNS <code>MX</code>{" "}
            records are classified to document the share of sampled
            organizations using major cloud email providers (such as Microsoft
            365 or Google Workspace) versus self-hosted mail infrastructure. To
            avoid counting stale or dormant webhost subdomains,{" "}
            <code>Webmail &amp; Exchange</code> endpoints on domains whose
            active DNS <code>MX</code> points to Microsoft 365 or Google
            Workspace are excluded from the operational layer (and the exact
            excluded count is disclosed per report).
          </p>
          <p>
            Each dated report lists the measurement window, sampling frame,
            sample size, reachable counts, OpenSSL version and offered key
            exchange groups. A connection counts as hybrid post-quantum when it
            negotiates TLS 1.3 with a hybrid ML-KEM group (
            <code>X25519MLKEM768</code>, <code>SecP256r1MLKEM768</code> or{" "}
            <code>SecP384r1MLKEM1024</code>). Reachable connections negotiating
            classical TLS 1.3 or legacy TLS (1.2 or older) count in the
            remainder; unreachable hosts stay out of the percentage denominator
            and are disclosed separately as non-response.
          </p>

          <h2 id="sampling-and-anonymity">
            Sampling, geographic attribution and anonymity
          </h2>
          <p>
            Regional wave studies (Methodology v4, wave <code>2026-12</code>)
            draw from a headquarters-verified frame built from current{" "}
            <strong>Overture Maps Places (2026-11-18.0)</strong> (strictly
            single-county B2B, healthcare, education and public organizations)
            combined with established ≥11-employee headquarters records in the{" "}
            <strong>BigPicture Global Company Dataset</strong>. Organizations
            with conflicting regional headquarters between sources, multi-county
            national chains, consumer retail/hospitality, clubs/associations and
            website-builder domains are excluded so a local branch office is not
            mistaken for a regional headquarters. Within each county, we use
            disproportionate stratified sampling (oversampling established
            ≥11-employee and public strata up to 65% of the county budget while
            capping every stratum at ≤70%) and compute regional estimates using
            exact Horvitz-Thompson and cluster-ratio weights.
          </p>
          <p>
            <strong>Never a 100% scan — strict partial random sampling.</strong>{" "}
            To keep participation genuinely anonymous, we never scan 100% of a
            region or organization tier. Within every leaf region (Eurostat
            NUTS-3 county/district or US metropolitan CBSA), we draw a
            deterministic stratified random sample capped at{" "}
            <strong>both 500 organizations and at most 70%</strong> of the
            regional frame and of every sampling stratum. Tiny tiers (fewer than
            5 organizations in a region) are pooled before sampling so no single
            organization or tier ever receives a 100% inclusion probability. At
            least 30% of every eligible regional frame is always left unscanned,
            so no individual company can know or be shown to have been included.
          </p>
          <p>
            <strong>Small-region and small-cell disclosure control.</strong>{" "}
            Leaf regions with fewer than{" "}
            <strong>50 sampled organizations</strong> are not published as
            standalone regional reports; they are still randomly sampled at 70%
            or less and rolled up with exact probability weights into parent
            NUTS-2, NUTS-1, state and national totals to account for differences
            in sampling rates. Inside published reports, any subgroup breakdown
            cell (organization tier, sector or service category) with fewer than{" "}
            <strong>15 reachable organizations or endpoints</strong> is
            suppressed and masked rather than published, preventing indirect
            identification of small local cohorts.
          </p>
          <p>
            Public reports, CSV/JSON downloads and press graphics contain
            strictly aggregate statistics and salted cohort fingerprints — never
            individual company names or domains.
          </p>

          <h2 id="estimation">How percentages and confidence intervals work</h2>
          <p>
            <strong>Weighted homepage estimates:</strong> In Methodology v4 wave
            studies, regional and national homepage percentages use a
            finite-population-corrected{" "}
            <strong>Horvitz-Thompson stratified proportion estimator</strong>{" "}
            with explicit 95% confidence intervals. Larger regions sampled at
            500 organizations are weighted up to their verified frame size when
            rolling up into wider regions and countries.
          </p>
          <p>
            <strong>Cluster-robust operational estimates:</strong> Because a
            single organization can contribute up to six operational endpoints
            that share hosting or security settings, operational endpoint
            percentages and 95% confidence intervals use a{" "}
            <strong>
              Taylor-linearized stratified cluster ratio estimator
            </strong>{" "}
            that accounts for both unequal regional sampling weights and
            intra-organization clustering. The organization-level estimate uses
            only organizations with at least one tested service. It describes
            the share where none of the tested services used hybrid ML-KEM.
          </p>
          <p>
            <strong>Pre-publication verification:</strong> Before any wave is
            published, automated checks verify zero cross-region headquarters
            conflicts, zero domain leaks across public files, exact bottom-up
            frame totals, strict adherence to the 70% sampling cap and 15-item
            cell suppression threshold, and live test-retest reproducibility on
            a random subsample of 50 domains.
          </p>

          <h2>How to verify an observed percentage</h2>
          <p>
            Divide the count in each category by the reachable count on that row
            and multiply by 100. The CSV columns beginning with{" "}
            <code>observed_</code> show these sample rates, rounded to one
            decimal place. The local breakdown tables use the same calculation.
            Groups withheld for privacy still contribute to totals.
          </p>
          <p>
            The column <code>percentage_basis</code> identifies how to read the
            original percentage columns. In v4, overall and organization-type
            estimates use sampling weights. Service-type and industry rows show
            observed shares. The two CSV confidence bounds apply to{" "}
            <code>not_hybrid_pqc_pct</code>, the share without hybrid ML-KEM.
            The regional press graphics show the corresponding intervals for the
            share with hybrid ML-KEM. A difference between two estimates alone
            does not establish a statistically significant difference.
          </p>
          <p>
            For example, in the{" "}
            <a href="/pqc-index/se224-skane-lan/2026-12-14/en">
              14 December 2026 Skåne län study
            </a>
            , we found 213 services across 127 of the 500 sampled organizations.
            Of these services, 99 used hybrid ML-KEM (46.5%) and 114 did not
            (53.5%). After weighting, the regional estimates were 44.1% with
            hybrid ML-KEM and 55.9% without (95% confidence interval for the
            latter, 45.4% to 66.4%).
          </p>

          <h2 id="local-counts">How to read sector and tier counts</h2>
          <p>
            Industry categories come from Overture Maps Places (2026-11-18.0)
            and BigPicture company records. The education and research group can
            include schools, libraries, online education providers and research
            organizations rather than universities alone. The technology and
            industry group includes commercial businesses that matched no
            narrower sector.
          </p>
          <p>
            Add counts down one column within one breakdown. Industry and
            organization type describe the same sample from different angles,
            while the service breakdown counts only reachable operational
            services. Adding these views together would count the same tests
            more than once. Any breakdown row with fewer than 15 reachable
            organizations or endpoints is withheld separately to preserve
            anonymity.
          </p>

          <h2>Comparisons, scope and limitations</h2>
          <p>
            Check that reports cover the same system layer, methodology version
            and sampling frame before comparing percentages. A difference
            between two samples alone cannot establish a trend, and our sampling
            frame covers verified local B2B, healthcare, education and public
            organizations with active web domains rather than consumer retail,
            hospitality or unregistered entities. Passive TLS probing measures
            external key exchange only; it does not inspect internal networks,
            application-layer encryption or post-quantum certificate signatures.
          </p>

          <h2 id="corrections">Editorial policy and corrections</h2>
          <p>
            Talva Research produces the index. Its publisher,{" "}
            <Link to="/platform">Talva</Link>, develops an app platform with a
            commercial interest in post-quantum security. The index measures
            public services neutrally, does not evaluate Talva’s product, and
            presents regional figures descriptively without singling out regions
            pejoratively.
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
