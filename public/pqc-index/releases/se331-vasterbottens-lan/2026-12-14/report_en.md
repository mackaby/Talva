# Post-Quantum Readiness in Västerbottens län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Västerbottens län (`SE331`, `se331-vasterbottens-lan`)
- **Release ID:** `se331-vasterbottens-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:58Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se331-vasterbottens-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se331-vasterbottens-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se331-vasterbottens-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se331-vasterbottens-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se331-vasterbottens-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Västerbottens län on 14 December 2026. In the sample, 111 of 186 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 58.8%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 115 of 454 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **62.6%** with hybrid ML-KEM / **37.4%** without hybrid ML-KEM. Observed in sample: 283 with hybrid ML-KEM, 149 classical TLS 1.3 (33.2%), 22 legacy TLS ≤ 1.2 (4.2%) out of 454 reachable homepages (500 sampled; 46 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **41.2%** with hybrid ML-KEM / **58.8%** without hybrid ML-KEM. Observed in sample: 75 with hybrid ML-KEM, 86 classical TLS 1.3 (46.3%), 25 legacy TLS ≤ 1.2 (12.4%) across 186 reachable organization-hosted endpoints linked to 115 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +21.4 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 454 | 62.6% (283) | 33.2% (149) | 4.2% (22) | 37.4% (171) |
| Online services (organization-hosted subdomains) | 186 | 41.2% (75) | 46.3% (86) | 12.4% (25) | 58.8% (111) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 37.4% without hybrid ML-KEM (95% CI: 34.2% – 40.6%, ±3.2 pp) / 62.6% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 58.8% without hybrid ML-KEM (95% CI: 52.6% – 65.0%, ±6.2 pp) / 41.2% with hybrid ML-KEM.
- **Organization-level operational exposure:** 56.3% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 53 | 34.0% (18) | 50.9% (27) | 15.1% (8) | 66.0% (35) |
| APIs & Applications | 22 | 50.0% (11) | 36.4% (8) | 13.6% (3) | 50.0% (11) |
| VPN & Remote Access | 31 | 25.8% (8) | 51.6% (16) | 22.6% (7) | 74.2% (23) |
| Webmail & Exchange | 66 | 47.0% (31) | 43.9% (29) | 9.1% (6) | 53.0% (35) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 388 | 63.7% (247) | 31.7% (123) | 4.6% (18) | 36.3% (141) |
| SME & mid-market (Online services) | 141 | 47.5% (67) | 40.4% (57) | 12.1% (17) | 52.5% (74) |
| Public, education & research (Homepages) | 61 | 55.7% (34) | 39.3% (24) | 4.9% (3) | 44.3% (27) |
| Public, education & research (Online services) | 42 | 14.3% (6) | 69.0% (29) | 16.7% (7) | 85.7% (36) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 47 | 53.2% (25) | 40.4% (19) | 6.4% (3) | 46.8% (22) |
| Public & municipal (Online services) | 37 | 16.2% (6) | 64.9% (24) | 18.9% (7) | 83.8% (31) |
| Healthcare & life science (Homepages) | 31 | 58.1% (18) | 32.3% (10) | 9.7% (3) | 41.9% (13) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Finance & insurance (Homepages) | 16 | 50.0% (8) | 43.8% (7) | 6.3% (1) | 50.0% (8) |
| Finance & insurance (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 347 | 64.6% (224) | 31.1% (108) | 4.3% (15) | 35.4% (123) |
| Tech, industry & other sectors (Online services) | 130 | 46.9% (61) | 40.8% (53) | 12.3% (16) | 53.1% (69) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 drawn via disproportionate stratified probability sampling from 980 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (500 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (5 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `6333647dbed54ee2eed093a3`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (167 reachable endpoints) combined with same-domain links from public homepages (19 reachable endpoints). **MX-verified webmail filter:** 61 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 500):** Microsoft 365: 43.0% (215) · No MX: 16.4% (82) · Nordic/Managed Webhost: 15.2% (76) · Other Third-Party MX: 10.0% (50) · Google Workspace: 9.2% (46) · Self-Hosted Domain MX: 6.0% (30) · Cloud Email Security Gateway: 0.2% (1).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (115 of 454 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (35.5%, 66 of 186). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Västerbottens län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se331-vasterbottens-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
