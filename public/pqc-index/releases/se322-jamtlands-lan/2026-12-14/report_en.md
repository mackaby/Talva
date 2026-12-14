# Post-Quantum Readiness in Jämtlands län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Jämtlands län (`SE322`, `se322-jamtlands-lan`)
- **Release ID:** `se322-jamtlands-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:47Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se322-jamtlands-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se322-jamtlands-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se322-jamtlands-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se322-jamtlands-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se322-jamtlands-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Jämtlands län on 14 December 2026. In the sample, 70 of 105 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 66.7%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 64 of 333 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **55.0%** with hybrid ML-KEM / **45.0%** without hybrid ML-KEM. Observed in sample: 183 with hybrid ML-KEM, 132 classical TLS 1.3 (39.6%), 18 legacy TLS ≤ 1.2 (5.4%) out of 333 reachable homepages (356 sampled; 23 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **33.3%** with hybrid ML-KEM / **66.7%** without hybrid ML-KEM. Observed in sample: 35 with hybrid ML-KEM, 50 classical TLS 1.3 (47.5%), 20 legacy TLS ≤ 1.2 (19.2%) across 105 reachable organization-hosted endpoints linked to 64 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +21.7 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 333 | 55.0% (183) | 39.6% (132) | 5.4% (18) | 45.0% (150) |
| Online services (organization-hosted subdomains) | 105 | 33.3% (35) | 47.5% (50) | 19.2% (20) | 66.7% (70) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 45.0% without hybrid ML-KEM (95% CI: 42.0% – 48.0%, ±3.0 pp) / 55.0% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 66.7% without hybrid ML-KEM (95% CI: 60.4% – 73.0%, ±6.3 pp) / 33.3% with hybrid ML-KEM.
- **Organization-level operational exposure:** 61.0% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 29 | 44.8% (13) | 37.9% (11) | 17.2% (5) | 55.2% (16) |
| VPN & Remote Access | 19 | 36.8% (7) | 42.1% (8) | 21.1% (4) | 63.2% (12) |
| Webmail & Exchange | 37 | 32.4% (12) | 54.1% (20) | 13.5% (5) | 67.6% (25) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 304 | 54.6% (166) | 40.1% (122) | 5.3% (16) | 45.4% (138) |
| SME & mid-market (Online services) | 74 | 32.4% (24) | 54.1% (40) | 13.5% (10) | 67.6% (50) |
| Public, education & research (Homepages) | 29 | 58.6% (17) | 34.5% (10) | 6.9% (2) | 41.4% (12) |
| Public, education & research (Online services) | 31 | 35.5% (11) | 32.3% (10) | 32.3% (10) | 64.5% (20) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 23 | 56.5% (13) | 34.8% (8) | 8.7% (2) | 43.5% (10) |
| Public & municipal (Online services) | 30 | 33.3% (10) | 33.3% (10) | 33.3% (10) | 66.7% (20) |
| Healthcare & life science (Homepages) | 35 | 60.0% (21) | 37.1% (13) | 2.9% (1) | 40.0% (14) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 262 | 54.2% (142) | 40.1% (105) | 5.7% (15) | 45.8% (120) |
| Tech, industry & other sectors (Online services) | 64 | 29.7% (19) | 57.8% (37) | 12.5% (8) | 70.3% (45) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 356 drawn via disproportionate stratified probability sampling from 512 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (356 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (5 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `12ca3018fa9925bd000904f0`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (94 reachable endpoints) combined with same-domain links from public homepages (11 reachable endpoints). **MX-verified webmail filter:** 38 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 356):** Microsoft 365: 38.2% (136) · Nordic/Managed Webhost: 21.1% (75) · Other Third-Party MX: 15.2% (54) · No MX: 12.1% (43) · Google Workspace: 7.6% (27) · Self-Hosted Domain MX: 5.6% (20) · Cloud Email Security Gateway: 0.3% (1).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (64 of 333 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (35.2%, 37 of 105). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Jämtlands län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se322-jamtlands-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
