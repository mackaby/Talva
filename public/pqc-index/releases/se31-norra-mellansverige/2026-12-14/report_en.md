# Post-Quantum Readiness in Norra Mellansverige (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Norra Mellansverige (`SE31`, `se31-norra-mellansverige`)
- **Release ID:** `se31-norra-mellansverige/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:41Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se31-norra-mellansverige/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Norra Mellansverige on 14 December 2026. In the sample, 340 of 540 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 60.6%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 310 of 1,369 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **56.2%** with hybrid ML-KEM / **43.8%** without hybrid ML-KEM. Observed in sample: 778 with hybrid ML-KEM, 540 classical TLS 1.3 (40.3%), 51 legacy TLS ≤ 1.2 (3.5%) out of 1,369 reachable homepages (1,500 sampled; 131 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **39.4%** with hybrid ML-KEM / **60.6%** without hybrid ML-KEM. Observed in sample: 200 with hybrid ML-KEM, 222 classical TLS 1.3 (40.8%), 118 legacy TLS ≤ 1.2 (19.9%) across 540 reachable organization-hosted endpoints linked to 310 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +16.8 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 1,369 | 56.2% (778) | 40.3% (540) | 3.5% (51) | 43.8% (591) |
| Online services (organization-hosted subdomains) | 540 | 39.4% (200) | 40.8% (222) | 19.9% (118) | 60.6% (340) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 43.8% without hybrid ML-KEM (95% CI: 41.8% – 45.8%, ±2.0 pp) / 56.2% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 60.6% without hybrid ML-KEM (95% CI: 56.8% – 64.4%, ±3.8 pp) / 39.4% with hybrid ML-KEM.
- **Organization-level operational exposure:** 55.1% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 54 | 25.9% (14) | 40.7% (22) | 33.3% (18) | 74.1% (40) |
| Portals & E-Services | 148 | 33.8% (50) | 35.1% (52) | 31.1% (46) | 66.2% (98) |
| APIs & Applications | 58 | 46.6% (27) | 41.4% (24) | 12.1% (7) | 53.4% (31) |
| VPN & Remote Access | 105 | 20.0% (21) | 49.5% (52) | 30.5% (32) | 80.0% (84) |
| Webmail & Exchange | 175 | 50.3% (88) | 41.1% (72) | 8.6% (15) | 49.7% (87) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 1,186 | 55.3% (656) | 40.7% (483) | 4.0% (47) | 44.7% (530) |
| SME & mid-market (Online services) | 392 | 42.3% (166) | 43.1% (169) | 14.5% (57) | 57.7% (226) |
| Public, education & research (Homepages) | 173 | 65.9% (114) | 31.8% (55) | 2.3% (4) | 34.1% (59) |
| Public, education & research (Online services) | 132 | 22.7% (30) | 34.8% (46) | 42.4% (56) | 77.3% (102) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 126 | 66.7% (84) | 31.0% (39) | 2.4% (3) | 33.3% (42) |
| Public & municipal (Online services) | 103 | 16.5% (17) | 37.9% (39) | 45.6% (47) | 83.5% (86) |
| Healthcare & life science (Homepages) | 112 | 59.8% (67) | 36.6% (41) | 3.6% (4) | 40.2% (45) |
| Healthcare & life science (Online services) | 23 | 60.9% (14) | 34.8% (8) | 4.3% (1) | 39.1% (9) |
| Finance & insurance (Homepages) | 35 | 57.1% (20) | 37.1% (13) | 5.7% (2) | 42.9% (15) |
| Finance & insurance (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 1,063 | 55.3% (588) | 40.8% (434) | 3.9% (41) | 44.7% (475) |
| Tech, industry & other sectors (Online services) | 385 | 41.3% (159) | 43.1% (166) | 15.6% (60) | 58.7% (226) |
| Education & research (Homepages) | 33 | 57.6% (19) | 39.4% (13) | 3.0% (1) | 42.4% (14) |
| Education & research (Online services) | 24 | 37.5% (9) | 29.2% (7) | 33.3% (8) | 62.5% (15) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 1,500 drawn via disproportionate stratified probability sampling from 3,115 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (1,500 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (2 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `4d1a9d4c609841396a49ff2a`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (470 reachable endpoints) combined with same-domain links from public homepages (70 reachable endpoints). **MX-verified webmail filter:** 177 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 1,500):** Microsoft 365: 45.9% (689) · Nordic/Managed Webhost: 19.2% (288) · No MX: 13.0% (195) · Other Third-Party MX: 10.9% (163) · Google Workspace: 6.1% (91) · Self-Hosted Domain MX: 4.6% (69) · Cloud Email Security Gateway: 0.3% (5).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (310 of 1,369 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (32.4%, 175 of 540). Comparison: *Webmail & Exchange* is at 50.3% with hybrid ML-KEM (8.6% legacy TLS ≤ 1.2), whereas the remaining 365 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 30.7% with hybrid ML-KEM (28.2% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Norra Mellansverige Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se31-norra-mellansverige/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
