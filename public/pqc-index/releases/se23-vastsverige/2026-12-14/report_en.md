# Post-Quantum Readiness in Västsverige (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Västsverige (`SE23`, `se23-vastsverige`)
- **Release ID:** `se23-vastsverige/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:46Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se23-vastsverige/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se23-vastsverige/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se23-vastsverige/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se23-vastsverige/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se23-vastsverige/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Västsverige on 14 December 2026. In the sample, 281 of 478 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 58.2%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 268 of 919 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **54.2%** with hybrid ML-KEM / **45.8%** without hybrid ML-KEM. Observed in sample: 521 with hybrid ML-KEM, 335 classical TLS 1.3 (39.7%), 63 legacy TLS ≤ 1.2 (6.1%) out of 919 reachable homepages (1,000 sampled; 81 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **41.8%** with hybrid ML-KEM / **58.2%** without hybrid ML-KEM. Observed in sample: 197 with hybrid ML-KEM, 200 classical TLS 1.3 (44.3%), 81 legacy TLS ≤ 1.2 (13.9%) across 478 reachable organization-hosted endpoints linked to 268 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +12.4 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 919 | 54.2% (521) | 39.7% (335) | 6.1% (63) | 45.8% (398) |
| Online services (organization-hosted subdomains) | 478 | 41.8% (197) | 44.3% (200) | 13.9% (81) | 58.2% (281) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 45.8% without hybrid ML-KEM (95% CI: 41.2% – 50.4%, ±4.6 pp) / 54.2% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 58.2% without hybrid ML-KEM (95% CI: 51.3% – 65.1%, ±6.9 pp) / 41.8% with hybrid ML-KEM.
- **Organization-level operational exposure:** 51.7% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 46 | 28.3% (13) | 41.3% (19) | 30.4% (14) | 71.7% (33) |
| Portals & E-Services | 142 | 42.3% (60) | 42.3% (60) | 15.5% (22) | 57.7% (82) |
| APIs & Applications | 83 | 57.8% (48) | 30.1% (25) | 12.0% (10) | 42.2% (35) |
| VPN & Remote Access | 89 | 14.6% (13) | 53.9% (48) | 31.5% (28) | 85.4% (76) |
| Webmail & Exchange | 118 | 53.4% (63) | 40.7% (48) | 5.9% (7) | 46.6% (55) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 19 | 68.4% (13) | 21.1% (4) | 10.5% (2) | 31.6% (6) |
| Large enterprise (Online services) | 31 | 38.7% (12) | 54.8% (17) | 6.5% (2) | 61.3% (19) |
| SME & mid-market (Homepages) | 779 | 56.6% (441) | 36.5% (284) | 6.9% (54) | 43.4% (338) |
| SME & mid-market (Online services) | 351 | 47.0% (165) | 39.3% (138) | 13.7% (48) | 53.0% (186) |
| Public, education & research (Homepages) | 121 | 55.4% (67) | 38.8% (47) | 5.8% (7) | 44.6% (54) |
| Public, education & research (Online services) | 96 | 20.8% (20) | 46.9% (45) | 32.3% (31) | 79.2% (76) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 93 | 58.1% (54) | 37.6% (35) | 4.3% (4) | 41.9% (39) |
| Public & municipal (Online services) | 82 | 20.7% (17) | 43.9% (36) | 35.4% (29) | 79.3% (65) |
| Healthcare & life science (Homepages) | 65 | 47.7% (31) | 44.6% (29) | 7.7% (5) | 52.3% (34) |
| Healthcare & life science (Online services) | 28 | 35.7% (10) | 57.1% (16) | 7.1% (2) | 64.3% (18) |
| Finance & insurance (Homepages) | 29 | 79.3% (23) | 17.2% (5) | 3.4% (1) | 20.7% (6) |
| Finance & insurance (Online services) | 15 | 46.7% (7) | 33.3% (5) | 20.0% (3) | 53.3% (8) |
| Tech, industry & other sectors (Homepages) | 711 | 56.7% (403) | 36.1% (257) | 7.2% (51) | 43.3% (308) |
| Tech, industry & other sectors (Online services) | 339 | 47.2% (160) | 39.5% (134) | 13.3% (45) | 52.8% (179) |
| Education & research (Homepages) | 21 | 47.6% (10) | 42.9% (9) | 9.5% (2) | 52.4% (11) |
| Education & research (Online services) | < 15 (withheld) | — | — | — | — |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 1,000 drawn via disproportionate stratified probability sampling from 8,339 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (1,000 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (1 withheld subgroup/service row in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `47265e2955b8323783270c25`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (430 reachable endpoints) combined with same-domain links from public homepages (48 reachable endpoints). **MX-verified webmail filter:** 153 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 1,000):** Microsoft 365: 52.2% (522) · Nordic/Managed Webhost: 16.0% (160) · No MX: 11.1% (111) · Other Third-Party MX: 9.0% (90) · Google Workspace: 8.0% (80) · Self-Hosted Domain MX: 2.6% (26) · Cloud Email Security Gateway: 1.1% (11).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (268 of 919 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Portals & E-Services* accounts for the largest share (29.7%, 142 of 478). Comparison: *Webmail & Exchange* is at 53.4% with hybrid ML-KEM (5.9% legacy TLS ≤ 1.2), whereas the remaining 360 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 37.2% with hybrid ML-KEM (20.6% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Västsverige Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se23-vastsverige/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
