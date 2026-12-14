# Post-Quantum Readiness in Kronobergs län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Kronobergs län (`SE212`, `se212-kronobergs-lan`)
- **Release ID:** `se212-kronobergs-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:32Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se212-kronobergs-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se212-kronobergs-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se212-kronobergs-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se212-kronobergs-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se212-kronobergs-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Kronobergs län on 14 December 2026. In the sample, 112 of 192 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 57.3%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 128 of 468 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **54.8%** with hybrid ML-KEM / **45.2%** without hybrid ML-KEM. Observed in sample: 257 with hybrid ML-KEM, 193 classical TLS 1.3 (41.6%), 18 legacy TLS ≤ 1.2 (3.6%) out of 468 reachable homepages (500 sampled; 32 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **42.7%** with hybrid ML-KEM / **57.3%** without hybrid ML-KEM. Observed in sample: 80 with hybrid ML-KEM, 73 classical TLS 1.3 (37.8%), 39 legacy TLS ≤ 1.2 (19.5%) across 192 reachable organization-hosted endpoints linked to 128 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +12.1 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 468 | 54.8% (257) | 41.6% (193) | 3.6% (18) | 45.2% (211) |
| Online services (organization-hosted subdomains) | 192 | 42.7% (80) | 37.8% (73) | 19.5% (39) | 57.3% (112) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 45.2% without hybrid ML-KEM (95% CI: 42.3% – 48.1%, ±2.9 pp) / 54.8% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 57.3% without hybrid ML-KEM (95% CI: 51.9% – 62.7%, ±5.4 pp) / 42.7% with hybrid ML-KEM.
- **Organization-level operational exposure:** 58.1% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 49 | 46.9% (23) | 32.7% (16) | 20.4% (10) | 53.1% (26) |
| APIs & Applications | 23 | 39.1% (9) | 39.1% (9) | 21.7% (5) | 60.9% (14) |
| VPN & Remote Access | 37 | 21.6% (8) | 40.5% (15) | 37.8% (14) | 78.4% (29) |
| Webmail & Exchange | 70 | 52.9% (37) | 38.6% (27) | 8.6% (6) | 47.1% (33) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 428 | 53.7% (230) | 43.0% (184) | 3.3% (14) | 46.3% (198) |
| SME & mid-market (Online services) | 161 | 41.0% (66) | 39.1% (63) | 19.9% (32) | 59.0% (95) |
| Public, education & research (Homepages) | 37 | 70.3% (26) | 18.9% (7) | 10.8% (4) | 29.7% (11) |
| Public, education & research (Online services) | 24 | 33.3% (8) | 41.7% (10) | 25.0% (6) | 66.7% (16) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 29 | 72.4% (21) | 13.8% (4) | 13.8% (4) | 27.6% (8) |
| Public & municipal (Online services) | 19 | 42.1% (8) | 26.3% (5) | 31.6% (6) | 57.9% (11) |
| Healthcare & life science (Homepages) | 38 | 55.3% (21) | 44.7% (17) | 0.0% (0) | 44.7% (17) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 385 | 53.5% (206) | 42.9% (165) | 3.6% (14) | 46.5% (179) |
| Tech, industry & other sectors (Online services) | 155 | 43.2% (67) | 37.4% (58) | 19.4% (30) | 56.8% (88) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 drawn via disproportionate stratified probability sampling from 841 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (500 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (5 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `d8a65a5c83ffe51fa796467e`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (178 reachable endpoints) combined with same-domain links from public homepages (14 reachable endpoints). **MX-verified webmail filter:** 65 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 500):** Microsoft 365: 46.6% (233) · Nordic/Managed Webhost: 20.0% (100) · No MX: 12.2% (61) · Other Third-Party MX: 9.2% (46) · Google Workspace: 6.4% (32) · Self-Hosted Domain MX: 4.4% (22) · Cloud Email Security Gateway: 1.2% (6).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (128 of 468 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (36.5%, 70 of 192). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Kronobergs län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se212-kronobergs-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
