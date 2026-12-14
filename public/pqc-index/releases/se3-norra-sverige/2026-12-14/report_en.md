# Post-Quantum Readiness in Norra Sverige (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Norra Sverige (`SE3`, `se3-norra-sverige`)
- **Release ID:** `se3-norra-sverige/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:58Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se3-norra-sverige/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Norra Sverige on 14 December 2026. In the sample, 783 of 1,218 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 62.9%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 699 of 3,057 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **57.4%** with hybrid ML-KEM / **42.6%** without hybrid ML-KEM. Observed in sample: 1,764 with hybrid ML-KEM, 1,166 classical TLS 1.3 (38.6%), 127 legacy TLS ≤ 1.2 (3.9%) out of 3,057 reachable homepages (3,356 sampled; 299 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **37.1%** with hybrid ML-KEM / **62.9%** without hybrid ML-KEM. Observed in sample: 435 with hybrid ML-KEM, 542 classical TLS 1.3 (44.3%), 241 legacy TLS ≤ 1.2 (18.6%) across 1,218 reachable organization-hosted endpoints linked to 699 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +20.3 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 3,057 | 57.4% (1,764) | 38.6% (1,166) | 3.9% (127) | 42.6% (1,293) |
| Online services (organization-hosted subdomains) | 1,218 | 37.1% (435) | 44.3% (542) | 18.6% (241) | 62.9% (783) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 42.6% without hybrid ML-KEM (95% CI: 41.3% – 43.9%, ±1.3 pp) / 57.4% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 62.9% without hybrid ML-KEM (95% CI: 60.4% – 65.4%, ±2.5 pp) / 37.1% with hybrid ML-KEM.
- **Organization-level operational exposure:** 57.7% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 115 | 26.1% (30) | 46.1% (53) | 27.8% (32) | 73.9% (85) |
| Portals & E-Services | 336 | 35.4% (119) | 39.6% (133) | 25.0% (84) | 64.6% (217) |
| APIs & Applications | 139 | 42.4% (59) | 39.6% (55) | 18.0% (25) | 57.6% (80) |
| VPN & Remote Access | 220 | 22.7% (50) | 50.9% (112) | 26.4% (58) | 77.3% (170) |
| Webmail & Exchange | 408 | 43.4% (177) | 46.3% (189) | 10.3% (42) | 56.6% (231) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 19 | 73.7% (14) | 21.1% (4) | 5.3% (1) | 26.3% (5) |
| Large enterprise (Online services) | 30 | 36.7% (11) | 36.7% (11) | 26.7% (8) | 63.3% (19) |
| SME & mid-market (Homepages) | 2,672 | 57.0% (1,523) | 38.7% (1,034) | 4.3% (115) | 43.0% (1,149) |
| SME & mid-market (Online services) | 902 | 39.1% (353) | 45.3% (409) | 15.5% (140) | 60.9% (549) |
| Public, education & research (Homepages) | 366 | 62.0% (227) | 35.0% (128) | 3.0% (11) | 38.0% (139) |
| Public, education & research (Online services) | 286 | 24.8% (71) | 42.7% (122) | 32.5% (93) | 75.2% (215) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 273 | 61.2% (167) | 35.2% (96) | 3.7% (10) | 38.8% (106) |
| Public & municipal (Online services) | 238 | 21.4% (51) | 44.1% (105) | 34.5% (82) | 78.6% (187) |
| Healthcare & life science (Homepages) | 250 | 58.8% (147) | 36.4% (91) | 4.8% (12) | 41.2% (103) |
| Healthcare & life science (Online services) | 60 | 53.3% (32) | 30.0% (18) | 16.7% (10) | 46.7% (28) |
| Finance & insurance (Homepages) | 85 | 54.1% (46) | 41.2% (35) | 4.7% (4) | 45.9% (39) |
| Finance & insurance (Online services) | 25 | 28.0% (7) | 40.0% (10) | 32.0% (8) | 72.0% (18) |
| Tech, industry & other sectors (Homepages) | 2,377 | 57.3% (1,361) | 38.5% (916) | 4.2% (100) | 42.7% (1,016) |
| Tech, industry & other sectors (Online services) | 853 | 38.7% (330) | 46.0% (392) | 15.4% (131) | 61.3% (523) |
| Education & research (Homepages) | 72 | 59.7% (43) | 38.9% (28) | 1.4% (1) | 40.3% (29) |
| Education & research (Online services) | 42 | 35.7% (15) | 40.5% (17) | 23.8% (10) | 64.3% (27) |

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 3,356 drawn via disproportionate stratified probability sampling from 6,383 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (3,356 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (0 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `b383a13636dde6d4371fee14`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (1,085 reachable endpoints) combined with same-domain links from public homepages (133 reachable endpoints). **MX-verified webmail filter:** 391 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 3,356):** Microsoft 365: 43.9% (1,473) · Nordic/Managed Webhost: 18.7% (628) · No MX: 13.9% (466) · Other Third-Party MX: 11.7% (394) · Google Workspace: 6.8% (227) · Self-Hosted Domain MX: 4.7% (159) · Cloud Email Security Gateway: 0.3% (9).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (699 of 3,057 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (33.5%, 408 of 1,218). Comparison: *Webmail & Exchange* is at 43.4% with hybrid ML-KEM (10.3% legacy TLS ≤ 1.2), whereas the remaining 810 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 31.9% with hybrid ML-KEM (24.6% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Norra Sverige Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se3-norra-sverige/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
