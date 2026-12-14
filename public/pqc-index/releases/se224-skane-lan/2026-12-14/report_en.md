# Post-Quantum Readiness in Skåne län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Skåne län (`SE224`, `se224-skane-lan`)
- **Release ID:** `se224-skane-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:42Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se224-skane-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Skåne län on 14 December 2026. In the sample, 114 of 213 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 55.9%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 127 of 469 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **54.8%** with hybrid ML-KEM / **45.2%** without hybrid ML-KEM. Observed in sample: 273 with hybrid ML-KEM, 171 classical TLS 1.3 (40.8%), 25 legacy TLS ≤ 1.2 (4.4%) out of 469 reachable homepages (500 sampled; 31 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **44.1%** with hybrid ML-KEM / **55.9%** without hybrid ML-KEM. Observed in sample: 99 with hybrid ML-KEM, 85 classical TLS 1.3 (45.3%), 29 legacy TLS ≤ 1.2 (10.6%) across 213 reachable organization-hosted endpoints linked to 127 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +10.7 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 469 | 54.8% (273) | 40.8% (171) | 4.4% (25) | 45.2% (196) |
| Online services (organization-hosted subdomains) | 213 | 44.1% (99) | 45.3% (85) | 10.6% (29) | 55.9% (114) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 45.2% without hybrid ML-KEM (95% CI: 40.1% – 50.3%, ±5.1 pp) / 54.8% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 55.9% without hybrid ML-KEM (95% CI: 45.4% – 66.4%, ±10.5 pp) / 44.1% with hybrid ML-KEM.
- **Organization-level operational exposure:** 55.1% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 19 | 47.4% (9) | 31.6% (6) | 21.1% (4) | 52.6% (10) |
| Portals & E-Services | 63 | 47.6% (30) | 38.1% (24) | 14.3% (9) | 52.4% (33) |
| APIs & Applications | 34 | 61.8% (21) | 23.5% (8) | 14.7% (5) | 38.2% (13) |
| VPN & Remote Access | 33 | 30.3% (10) | 45.5% (15) | 24.2% (8) | 69.7% (23) |
| Webmail & Exchange | 64 | 45.3% (29) | 50.0% (32) | 4.7% (3) | 54.7% (35) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 394 | 57.6% (227) | 37.6% (148) | 4.8% (19) | 42.4% (167) |
| SME & mid-market (Online services) | 182 | 47.8% (87) | 38.5% (70) | 13.7% (25) | 52.2% (95) |
| Public, education & research (Homepages) | 63 | 60.3% (38) | 33.3% (21) | 6.3% (4) | 39.7% (25) |
| Public, education & research (Online services) | 28 | 42.9% (12) | 42.9% (12) | 14.3% (4) | 57.1% (16) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 41 | 65.9% (27) | 29.3% (12) | 4.9% (2) | 34.1% (14) |
| Public & municipal (Online services) | 18 | 33.3% (6) | 44.4% (8) | 22.2% (4) | 66.7% (12) |
| Healthcare & life science (Homepages) | 45 | 55.6% (25) | 42.2% (19) | 2.2% (1) | 44.4% (20) |
| Healthcare & life science (Online services) | 17 | 41.2% (7) | 58.8% (10) | 0.0% (0) | 58.8% (10) |
| Tech, industry & other sectors (Homepages) | 351 | 58.1% (204) | 36.5% (128) | 5.4% (19) | 41.9% (147) |
| Tech, industry & other sectors (Online services) | 157 | 45.2% (71) | 38.9% (61) | 15.9% (25) | 54.8% (86) |
| Education & research (Homepages) | 20 | 55.0% (11) | 35.0% (7) | 10.0% (2) | 45.0% (9) |
| Education & research (Online services) | < 15 (withheld) | — | — | — | — |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 drawn via disproportionate stratified probability sampling from 6,095 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (500 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (3 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `e97fd81e4ffc98c4e17ca39f`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (191 reachable endpoints) combined with same-domain links from public homepages (22 reachable endpoints). **MX-verified webmail filter:** 73 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 500):** Microsoft 365: 45.4% (227) · Nordic/Managed Webhost: 17.8% (89) · Google Workspace: 11.8% (59) · Other Third-Party MX: 10.6% (53) · No MX: 8.0% (40) · Self-Hosted Domain MX: 4.8% (24) · Cloud Email Security Gateway: 1.6% (8).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (127 of 469 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (30.0%, 64 of 213). Comparison: *Webmail & Exchange* is at 45.3% with hybrid ML-KEM (4.7% legacy TLS ≤ 1.2), whereas the remaining 149 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 47.0% with hybrid ML-KEM (17.4% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Skåne län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se224-skane-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
