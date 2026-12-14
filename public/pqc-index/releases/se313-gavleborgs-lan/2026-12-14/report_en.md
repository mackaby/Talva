# Post-Quantum Readiness in Gävleborgs län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Gävleborgs län (`SE313`, `se313-gavleborgs-lan`)
- **Release ID:** `se313-gavleborgs-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:40Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se313-gavleborgs-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se313-gavleborgs-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se313-gavleborgs-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se313-gavleborgs-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se313-gavleborgs-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Gävleborgs län on 14 December 2026. In the sample, 76 of 147 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 48.7%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 88 of 455 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **57.9%** with hybrid ML-KEM / **42.1%** without hybrid ML-KEM. Observed in sample: 263 with hybrid ML-KEM, 174 classical TLS 1.3 (38.5%), 18 legacy TLS ≤ 1.2 (3.7%) out of 455 reachable homepages (500 sampled; 45 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **51.3%** with hybrid ML-KEM / **48.7%** without hybrid ML-KEM. Observed in sample: 71 with hybrid ML-KEM, 54 classical TLS 1.3 (34.7%), 22 legacy TLS ≤ 1.2 (14.0%) across 147 reachable organization-hosted endpoints linked to 88 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +6.6 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 455 | 57.9% (263) | 38.5% (174) | 3.7% (18) | 42.1% (192) |
| Online services (organization-hosted subdomains) | 147 | 51.3% (71) | 34.7% (54) | 14.0% (22) | 48.7% (76) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 42.1% without hybrid ML-KEM (95% CI: 38.8% – 45.4%, ±3.3 pp) / 57.9% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 48.7% without hybrid ML-KEM (95% CI: 41.0% – 56.4%, ±7.7 pp) / 51.3% with hybrid ML-KEM.
- **Organization-level operational exposure:** 45.6% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 30 | 43.3% (13) | 40.0% (12) | 16.7% (5) | 56.7% (17) |
| APIs & Applications | 17 | 47.1% (8) | 47.1% (8) | 5.9% (1) | 52.9% (9) |
| VPN & Remote Access | 23 | 30.4% (7) | 34.8% (8) | 34.8% (8) | 69.6% (16) |
| Webmail & Exchange | 63 | 57.1% (36) | 33.3% (21) | 9.5% (6) | 42.9% (27) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 393 | 57.3% (225) | 38.9% (153) | 3.8% (15) | 42.7% (168) |
| SME & mid-market (Online services) | 112 | 54.5% (61) | 34.8% (39) | 10.7% (12) | 45.5% (51) |
| Public, education & research (Homepages) | 58 | 60.3% (35) | 34.5% (20) | 5.2% (3) | 39.7% (23) |
| Public, education & research (Online services) | 30 | 30.0% (9) | 36.7% (11) | 33.3% (10) | 70.0% (21) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 46 | 60.9% (28) | 34.8% (16) | 4.3% (2) | 39.1% (18) |
| Public & municipal (Online services) | 24 | 16.7% (4) | 41.7% (10) | 41.7% (10) | 83.3% (20) |
| Healthcare & life science (Homepages) | 41 | 61.0% (25) | 34.1% (14) | 4.9% (2) | 39.0% (16) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 354 | 57.6% (204) | 39.0% (138) | 3.4% (12) | 42.4% (150) |
| Tech, industry & other sectors (Online services) | 113 | 52.2% (59) | 37.2% (42) | 10.6% (12) | 47.8% (54) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 drawn via disproportionate stratified probability sampling from 998 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (500 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (5 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `a190609231f8e1d48b2c32c5`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (132 reachable endpoints) combined with same-domain links from public homepages (15 reachable endpoints). **MX-verified webmail filter:** 64 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 500):** Microsoft 365: 44.6% (223) · Nordic/Managed Webhost: 21.8% (109) · No MX: 13.4% (67) · Other Third-Party MX: 8.2% (41) · Google Workspace: 6.6% (33) · Self-Hosted Domain MX: 5.2% (26) · Cloud Email Security Gateway: 0.2% (1).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (88 of 455 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (42.9%, 63 of 147). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Gävleborgs län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se313-gavleborgs-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
