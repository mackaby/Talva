# Post-Quantum Readiness in Norrbottens län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Norrbottens län (`SE332`, `se332-norrbottens-lan`)
- **Release ID:** `se332-norrbottens-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:45Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se332-norrbottens-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se332-norrbottens-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se332-norrbottens-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se332-norrbottens-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se332-norrbottens-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Norrbottens län on 14 December 2026. In the sample, 120 of 171 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 70.7%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 98 of 453 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **56.4%** with hybrid ML-KEM / **43.6%** without hybrid ML-KEM. Observed in sample: 257 with hybrid ML-KEM, 183 classical TLS 1.3 (40.6%), 13 legacy TLS ≤ 1.2 (3.0%) out of 453 reachable homepages (500 sampled; 47 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **29.3%** with hybrid ML-KEM / **70.7%** without hybrid ML-KEM. Observed in sample: 51 with hybrid ML-KEM, 81 classical TLS 1.3 (47.8%), 39 legacy TLS ≤ 1.2 (22.8%) across 171 reachable organization-hosted endpoints linked to 98 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +27.1 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 453 | 56.4% (257) | 40.6% (183) | 3.0% (13) | 43.6% (196) |
| Online services (organization-hosted subdomains) | 171 | 29.3% (51) | 47.8% (81) | 22.8% (39) | 70.7% (120) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 43.6% without hybrid ML-KEM (95% CI: 40.5% – 46.7%, ±3.1 pp) / 56.4% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 70.7% without hybrid ML-KEM (95% CI: 64.9% – 76.5%, ±5.8 pp) / 29.3% with hybrid ML-KEM.
- **Organization-level operational exposure:** 62.5% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 20 | 15.0% (3) | 50.0% (10) | 35.0% (7) | 85.0% (17) |
| Portals & E-Services | 52 | 38.5% (20) | 36.5% (19) | 25.0% (13) | 61.5% (32) |
| APIs & Applications | 16 | 31.3% (5) | 37.5% (6) | 31.3% (5) | 68.8% (11) |
| VPN & Remote Access | 39 | 23.1% (9) | 48.7% (19) | 28.2% (11) | 76.9% (30) |
| Webmail & Exchange | 44 | 31.8% (14) | 61.4% (27) | 6.8% (3) | 68.2% (30) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 397 | 55.7% (221) | 41.1% (163) | 3.3% (13) | 44.3% (176) |
| SME & mid-market (Online services) | 126 | 27.0% (34) | 48.4% (61) | 24.6% (31) | 73.0% (92) |
| Public, education & research (Homepages) | 53 | 62.3% (33) | 37.7% (20) | 0.0% (0) | 37.7% (20) |
| Public, education & research (Online services) | 40 | 35.0% (14) | 45.0% (18) | 20.0% (8) | 65.0% (26) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 42 | 59.5% (25) | 40.5% (17) | 0.0% (0) | 40.5% (17) |
| Public & municipal (Online services) | 36 | 36.1% (13) | 44.4% (16) | 19.4% (7) | 63.9% (23) |
| Healthcare & life science (Homepages) | 33 | 48.5% (16) | 45.5% (15) | 6.1% (2) | 51.5% (17) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 355 | 56.3% (200) | 40.6% (144) | 3.1% (11) | 43.7% (155) |
| Tech, industry & other sectors (Online services) | 124 | 28.2% (35) | 49.2% (61) | 22.6% (28) | 71.8% (89) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 drawn via disproportionate stratified probability sampling from 884 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (500 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (4 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `e4aec72e34730827b201e60c`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (153 reachable endpoints) combined with same-domain links from public homepages (18 reachable endpoints). **MX-verified webmail filter:** 63 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 500):** Microsoft 365: 51.2% (256) · No MX: 15.6% (78) · Nordic/Managed Webhost: 14.6% (73) · Other Third-Party MX: 9.8% (49) · Google Workspace: 6.8% (34) · Self-Hosted Domain MX: 2.0% (10).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (98 of 453 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Portals & E-Services* accounts for the largest share (30.4%, 52 of 171). Comparison: *Webmail & Exchange* is at 31.8% with hybrid ML-KEM (6.8% legacy TLS ≤ 1.2), whereas the remaining 127 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 29.1% with hybrid ML-KEM (28.3% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Norrbottens län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se332-norrbottens-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
