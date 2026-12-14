# Post-Quantum Readiness in Gotlands län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Gotlands län (`SE214`, `se214-gotlands-lan`)
- **Release ID:** `se214-gotlands-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:10Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se214-gotlands-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se214-gotlands-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se214-gotlands-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se214-gotlands-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se214-gotlands-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Gotlands län on 14 December 2026. In the sample, 33 of 55 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 59.9%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 33 of 164 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **54.2%** with hybrid ML-KEM / **45.8%** without hybrid ML-KEM. Observed in sample: 89 with hybrid ML-KEM, 66 classical TLS 1.3 (40.3%), 9 legacy TLS ≤ 1.2 (5.5%) out of 164 reachable homepages (181 sampled; 17 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **40.1%** with hybrid ML-KEM / **59.9%** without hybrid ML-KEM. Observed in sample: 22 with hybrid ML-KEM, 23 classical TLS 1.3 (41.8%), 10 legacy TLS ≤ 1.2 (18.1%) across 55 reachable organization-hosted endpoints linked to 33 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +14.1 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 164 | 54.2% (89) | 40.3% (66) | 5.5% (9) | 45.8% (75) |
| Online services (organization-hosted subdomains) | 55 | 40.1% (22) | 41.8% (23) | 18.1% (10) | 59.9% (33) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 45.8% without hybrid ML-KEM (95% CI: 41.5% – 50.1%, ±4.3 pp) / 54.2% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 59.9% without hybrid ML-KEM (95% CI: 50.1% – 69.7%, ±9.8 pp) / 40.1% with hybrid ML-KEM.
- **Organization-level operational exposure:** 58.7% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Webmail & Exchange | 32 | 46.9% (15) | 43.8% (14) | 9.4% (3) | 53.1% (17) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 148 | 54.7% (81) | 40.5% (60) | 4.7% (7) | 45.3% (67) |
| SME & mid-market (Online services) | 51 | 43.1% (22) | 39.2% (20) | 17.6% (9) | 56.9% (29) |
| Public, education & research (Homepages) | 16 | 50.0% (8) | 37.5% (6) | 12.5% (2) | 50.0% (8) |
| Public, education & research (Online services) | < 15 (withheld) | — | — | — | — |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Tech, industry & other sectors (Homepages) | 136 | 53.7% (73) | 41.9% (57) | 4.4% (6) | 46.3% (63) |
| Tech, industry & other sectors (Online services) | 51 | 43.1% (22) | 39.2% (20) | 17.6% (9) | 56.9% (29) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 181 drawn via disproportionate stratified probability sampling from 261 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (181 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (9 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `77b05874e347f863e6a4bb03`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (53 reachable endpoints) combined with same-domain links from public homepages (2 reachable endpoints). **MX-verified webmail filter:** 7 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 181):** Nordic/Managed Webhost: 29.3% (53) · Microsoft 365: 27.1% (49) · No MX: 16.0% (29) · Other Third-Party MX: 15.5% (28) · Self-Hosted Domain MX: 7.7% (14) · Google Workspace: 4.4% (8).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (33 of 164 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (58.2%, 32 of 55). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Gotlands län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se214-gotlands-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
