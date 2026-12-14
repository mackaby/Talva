# Post-Quantum Readiness in Jönköpings län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Jönköpings län (`SE211`, `se211-jonkopings-lan`)
- **Release ID:** `se211-jonkopings-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:53Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se211-jonkopings-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se211-jonkopings-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se211-jonkopings-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se211-jonkopings-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se211-jonkopings-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Jönköpings län on 14 December 2026. In the sample, 152 of 227 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 67.4%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 125 of 463 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **52.6%** with hybrid ML-KEM / **47.4%** without hybrid ML-KEM. Observed in sample: 245 with hybrid ML-KEM, 185 classical TLS 1.3 (40.9%), 33 legacy TLS ≤ 1.2 (6.5%) out of 463 reachable homepages (500 sampled; 37 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **32.6%** with hybrid ML-KEM / **67.4%** without hybrid ML-KEM. Observed in sample: 75 with hybrid ML-KEM, 96 classical TLS 1.3 (48.1%), 56 legacy TLS ≤ 1.2 (19.3%) across 227 reachable organization-hosted endpoints linked to 125 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +20.0 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 463 | 52.6% (245) | 40.9% (185) | 6.5% (33) | 47.4% (218) |
| Online services (organization-hosted subdomains) | 227 | 32.6% (75) | 48.1% (96) | 19.3% (56) | 67.4% (152) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 47.4% without hybrid ML-KEM (95% CI: 42.7% – 52.1%, ±4.7 pp) / 52.6% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 67.4% without hybrid ML-KEM (95% CI: 60.6% – 74.2%, ±6.8 pp) / 32.6% with hybrid ML-KEM.
- **Organization-level operational exposure:** 57.9% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 25 | 32.0% (8) | 24.0% (6) | 44.0% (11) | 68.0% (17) |
| Portals & E-Services | 56 | 23.2% (13) | 44.6% (25) | 32.1% (18) | 76.8% (43) |
| APIs & Applications | 41 | 26.8% (11) | 53.7% (22) | 19.5% (8) | 73.2% (30) |
| VPN & Remote Access | 54 | 35.2% (19) | 35.2% (19) | 29.6% (16) | 64.8% (35) |
| Webmail & Exchange | 51 | 47.1% (24) | 47.1% (24) | 5.9% (3) | 52.9% (27) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 391 | 55.0% (215) | 38.9% (152) | 6.1% (24) | 45.0% (176) |
| SME & mid-market (Online services) | 162 | 34.0% (55) | 46.3% (75) | 19.8% (32) | 66.0% (107) |
| Public, education & research (Homepages) | 65 | 41.5% (27) | 46.2% (30) | 12.3% (8) | 58.5% (38) |
| Public, education & research (Online services) | 65 | 30.8% (20) | 32.3% (21) | 36.9% (24) | 69.2% (45) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 52 | 36.5% (19) | 48.1% (25) | 15.4% (8) | 63.5% (33) |
| Public & municipal (Online services) | 60 | 30.0% (18) | 30.0% (18) | 40.0% (24) | 70.0% (42) |
| Healthcare & life science (Homepages) | 25 | 64.0% (16) | 32.0% (8) | 4.0% (1) | 36.0% (9) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 366 | 54.4% (199) | 39.1% (143) | 6.6% (24) | 45.6% (167) |
| Tech, industry & other sectors (Online services) | 155 | 33.5% (52) | 45.8% (71) | 20.6% (32) | 66.5% (103) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 drawn via disproportionate stratified probability sampling from 1,516 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (500 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (4 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `e489e8e9babb993381fc3150`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (203 reachable endpoints) combined with same-domain links from public homepages (24 reachable endpoints). **MX-verified webmail filter:** 55 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 500):** Microsoft 365: 52.6% (263) · Nordic/Managed Webhost: 14.6% (73) · Other Third-Party MX: 12.8% (64) · No MX: 10.8% (54) · Google Workspace: 4.0% (20) · Self-Hosted Domain MX: 4.0% (20) · Cloud Email Security Gateway: 1.2% (6).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (125 of 463 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Portals & E-Services* accounts for the largest share (24.7%, 56 of 227). Comparison: *Webmail & Exchange* is at 47.1% with hybrid ML-KEM (5.9% legacy TLS ≤ 1.2), whereas the remaining 176 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 29.0% with hybrid ML-KEM (30.1% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Jönköpings län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se211-jonkopings-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
