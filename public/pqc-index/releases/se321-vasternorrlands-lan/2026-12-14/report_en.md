# Post-Quantum Readiness in Västernorrlands län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Västernorrlands län (`SE321`, `se321-vasternorrlands-lan`)
- **Release ID:** `se321-vasternorrlands-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:51Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se321-vasternorrlands-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se321-vasternorrlands-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se321-vasternorrlands-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se321-vasternorrlands-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se321-vasternorrlands-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Västernorrlands län on 14 December 2026. In the sample, 142 of 216 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 65.1%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 112 of 448 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **58.7%** with hybrid ML-KEM / **41.3%** without hybrid ML-KEM. Observed in sample: 263 with hybrid ML-KEM, 162 classical TLS 1.3 (36.2%), 23 legacy TLS ≤ 1.2 (5.1%) out of 448 reachable homepages (500 sampled; 52 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **34.9%** with hybrid ML-KEM / **65.1%** without hybrid ML-KEM. Observed in sample: 74 with hybrid ML-KEM, 103 classical TLS 1.3 (48.0%), 39 legacy TLS ≤ 1.2 (17.0%) across 216 reachable organization-hosted endpoints linked to 112 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +23.8 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 448 | 58.7% (263) | 36.2% (162) | 5.1% (23) | 41.3% (185) |
| Online services (organization-hosted subdomains) | 216 | 34.9% (74) | 48.0% (103) | 17.0% (39) | 65.1% (142) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 41.3% without hybrid ML-KEM (95% CI: 38.2% – 44.4%, ±3.1 pp) / 58.7% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 65.1% without hybrid ML-KEM (95% CI: 59.3% – 70.9%, ±5.8 pp) / 34.9% with hybrid ML-KEM.
- **Organization-level operational exposure:** 61.8% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 19 | 26.3% (5) | 52.6% (10) | 21.1% (4) | 73.7% (14) |
| Portals & E-Services | 54 | 33.3% (18) | 44.4% (24) | 22.2% (12) | 66.7% (36) |
| APIs & Applications | 31 | 45.2% (14) | 35.5% (11) | 19.4% (6) | 54.8% (17) |
| VPN & Remote Access | 26 | 19.2% (5) | 65.4% (17) | 15.4% (4) | 80.8% (21) |
| Webmail & Exchange | 86 | 37.2% (32) | 47.7% (41) | 15.1% (13) | 62.8% (54) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 397 | 58.7% (233) | 36.0% (143) | 5.3% (21) | 41.3% (164) |
| SME & mid-market (Online services) | 169 | 36.7% (62) | 48.5% (82) | 14.8% (25) | 63.3% (107) |
| Public, education & research (Homepages) | 50 | 58.0% (29) | 38.0% (19) | 4.0% (2) | 42.0% (21) |
| Public, education & research (Online services) | 41 | 24.4% (10) | 46.3% (19) | 29.3% (12) | 75.6% (31) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 35 | 57.1% (20) | 37.1% (13) | 5.7% (2) | 42.9% (15) |
| Public & municipal (Online services) | 32 | 15.6% (5) | 50.0% (16) | 34.4% (11) | 84.4% (27) |
| Healthcare & life science (Homepages) | 39 | 64.1% (25) | 30.8% (12) | 5.1% (2) | 35.9% (14) |
| Healthcare & life science (Online services) | 17 | 47.1% (8) | 23.5% (4) | 29.4% (5) | 52.9% (9) |
| Tech, industry & other sectors (Homepages) | 350 | 59.1% (207) | 35.7% (125) | 5.1% (18) | 40.9% (143) |
| Tech, industry & other sectors (Online services) | 150 | 37.3% (56) | 50.0% (75) | 12.7% (19) | 62.7% (94) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 drawn via disproportionate stratified probability sampling from 892 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (500 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (3 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `ba9ebfd320cbcc6cda56e6b0`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (201 reachable endpoints) combined with same-domain links from public homepages (15 reachable endpoints). **MX-verified webmail filter:** 52 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 500):** Microsoft 365: 35.4% (177) · Nordic/Managed Webhost: 23.2% (116) · Other Third-Party MX: 15.6% (78) · No MX: 13.6% (68) · Self-Hosted Domain MX: 6.0% (30) · Google Workspace: 5.8% (29) · Cloud Email Security Gateway: 0.4% (2).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (112 of 448 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (39.8%, 86 of 216). Comparison: *Webmail & Exchange* is at 37.2% with hybrid ML-KEM (15.1% legacy TLS ≤ 1.2), whereas the remaining 130 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 32.3% with hybrid ML-KEM (20.0% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Västernorrlands län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se321-vasternorrlands-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
