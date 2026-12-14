# Post-Quantum Readiness in Värmlands län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Värmlands län (`SE311`, `se311-varmlands-lan`)
- **Release ID:** `se311-varmlands-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:41Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se311-varmlands-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se311-varmlands-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se311-varmlands-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se311-varmlands-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se311-varmlands-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Värmlands län on 14 December 2026. In the sample, 129 of 186 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 67.5%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 113 of 454 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **51.4%** with hybrid ML-KEM / **48.6%** without hybrid ML-KEM. Observed in sample: 234 with hybrid ML-KEM, 204 classical TLS 1.3 (45.1%), 16 legacy TLS ≤ 1.2 (3.5%) out of 454 reachable homepages (500 sampled; 46 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **32.5%** with hybrid ML-KEM / **67.5%** without hybrid ML-KEM. Observed in sample: 57 with hybrid ML-KEM, 87 classical TLS 1.3 (47.2%), 42 legacy TLS ≤ 1.2 (20.3%) across 186 reachable organization-hosted endpoints linked to 113 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +18.9 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 454 | 51.4% (234) | 45.1% (204) | 3.5% (16) | 48.6% (220) |
| Online services (organization-hosted subdomains) | 186 | 32.5% (57) | 47.2% (87) | 20.3% (42) | 67.5% (129) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 48.6% without hybrid ML-KEM (95% CI: 45.3% – 51.9%, ±3.3 pp) / 51.4% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 67.5% without hybrid ML-KEM (95% CI: 61.8% – 73.2%, ±5.7 pp) / 32.5% with hybrid ML-KEM.
- **Organization-level operational exposure:** 60.1% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 19 | 21.1% (4) | 47.4% (9) | 31.6% (6) | 78.9% (15) |
| Portals & E-Services | 53 | 32.1% (17) | 35.8% (19) | 32.1% (17) | 67.9% (36) |
| APIs & Applications | 17 | 41.2% (7) | 41.2% (7) | 17.6% (3) | 58.8% (10) |
| VPN & Remote Access | 41 | 22.0% (9) | 51.2% (21) | 26.8% (11) | 78.0% (32) |
| Webmail & Exchange | 56 | 35.7% (20) | 55.4% (31) | 8.9% (5) | 64.3% (36) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 406 | 49.8% (202) | 46.3% (188) | 3.9% (16) | 50.2% (204) |
| SME & mid-market (Online services) | 138 | 36.2% (50) | 50.0% (69) | 13.8% (19) | 63.8% (88) |
| Public, education & research (Homepages) | 46 | 65.2% (30) | 34.8% (16) | 0.0% (0) | 34.8% (16) |
| Public, education & research (Online services) | 42 | 14.3% (6) | 40.5% (17) | 45.2% (19) | 85.7% (36) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 35 | 65.7% (23) | 34.3% (12) | 0.0% (0) | 34.3% (12) |
| Public & municipal (Online services) | 39 | 15.4% (6) | 38.5% (15) | 46.2% (18) | 84.6% (33) |
| Healthcare & life science (Homepages) | 35 | 54.3% (19) | 42.9% (15) | 2.9% (1) | 45.7% (16) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Finance & insurance (Homepages) | 16 | 62.5% (10) | 37.5% (6) | 0.0% (0) | 37.5% (6) |
| Finance & insurance (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 360 | 49.4% (178) | 46.4% (167) | 4.2% (15) | 50.6% (182) |
| Tech, industry & other sectors (Online services) | 130 | 35.4% (46) | 47.7% (62) | 16.9% (22) | 64.6% (84) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 drawn via disproportionate stratified probability sampling from 988 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (500 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (4 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `af513447cc579bc928f8ef1a`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (161 reachable endpoints) combined with same-domain links from public homepages (25 reachable endpoints). **MX-verified webmail filter:** 51 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 500):** Microsoft 365: 42.0% (210) · Nordic/Managed Webhost: 21.0% (105) · No MX: 13.8% (69) · Other Third-Party MX: 13.6% (68) · Google Workspace: 5.8% (29) · Self-Hosted Domain MX: 3.4% (17) · Cloud Email Security Gateway: 0.4% (2).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (113 of 454 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (30.1%, 56 of 186). Comparison: *Webmail & Exchange* is at 35.7% with hybrid ML-KEM (8.9% legacy TLS ≤ 1.2), whereas the remaining 130 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 28.5% with hybrid ML-KEM (28.5% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Värmlands län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se311-varmlands-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
