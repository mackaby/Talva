# Post-Quantum Readiness in Kalmar län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Kalmar län (`SE213`, `se213-kalmar-lan`)
- **Release ID:** `se213-kalmar-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:45Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se213-kalmar-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se213-kalmar-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se213-kalmar-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se213-kalmar-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se213-kalmar-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Kalmar län on 14 December 2026. In the sample, 105 of 166 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 63.1%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 104 of 447 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **54.4%** with hybrid ML-KEM / **45.6%** without hybrid ML-KEM. Observed in sample: 246 with hybrid ML-KEM, 181 classical TLS 1.3 (41.2%), 20 legacy TLS ≤ 1.2 (4.3%) out of 447 reachable homepages (500 sampled; 53 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **36.9%** with hybrid ML-KEM / **63.1%** without hybrid ML-KEM. Observed in sample: 61 with hybrid ML-KEM, 73 classical TLS 1.3 (44.7%), 32 legacy TLS ≤ 1.2 (18.4%) across 166 reachable organization-hosted endpoints linked to 104 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +17.5 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 447 | 54.4% (246) | 41.2% (181) | 4.3% (20) | 45.6% (201) |
| Online services (organization-hosted subdomains) | 166 | 36.9% (61) | 44.7% (73) | 18.4% (32) | 63.1% (105) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 45.6% without hybrid ML-KEM (95% CI: 42.5% – 48.7%, ±3.1 pp) / 54.4% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 63.1% without hybrid ML-KEM (95% CI: 56.8% – 69.4%, ±6.3 pp) / 36.9% with hybrid ML-KEM.
- **Organization-level operational exposure:** 59.3% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 49 | 34.7% (17) | 34.7% (17) | 30.6% (15) | 65.3% (32) |
| VPN & Remote Access | 29 | 27.6% (8) | 44.8% (13) | 27.6% (8) | 72.4% (21) |
| Webmail & Exchange | 72 | 37.5% (27) | 54.2% (39) | 8.3% (6) | 62.5% (45) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 394 | 54.1% (213) | 42.1% (166) | 3.8% (15) | 45.9% (181) |
| SME & mid-market (Online services) | 123 | 40.7% (50) | 44.7% (55) | 14.6% (18) | 59.3% (73) |
| Public, education & research (Homepages) | 48 | 58.3% (28) | 31.3% (15) | 10.4% (5) | 41.7% (20) |
| Public, education & research (Online services) | 40 | 22.5% (9) | 42.5% (17) | 35.0% (14) | 77.5% (31) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 37 | 51.4% (19) | 35.1% (13) | 13.5% (5) | 48.6% (18) |
| Public & municipal (Online services) | 40 | 22.5% (9) | 42.5% (17) | 35.0% (14) | 77.5% (31) |
| Healthcare & life science (Homepages) | 31 | 54.8% (17) | 45.2% (14) | 0.0% (0) | 45.2% (14) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Finance & insurance (Homepages) | 17 | 64.7% (11) | 35.3% (6) | 0.0% (0) | 35.3% (6) |
| Finance & insurance (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 351 | 54.1% (190) | 41.6% (146) | 4.3% (15) | 45.9% (161) |
| Tech, industry & other sectors (Online services) | 108 | 42.6% (46) | 42.6% (46) | 14.8% (16) | 57.4% (62) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 drawn via disproportionate stratified probability sampling from 901 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (500 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (6 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `91b76fd01b476cd882c1131f`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (145 reachable endpoints) combined with same-domain links from public homepages (21 reachable endpoints). **MX-verified webmail filter:** 75 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 500):** Microsoft 365: 39.8% (199) · Nordic/Managed Webhost: 22.6% (113) · No MX: 13.8% (69) · Other Third-Party MX: 10.4% (52) · Google Workspace: 7.4% (37) · Self-Hosted Domain MX: 5.4% (27) · Cloud Email Security Gateway: 0.6% (3).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (104 of 447 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (43.4%, 72 of 166). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Kalmar län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se213-kalmar-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
