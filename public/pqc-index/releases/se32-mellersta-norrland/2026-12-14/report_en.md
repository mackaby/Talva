# Post-Quantum Readiness in Mellersta Norrland (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Mellersta Norrland (`SE32`, `se32-mellersta-norrland`)
- **Release ID:** `se32-mellersta-norrland/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:51Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se32-mellersta-norrland/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se32-mellersta-norrland/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se32-mellersta-norrland/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se32-mellersta-norrland/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se32-mellersta-norrland/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Mellersta Norrland on 14 December 2026. In the sample, 212 of 321 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 65.5%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 176 of 781 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **57.3%** with hybrid ML-KEM / **42.7%** without hybrid ML-KEM. Observed in sample: 446 with hybrid ML-KEM, 294 classical TLS 1.3 (37.5%), 41 legacy TLS ≤ 1.2 (5.2%) out of 781 reachable homepages (856 sampled; 75 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **34.5%** with hybrid ML-KEM / **65.5%** without hybrid ML-KEM. Observed in sample: 109 with hybrid ML-KEM, 153 classical TLS 1.3 (47.9%), 59 legacy TLS ≤ 1.2 (17.7%) across 321 reachable organization-hosted endpoints linked to 176 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +22.8 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 781 | 57.3% (446) | 37.5% (294) | 5.2% (41) | 42.7% (335) |
| Online services (organization-hosted subdomains) | 321 | 34.5% (109) | 47.9% (153) | 17.7% (59) | 65.5% (212) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 42.7% without hybrid ML-KEM (95% CI: 40.5% – 44.9%, ±2.2 pp) / 57.3% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 65.5% without hybrid ML-KEM (95% CI: 61.0% – 70.0%, ±4.5 pp) / 34.5% with hybrid ML-KEM.
- **Organization-level operational exposure:** 61.5% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 27 | 22.2% (6) | 55.6% (15) | 22.2% (6) | 77.8% (21) |
| Portals & E-Services | 83 | 37.3% (31) | 42.2% (35) | 20.5% (17) | 62.7% (52) |
| APIs & Applications | 43 | 37.2% (16) | 39.5% (17) | 23.3% (10) | 62.8% (27) |
| VPN & Remote Access | 45 | 26.7% (12) | 55.6% (25) | 17.8% (8) | 73.3% (33) |
| Webmail & Exchange | 123 | 35.8% (44) | 49.6% (61) | 14.6% (18) | 64.2% (79) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 701 | 56.9% (399) | 37.8% (265) | 5.3% (37) | 43.1% (302) |
| SME & mid-market (Online services) | 243 | 35.4% (86) | 50.2% (122) | 14.4% (35) | 64.6% (157) |
| Public, education & research (Homepages) | 79 | 58.2% (46) | 36.7% (29) | 5.1% (4) | 41.8% (33) |
| Public, education & research (Online services) | 72 | 29.2% (21) | 40.3% (29) | 30.6% (22) | 70.8% (51) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 58 | 56.9% (33) | 36.2% (21) | 6.9% (4) | 43.1% (25) |
| Public & municipal (Online services) | 62 | 24.2% (15) | 41.9% (26) | 33.9% (21) | 75.8% (47) |
| Healthcare & life science (Homepages) | 74 | 62.2% (46) | 33.8% (25) | 4.1% (3) | 37.8% (28) |
| Healthcare & life science (Online services) | 25 | 48.0% (12) | 24.0% (6) | 28.0% (7) | 52.0% (13) |
| Finance & insurance (Homepages) | 22 | 45.5% (10) | 50.0% (11) | 4.5% (1) | 54.5% (12) |
| Finance & insurance (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 612 | 57.0% (349) | 37.6% (230) | 5.4% (33) | 43.0% (263) |
| Tech, industry & other sectors (Online services) | 214 | 35.0% (75) | 52.3% (112) | 12.6% (27) | 65.0% (139) |
| Education & research (Homepages) | 15 | 53.3% (8) | 46.7% (7) | 0.0% (0) | 46.7% (7) |
| Education & research (Online services) | < 15 (withheld) | — | — | — | — |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 856 drawn via disproportionate stratified probability sampling from 1,404 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (856 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (3 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `599b11bba39404c79eaa2bb2`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (295 reachable endpoints) combined with same-domain links from public homepages (26 reachable endpoints). **MX-verified webmail filter:** 90 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 856):** Microsoft 365: 36.6% (313) · Nordic/Managed Webhost: 22.3% (191) · Other Third-Party MX: 15.4% (132) · No MX: 13.0% (111) · Google Workspace: 6.5% (56) · Self-Hosted Domain MX: 5.8% (50) · Cloud Email Security Gateway: 0.4% (3).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (176 of 781 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (38.3%, 123 of 321). Comparison: *Webmail & Exchange* is at 35.8% with hybrid ML-KEM (14.6% legacy TLS ≤ 1.2), whereas the remaining 198 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 32.8% with hybrid ML-KEM (20.7% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Mellersta Norrland Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se32-mellersta-norrland/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
