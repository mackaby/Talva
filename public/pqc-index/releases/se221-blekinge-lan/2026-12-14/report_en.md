# Post-Quantum Readiness in Blekinge län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Blekinge län (`SE221`, `se221-blekinge-lan`)
- **Release ID:** `se221-blekinge-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:41Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se221-blekinge-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se221-blekinge-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se221-blekinge-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se221-blekinge-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se221-blekinge-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Blekinge län on 14 December 2026. In the sample, 84 of 122 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 68.7%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 78 of 311 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **47.0%** with hybrid ML-KEM / **53.0%** without hybrid ML-KEM. Observed in sample: 146 with hybrid ML-KEM, 155 classical TLS 1.3 (49.8%), 10 legacy TLS ≤ 1.2 (3.2%) out of 311 reachable homepages (345 sampled; 34 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **31.3%** with hybrid ML-KEM / **68.7%** without hybrid ML-KEM. Observed in sample: 38 with hybrid ML-KEM, 67 classical TLS 1.3 (54.8%), 17 legacy TLS ≤ 1.2 (13.9%) across 122 reachable organization-hosted endpoints linked to 78 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +15.7 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 311 | 47.0% (146) | 49.8% (155) | 3.2% (10) | 53.0% (165) |
| Online services (organization-hosted subdomains) | 122 | 31.3% (38) | 54.8% (67) | 13.9% (17) | 68.7% (84) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 53.0% without hybrid ML-KEM (95% CI: 50.0% – 56.0%, ±3.0 pp) / 47.0% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 68.7% without hybrid ML-KEM (95% CI: 63.2% – 74.2%, ±5.5 pp) / 31.3% with hybrid ML-KEM.
- **Organization-level operational exposure:** 66.5% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 24 | 50.0% (12) | 29.2% (7) | 20.8% (5) | 50.0% (12) |
| VPN & Remote Access | 23 | 8.7% (2) | 73.9% (17) | 17.4% (4) | 91.3% (21) |
| Webmail & Exchange | 58 | 22.4% (13) | 63.8% (37) | 13.8% (8) | 77.6% (45) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 279 | 45.5% (127) | 50.9% (142) | 3.6% (10) | 54.5% (152) |
| SME & mid-market (Online services) | 91 | 26.4% (24) | 59.3% (54) | 14.3% (13) | 73.6% (67) |
| Public, education & research (Homepages) | 29 | 58.6% (17) | 41.4% (12) | 0.0% (0) | 41.4% (12) |
| Public, education & research (Online services) | 25 | 40.0% (10) | 44.0% (11) | 16.0% (4) | 60.0% (15) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 26 | 53.8% (14) | 46.2% (12) | 0.0% (0) | 46.2% (12) |
| Public & municipal (Online services) | 19 | 26.3% (5) | 52.6% (10) | 21.1% (4) | 73.7% (14) |
| Healthcare & life science (Homepages) | 31 | 61.3% (19) | 38.7% (12) | 0.0% (0) | 38.7% (12) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 243 | 43.2% (105) | 52.7% (128) | 4.1% (10) | 56.8% (138) |
| Tech, industry & other sectors (Online services) | 86 | 30.2% (26) | 54.7% (47) | 15.1% (13) | 69.8% (60) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 345 drawn via disproportionate stratified probability sampling from 496 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (345 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (6 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `cf85150a693cfa6fb6743021`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (111 reachable endpoints) combined with same-domain links from public homepages (11 reachable endpoints). **MX-verified webmail filter:** 19 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 345):** Microsoft 365: 32.8% (113) · Nordic/Managed Webhost: 20.3% (70) · Other Third-Party MX: 18.6% (64) · No MX: 13.0% (45) · Google Workspace: 9.3% (32) · Self-Hosted Domain MX: 5.5% (19) · Cloud Email Security Gateway: 0.6% (2).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (78 of 311 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (47.5%, 58 of 122). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Blekinge län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se221-blekinge-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
