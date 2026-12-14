# Post-Quantum Readiness in Dalarnas län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Dalarnas län (`SE312`, `se312-dalarnas-lan`)
- **Release ID:** `se312-dalarnas-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:39Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se312-dalarnas-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Dalarnas län on 14 December 2026. In the sample, 135 of 207 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 63.1%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 109 of 460 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **58.9%** with hybrid ML-KEM / **41.1%** without hybrid ML-KEM. Observed in sample: 281 with hybrid ML-KEM, 162 classical TLS 1.3 (37.8%), 17 legacy TLS ≤ 1.2 (3.3%) out of 460 reachable homepages (500 sampled; 40 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **36.9%** with hybrid ML-KEM / **63.1%** without hybrid ML-KEM. Observed in sample: 72 with hybrid ML-KEM, 81 classical TLS 1.3 (39.5%), 54 legacy TLS ≤ 1.2 (23.6%) across 207 reachable organization-hosted endpoints linked to 109 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +22.0 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 460 | 58.9% (281) | 37.8% (162) | 3.3% (17) | 41.1% (179) |
| Online services (organization-hosted subdomains) | 207 | 36.9% (72) | 39.5% (81) | 23.6% (54) | 63.1% (135) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 41.1% without hybrid ML-KEM (95% CI: 37.5% – 44.7%, ±3.6 pp) / 58.9% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 63.1% without hybrid ML-KEM (95% CI: 56.9% – 69.3%, ±6.2 pp) / 36.9% with hybrid ML-KEM.
- **Organization-level operational exposure:** 57.7% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 21 | 14.3% (3) | 38.1% (8) | 47.6% (10) | 85.7% (18) |
| Portals & E-Services | 65 | 30.8% (20) | 32.3% (21) | 36.9% (24) | 69.2% (45) |
| APIs & Applications | 24 | 50.0% (12) | 37.5% (9) | 12.5% (3) | 50.0% (12) |
| VPN & Remote Access | 41 | 12.2% (5) | 56.1% (23) | 31.7% (13) | 87.8% (36) |
| Webmail & Exchange | 56 | 57.1% (32) | 35.7% (20) | 7.1% (4) | 42.9% (24) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 387 | 59.2% (229) | 36.7% (142) | 4.1% (16) | 40.8% (158) |
| SME & mid-market (Online services) | 142 | 38.7% (55) | 43.0% (61) | 18.3% (26) | 61.3% (87) |
| Public, education & research (Homepages) | 69 | 71.0% (49) | 27.5% (19) | 1.4% (1) | 29.0% (20) |
| Public, education & research (Online services) | 60 | 25.0% (15) | 30.0% (18) | 45.0% (27) | 75.0% (45) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 45 | 73.3% (33) | 24.4% (11) | 2.2% (1) | 26.7% (12) |
| Public & municipal (Online services) | 40 | 17.5% (7) | 35.0% (14) | 47.5% (19) | 82.5% (33) |
| Healthcare & life science (Homepages) | 36 | 63.9% (23) | 33.3% (12) | 2.8% (1) | 36.1% (13) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 349 | 59.0% (206) | 37.0% (129) | 4.0% (14) | 41.0% (143) |
| Tech, industry & other sectors (Online services) | 142 | 38.0% (54) | 43.7% (62) | 18.3% (26) | 62.0% (88) |
| Education & research (Homepages) | 18 | 66.7% (12) | 33.3% (6) | 0.0% (0) | 33.3% (6) |
| Education & research (Online services) | 19 | 42.1% (8) | 21.1% (4) | 36.8% (7) | 57.9% (11) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 drawn via disproportionate stratified probability sampling from 1,129 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (500 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (3 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `d5345c7efb69346bf99bcd9a`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (177 reachable endpoints) combined with same-domain links from public homepages (30 reachable endpoints). **MX-verified webmail filter:** 62 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 500):** Microsoft 365: 51.2% (256) · Nordic/Managed Webhost: 14.8% (74) · No MX: 11.8% (59) · Other Third-Party MX: 10.8% (54) · Google Workspace: 5.8% (29) · Self-Hosted Domain MX: 5.2% (26) · Cloud Email Security Gateway: 0.4% (2).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (109 of 460 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Portals & E-Services* accounts for the largest share (31.4%, 65 of 207). Comparison: *Webmail & Exchange* is at 57.1% with hybrid ML-KEM (7.1% legacy TLS ≤ 1.2), whereas the remaining 151 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 26.5% with hybrid ML-KEM (33.1% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Dalarnas län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se312-dalarnas-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
