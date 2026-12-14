# Post-Quantum Readiness in Östra Sverige (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Östra Sverige (`SE1`, `se1-ostra-sverige`)
- **Release ID:** `se1-ostra-sverige/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:45Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se1-ostra-sverige/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Östra Sverige on 14 December 2026. In the sample, 681 of 1,155 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 51.3%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 658 of 2,750 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **60.3%** with hybrid ML-KEM / **39.7%** without hybrid ML-KEM. Observed in sample: 1,534 with hybrid ML-KEM, 1,065 classical TLS 1.3 (35.0%), 151 legacy TLS ≤ 1.2 (4.6%) out of 2,750 reachable homepages (3,000 sampled; 250 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **48.7%** with hybrid ML-KEM / **51.3%** without hybrid ML-KEM. Observed in sample: 474 with hybrid ML-KEM, 470 classical TLS 1.3 (35.8%), 211 legacy TLS ≤ 1.2 (15.5%) across 1,155 reachable organization-hosted endpoints linked to 658 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +11.6 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 2,750 | 60.3% (1,534) | 35.0% (1,065) | 4.6% (151) | 39.7% (1,216) |
| Online services (organization-hosted subdomains) | 1,155 | 48.7% (474) | 35.8% (470) | 15.5% (211) | 51.3% (681) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 39.7% without hybrid ML-KEM (95% CI: 36.5% – 42.9%, ±3.2 pp) / 60.3% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 51.3% without hybrid ML-KEM (95% CI: 44.6% – 58.0%, ±6.7 pp) / 48.7% with hybrid ML-KEM.
- **Organization-level operational exposure:** 47.9% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 102 | 47.1% (48) | 27.5% (28) | 25.5% (26) | 52.9% (54) |
| Portals & E-Services | 320 | 45.6% (146) | 33.4% (107) | 20.9% (67) | 54.4% (174) |
| APIs & Applications | 226 | 49.1% (111) | 36.3% (82) | 14.6% (33) | 50.9% (115) |
| VPN & Remote Access | 173 | 19.1% (33) | 50.3% (87) | 30.6% (53) | 80.9% (140) |
| Webmail & Exchange | 334 | 40.7% (136) | 49.7% (166) | 9.6% (32) | 59.3% (198) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 40 | 70.0% (28) | 25.0% (10) | 5.0% (2) | 30.0% (12) |
| Large enterprise (Online services) | 59 | 39.0% (23) | 28.8% (17) | 32.2% (19) | 61.0% (36) |
| SME & mid-market (Homepages) | 2,353 | 56.1% (1,321) | 38.3% (901) | 5.6% (131) | 43.9% (1,032) |
| SME & mid-market (Online services) | 874 | 44.5% (389) | 41.2% (360) | 14.3% (125) | 55.5% (485) |
| Public, education & research (Homepages) | 357 | 51.8% (185) | 43.1% (154) | 5.0% (18) | 48.2% (172) |
| Public, education & research (Online services) | 222 | 27.9% (62) | 41.9% (93) | 30.2% (67) | 72.1% (160) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 243 | 49.8% (121) | 44.9% (109) | 5.3% (13) | 50.2% (122) |
| Public & municipal (Online services) | 187 | 23.5% (44) | 41.2% (77) | 35.3% (66) | 76.5% (143) |
| Healthcare & life science (Homepages) | 254 | 53.9% (137) | 41.3% (105) | 4.7% (12) | 46.1% (117) |
| Healthcare & life science (Online services) | 89 | 51.7% (46) | 28.1% (25) | 20.2% (18) | 48.3% (43) |
| Finance & insurance (Homepages) | 87 | 56.3% (49) | 34.5% (30) | 9.2% (8) | 43.7% (38) |
| Finance & insurance (Online services) | 31 | 41.9% (13) | 25.8% (8) | 32.3% (10) | 58.1% (18) |
| Tech, industry & other sectors (Homepages) | 2,077 | 56.8% (1,179) | 37.7% (784) | 5.5% (114) | 43.2% (898) |
| Tech, industry & other sectors (Online services) | 819 | 43.3% (355) | 42.4% (347) | 14.3% (117) | 56.7% (464) |
| Education & research (Homepages) | 89 | 53.9% (48) | 41.6% (37) | 4.5% (4) | 46.1% (41) |
| Education & research (Online services) | 29 | 55.2% (16) | 44.8% (13) | 0.0% (0) | 44.8% (13) |

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 3,000 drawn via disproportionate stratified probability sampling from 19,827 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (3,000 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (0 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `b293e50d2db417372f10517c`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (1,037 reachable endpoints) combined with same-domain links from public homepages (118 reachable endpoints). **MX-verified webmail filter:** 368 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 3,000):** Microsoft 365: 47.6% (1,429) · Nordic/Managed Webhost: 16.6% (499) · No MX: 11.9% (357) · Google Workspace: 9.6% (288) · Other Third-Party MX: 8.6% (257) · Self-Hosted Domain MX: 4.5% (134) · Cloud Email Security Gateway: 1.2% (36).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (658 of 2,750 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (28.9%, 334 of 1,155). Comparison: *Webmail & Exchange* is at 40.7% with hybrid ML-KEM (9.6% legacy TLS ≤ 1.2), whereas the remaining 821 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 41.2% with hybrid ML-KEM (21.8% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Östra Sverige Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se1-ostra-sverige/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
