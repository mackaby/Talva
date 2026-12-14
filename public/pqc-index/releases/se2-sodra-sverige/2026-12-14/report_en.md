# Post-Quantum Readiness in Södra Sverige (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Södra Sverige (`SE2`, `se2-sodra-sverige`)
- **Release ID:** `se2-sodra-sverige/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:53Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se2-sodra-sverige/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Södra Sverige on 14 December 2026. In the sample, 881 of 1,453 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 58.6%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 863 of 3,241 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **54.1%** with hybrid ML-KEM / **45.9%** without hybrid ML-KEM. Observed in sample: 1,777 with hybrid ML-KEM, 1,286 classical TLS 1.3 (40.6%), 178 legacy TLS ≤ 1.2 (5.3%) out of 3,241 reachable homepages (3,526 sampled; 285 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **41.4%** with hybrid ML-KEM / **58.6%** without hybrid ML-KEM. Observed in sample: 572 with hybrid ML-KEM, 617 classical TLS 1.3 (44.9%), 264 legacy TLS ≤ 1.2 (13.7%) across 1,453 reachable organization-hosted endpoints linked to 863 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +12.7 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 3,241 | 54.1% (1,777) | 40.6% (1,286) | 5.3% (178) | 45.9% (1,464) |
| Online services (organization-hosted subdomains) | 1,453 | 41.4% (572) | 44.9% (617) | 13.7% (264) | 58.6% (881) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 45.9% without hybrid ML-KEM (95% CI: 43.2% – 48.6%, ±2.7 pp) / 54.1% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 58.6% without hybrid ML-KEM (95% CI: 53.8% – 63.4%, ±4.8 pp) / 41.4% with hybrid ML-KEM.
- **Organization-level operational exposure:** 54.4% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 116 | 32.8% (38) | 37.1% (43) | 30.2% (35) | 67.2% (78) |
| Portals & E-Services | 392 | 40.8% (160) | 38.5% (151) | 20.7% (81) | 59.2% (232) |
| APIs & Applications | 213 | 49.8% (106) | 34.7% (74) | 15.5% (33) | 50.2% (107) |
| VPN & Remote Access | 267 | 22.5% (60) | 47.9% (128) | 29.6% (79) | 77.5% (207) |
| Webmail & Exchange | 465 | 44.7% (208) | 47.5% (221) | 7.7% (36) | 55.3% (257) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 49 | 65.3% (32) | 24.5% (12) | 10.2% (5) | 34.7% (17) |
| Large enterprise (Online services) | 50 | 48.0% (24) | 46.0% (23) | 6.0% (3) | 52.0% (26) |
| SME & mid-market (Homepages) | 2,813 | 54.5% (1,534) | 40.4% (1,136) | 5.1% (143) | 45.5% (1,279) |
| SME & mid-market (Online services) | 1,121 | 41.8% (469) | 42.4% (475) | 15.8% (177) | 58.2% (652) |
| Public, education & research (Homepages) | 379 | 55.7% (211) | 36.4% (138) | 7.9% (30) | 44.3% (168) |
| Public, education & research (Online services) | 282 | 28.0% (79) | 42.2% (119) | 29.8% (84) | 72.0% (203) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 291 | 55.0% (160) | 36.4% (106) | 8.6% (25) | 45.0% (131) |
| Public & municipal (Online services) | 241 | 26.1% (63) | 39.8% (96) | 34.0% (82) | 73.9% (178) |
| Healthcare & life science (Homepages) | 247 | 55.5% (137) | 41.7% (103) | 2.8% (7) | 44.5% (110) |
| Healthcare & life science (Online services) | 88 | 31.8% (28) | 61.4% (54) | 6.8% (6) | 68.2% (60) |
| Finance & insurance (Homepages) | 90 | 64.4% (58) | 32.2% (29) | 3.3% (3) | 35.6% (32) |
| Finance & insurance (Online services) | 34 | 61.8% (21) | 26.5% (9) | 11.8% (4) | 38.2% (13) |
| Tech, industry & other sectors (Homepages) | 2,543 | 54.3% (1,380) | 40.3% (1,024) | 5.5% (139) | 45.7% (1,163) |
| Tech, industry & other sectors (Online services) | 1,051 | 42.2% (444) | 41.6% (437) | 16.2% (170) | 57.8% (607) |
| Education & research (Homepages) | 70 | 60.0% (42) | 34.3% (24) | 5.7% (4) | 40.0% (28) |
| Education & research (Online services) | 39 | 41.0% (16) | 53.8% (21) | 5.1% (2) | 59.0% (23) |

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 3,526 drawn via disproportionate stratified probability sampling from 18,449 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (3,526 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (0 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `8b41db2a1bfb0ac898dd9eb4`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (1,311 reachable endpoints) combined with same-domain links from public homepages (142 reachable endpoints). **MX-verified webmail filter:** 447 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 3,526):** Microsoft 365: 45.5% (1,606) · Nordic/Managed Webhost: 18.7% (658) · No MX: 11.6% (409) · Other Third-Party MX: 11.3% (397) · Google Workspace: 7.6% (268) · Self-Hosted Domain MX: 4.3% (152) · Cloud Email Security Gateway: 1.0% (36).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (863 of 3,241 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (32.0%, 465 of 1,453). Comparison: *Webmail & Exchange* is at 44.7% with hybrid ML-KEM (7.7% legacy TLS ≤ 1.2), whereas the remaining 988 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 36.8% with hybrid ML-KEM (23.1% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Södra Sverige Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se2-sodra-sverige/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
