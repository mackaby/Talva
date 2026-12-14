# Post-Quantum Readiness in Örebro län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Örebro län (`SE124`, `se124-orebro-lan`)
- **Release ID:** `se124-orebro-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:45Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se124-orebro-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se124-orebro-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se124-orebro-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se124-orebro-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se124-orebro-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Örebro län on 14 December 2026. In the sample, 112 of 166 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 64.0%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 102 of 456 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **56.9%** with hybrid ML-KEM / **43.1%** without hybrid ML-KEM. Observed in sample: 262 with hybrid ML-KEM, 180 classical TLS 1.3 (40.5%), 14 legacy TLS ≤ 1.2 (2.6%) out of 456 reachable homepages (500 sampled; 44 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **36.0%** with hybrid ML-KEM / **64.0%** without hybrid ML-KEM. Observed in sample: 54 with hybrid ML-KEM, 80 classical TLS 1.3 (44.5%), 32 legacy TLS ≤ 1.2 (19.5%) across 166 reachable organization-hosted endpoints linked to 102 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +20.9 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 456 | 56.9% (262) | 40.5% (180) | 2.6% (14) | 43.1% (194) |
| Online services (organization-hosted subdomains) | 166 | 36.0% (54) | 44.5% (80) | 19.5% (32) | 64.0% (112) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 43.1% without hybrid ML-KEM (95% CI: 39.3% – 46.9%, ±3.8 pp) / 56.9% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 64.0% without hybrid ML-KEM (95% CI: 56.7% – 71.3%, ±7.3 pp) / 36.0% with hybrid ML-KEM.
- **Organization-level operational exposure:** 61.7% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 51 | 31.4% (16) | 45.1% (23) | 23.5% (12) | 68.6% (35) |
| APIs & Applications | 23 | 26.1% (6) | 60.9% (14) | 13.0% (3) | 73.9% (17) |
| VPN & Remote Access | 32 | 21.9% (7) | 46.9% (15) | 31.3% (10) | 78.1% (25) |
| Webmail & Exchange | 53 | 43.4% (23) | 45.3% (24) | 11.3% (6) | 56.6% (30) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 391 | 57.8% (226) | 38.9% (152) | 3.3% (13) | 42.2% (165) |
| SME & mid-market (Online services) | 121 | 33.9% (41) | 49.6% (60) | 16.5% (20) | 66.1% (80) |
| Public, education & research (Homepages) | 61 | 55.7% (34) | 42.6% (26) | 1.6% (1) | 44.3% (27) |
| Public, education & research (Online services) | 43 | 30.2% (13) | 41.9% (18) | 27.9% (12) | 69.8% (30) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 44 | 56.8% (25) | 40.9% (18) | 2.3% (1) | 43.2% (19) |
| Public & municipal (Online services) | 36 | 30.6% (11) | 36.1% (13) | 33.3% (12) | 69.4% (25) |
| Healthcare & life science (Homepages) | 33 | 54.5% (18) | 39.4% (13) | 6.1% (2) | 45.5% (15) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Finance & insurance (Homepages) | 17 | 64.7% (11) | 35.3% (6) | 0.0% (0) | 35.3% (6) |
| Finance & insurance (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 349 | 58.2% (203) | 38.7% (135) | 3.2% (11) | 41.8% (146) |
| Tech, industry & other sectors (Online services) | 117 | 32.5% (38) | 51.3% (60) | 16.2% (19) | 67.5% (79) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 drawn via disproportionate stratified probability sampling from 1,144 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (500 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (5 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `015c128671b40958b4e4e7d9`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (147 reachable endpoints) combined with same-domain links from public homepages (19 reachable endpoints). **MX-verified webmail filter:** 86 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 500):** Microsoft 365: 51.2% (256) · Nordic/Managed Webhost: 16.6% (83) · No MX: 11.2% (56) · Other Third-Party MX: 8.4% (42) · Google Workspace: 7.4% (37) · Self-Hosted Domain MX: 3.8% (19) · Cloud Email Security Gateway: 1.4% (7).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (102 of 456 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (31.9%, 53 of 166). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Örebro län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se124-orebro-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
