# Post-Quantum Readiness in Övre Norrland (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Övre Norrland (`SE33`, `se33-ovre-norrland`)
- **Release ID:** `se33-ovre-norrland/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:58Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se33-ovre-norrland/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se33-ovre-norrland/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se33-ovre-norrland/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se33-ovre-norrland/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se33-ovre-norrland/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Övre Norrland on 14 December 2026. In the sample, 231 of 357 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 64.2%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 213 of 907 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **59.6%** with hybrid ML-KEM / **40.4%** without hybrid ML-KEM. Observed in sample: 540 with hybrid ML-KEM, 332 classical TLS 1.3 (36.7%), 35 legacy TLS ≤ 1.2 (3.6%) out of 907 reachable homepages (1,000 sampled; 93 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **35.8%** with hybrid ML-KEM / **64.2%** without hybrid ML-KEM. Observed in sample: 126 with hybrid ML-KEM, 167 classical TLS 1.3 (47.0%), 64 legacy TLS ≤ 1.2 (17.2%) across 357 reachable organization-hosted endpoints linked to 213 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +23.8 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 907 | 59.6% (540) | 36.7% (332) | 3.6% (35) | 40.4% (367) |
| Online services (organization-hosted subdomains) | 357 | 35.8% (126) | 47.0% (167) | 17.2% (64) | 64.2% (231) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 40.4% without hybrid ML-KEM (95% CI: 38.2% – 42.6%, ±2.2 pp) / 59.6% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 64.2% without hybrid ML-KEM (95% CI: 59.8% – 68.6%, ±4.4 pp) / 35.8% with hybrid ML-KEM.
- **Organization-level operational exposure:** 59.0% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 34 | 29.4% (10) | 47.1% (16) | 23.5% (8) | 70.6% (24) |
| Portals & E-Services | 105 | 36.2% (38) | 43.8% (46) | 20.0% (21) | 63.8% (67) |
| APIs & Applications | 38 | 42.1% (16) | 36.8% (14) | 21.1% (8) | 57.9% (22) |
| VPN & Remote Access | 70 | 24.3% (17) | 50.0% (35) | 25.7% (18) | 75.7% (53) |
| Webmail & Exchange | 110 | 40.9% (45) | 50.9% (56) | 8.2% (9) | 59.1% (65) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 785 | 59.6% (468) | 36.4% (286) | 3.9% (31) | 40.4% (317) |
| SME & mid-market (Online services) | 267 | 37.8% (101) | 44.2% (118) | 18.0% (48) | 62.2% (166) |
| Public, education & research (Homepages) | 114 | 58.8% (67) | 38.6% (44) | 2.6% (3) | 41.2% (47) |
| Public, education & research (Online services) | 82 | 24.4% (20) | 57.3% (47) | 18.3% (15) | 75.6% (62) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 89 | 56.2% (50) | 40.4% (36) | 3.4% (3) | 43.8% (39) |
| Public & municipal (Online services) | 73 | 26.0% (19) | 54.8% (40) | 19.2% (14) | 74.0% (54) |
| Healthcare & life science (Homepages) | 64 | 53.1% (34) | 39.1% (25) | 7.8% (5) | 46.9% (30) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Finance & insurance (Homepages) | 28 | 57.1% (16) | 39.3% (11) | 3.6% (1) | 42.9% (12) |
| Finance & insurance (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 702 | 60.4% (424) | 35.9% (252) | 3.7% (26) | 39.6% (278) |
| Tech, industry & other sectors (Online services) | 254 | 37.8% (96) | 44.9% (114) | 17.3% (44) | 62.2% (158) |
| Education & research (Homepages) | 24 | 66.7% (16) | 33.3% (8) | 0.0% (0) | 33.3% (8) |
| Education & research (Online services) | < 15 (withheld) | — | — | — | — |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 1,000 drawn via disproportionate stratified probability sampling from 1,864 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (1,000 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (4 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `a8c0b9ce03cc8f46edf81213`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (320 reachable endpoints) combined with same-domain links from public homepages (37 reachable endpoints). **MX-verified webmail filter:** 124 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 1,000):** Microsoft 365: 47.1% (471) · No MX: 16.0% (160) · Nordic/Managed Webhost: 14.9% (149) · Other Third-Party MX: 9.9% (99) · Google Workspace: 8.0% (80) · Self-Hosted Domain MX: 4.0% (40) · Cloud Email Security Gateway: 0.1% (1).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (213 of 907 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (30.8%, 110 of 357). Comparison: *Webmail & Exchange* is at 40.9% with hybrid ML-KEM (8.2% legacy TLS ≤ 1.2), whereas the remaining 247 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 32.8% with hybrid ML-KEM (22.3% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Övre Norrland Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se33-ovre-norrland/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
