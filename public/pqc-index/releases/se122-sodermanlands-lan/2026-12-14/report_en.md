# Post-Quantum Readiness in Södermanlands län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Södermanlands län (`SE122`, `se122-sodermanlands-lan`)
- **Release ID:** `se122-sodermanlands-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:40Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se122-sodermanlands-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se122-sodermanlands-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se122-sodermanlands-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se122-sodermanlands-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se122-sodermanlands-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Södermanlands län on 14 December 2026. In the sample, 94 of 151 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 61.7%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 91 of 448 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **53.7%** with hybrid ML-KEM / **46.3%** without hybrid ML-KEM. Observed in sample: 240 with hybrid ML-KEM, 169 classical TLS 1.3 (38.0%), 39 legacy TLS ≤ 1.2 (8.3%) out of 448 reachable homepages (500 sampled; 52 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **38.3%** with hybrid ML-KEM / **61.7%** without hybrid ML-KEM. Observed in sample: 57 with hybrid ML-KEM, 70 classical TLS 1.3 (46.5%), 24 legacy TLS ≤ 1.2 (15.2%) across 151 reachable organization-hosted endpoints linked to 91 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +15.4 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 448 | 53.7% (240) | 38.0% (169) | 8.3% (39) | 46.3% (208) |
| Online services (organization-hosted subdomains) | 151 | 38.3% (57) | 46.5% (70) | 15.2% (24) | 61.7% (94) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 46.3% without hybrid ML-KEM (95% CI: 43.1% – 49.5%, ±3.2 pp) / 53.7% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 61.7% without hybrid ML-KEM (95% CI: 55.3% – 68.1%, ±6.4 pp) / 38.3% with hybrid ML-KEM.
- **Organization-level operational exposure:** 57.4% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 46 | 52.2% (24) | 32.6% (15) | 15.2% (7) | 47.8% (22) |
| APIs & Applications | 18 | 27.8% (5) | 66.7% (12) | 5.6% (1) | 72.2% (13) |
| VPN & Remote Access | 21 | 19.0% (4) | 57.1% (12) | 23.8% (5) | 81.0% (17) |
| Webmail & Exchange | 56 | 37.5% (21) | 48.2% (27) | 14.3% (8) | 62.5% (35) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 393 | 54.7% (215) | 36.4% (143) | 8.9% (35) | 45.3% (178) |
| SME & mid-market (Online services) | 117 | 41.0% (48) | 47.9% (56) | 11.1% (13) | 59.0% (69) |
| Public, education & research (Homepages) | 54 | 44.4% (24) | 48.1% (26) | 7.4% (4) | 55.6% (30) |
| Public, education & research (Online services) | 34 | 26.5% (9) | 41.2% (14) | 32.4% (11) | 73.5% (25) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 39 | 41.0% (16) | 48.7% (19) | 10.3% (4) | 59.0% (23) |
| Public & municipal (Online services) | 32 | 28.1% (9) | 37.5% (12) | 34.4% (11) | 71.9% (23) |
| Healthcare & life science (Homepages) | 45 | 55.6% (25) | 37.8% (17) | 6.7% (3) | 44.4% (20) |
| Healthcare & life science (Online services) | 15 | 60.0% (9) | 26.7% (4) | 13.3% (2) | 40.0% (6) |
| Tech, industry & other sectors (Homepages) | 342 | 53.8% (184) | 37.4% (128) | 8.8% (30) | 46.2% (158) |
| Tech, industry & other sectors (Online services) | 103 | 37.9% (39) | 51.5% (53) | 10.7% (11) | 62.1% (64) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 drawn via disproportionate stratified probability sampling from 920 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (500 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (4 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `5d92a3c9621334a40d1eb4fd`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (133 reachable endpoints) combined with same-domain links from public homepages (18 reachable endpoints). **MX-verified webmail filter:** 49 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 500):** Microsoft 365: 43.8% (219) · Nordic/Managed Webhost: 19.8% (99) · No MX: 14.4% (72) · Other Third-Party MX: 9.8% (49) · Google Workspace: 5.8% (29) · Self-Hosted Domain MX: 5.6% (28) · Cloud Email Security Gateway: 0.8% (4).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (91 of 448 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (37.1%, 56 of 151). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Södermanlands län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se122-sodermanlands-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
