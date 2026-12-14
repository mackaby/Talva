# Post-Quantum Readiness in Västra Götalands län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Västra Götalands län (`SE232`, `se232-vastra-gotalands-lan`)
- **Release ID:** `se232-vastra-gotalands-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:46Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se232-vastra-gotalands-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Västra Götalands län on 14 December 2026. In the sample, 160 of 267 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 59.5%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 142 of 465 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **54.1%** with hybrid ML-KEM / **45.9%** without hybrid ML-KEM. Observed in sample: 270 with hybrid ML-KEM, 167 classical TLS 1.3 (40.0%), 28 legacy TLS ≤ 1.2 (5.9%) out of 465 reachable homepages (500 sampled; 35 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **40.5%** with hybrid ML-KEM / **59.5%** without hybrid ML-KEM. Observed in sample: 107 with hybrid ML-KEM, 111 classical TLS 1.3 (45.5%), 49 legacy TLS ≤ 1.2 (13.9%) across 267 reachable organization-hosted endpoints linked to 142 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +13.6 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 465 | 54.1% (270) | 40.0% (167) | 5.9% (28) | 45.9% (195) |
| Online services (organization-hosted subdomains) | 267 | 40.5% (107) | 45.5% (111) | 13.9% (49) | 59.5% (160) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 45.9% without hybrid ML-KEM (95% CI: 40.4% – 51.4%, ±5.5 pp) / 54.1% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 59.5% without hybrid ML-KEM (95% CI: 51.4% – 67.6%, ±8.1 pp) / 40.5% with hybrid ML-KEM.
- **Organization-level operational exposure:** 51.4% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 32 | 28.1% (9) | 40.6% (13) | 31.3% (10) | 71.9% (23) |
| Portals & E-Services | 86 | 45.3% (39) | 38.4% (33) | 16.3% (14) | 54.7% (47) |
| APIs & Applications | 54 | 63.0% (34) | 25.9% (14) | 11.1% (6) | 37.0% (20) |
| VPN & Remote Access | 47 | 17.0% (8) | 51.1% (24) | 31.9% (15) | 83.0% (39) |
| Webmail & Exchange | 48 | 35.4% (17) | 56.3% (27) | 8.3% (4) | 64.6% (31) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 379 | 57.0% (216) | 36.1% (137) | 6.9% (26) | 43.0% (163) |
| SME & mid-market (Online services) | 177 | 48.0% (85) | 36.7% (65) | 15.3% (27) | 52.0% (92) |
| Public, education & research (Homepages) | 74 | 59.5% (44) | 37.8% (28) | 2.7% (2) | 40.5% (30) |
| Public, education & research (Online services) | 62 | 17.7% (11) | 48.4% (30) | 33.9% (21) | 82.3% (51) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 54 | 63.0% (34) | 37.0% (20) | 0.0% (0) | 37.0% (20) |
| Public & municipal (Online services) | 54 | 16.7% (9) | 44.4% (24) | 38.9% (21) | 83.3% (45) |
| Healthcare & life science (Homepages) | 31 | 54.8% (17) | 38.7% (12) | 6.5% (2) | 45.2% (14) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Finance & insurance (Homepages) | 18 | 72.2% (13) | 27.8% (5) | 0.0% (0) | 27.8% (5) |
| Finance & insurance (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 347 | 57.3% (199) | 35.7% (124) | 6.9% (24) | 42.7% (148) |
| Tech, industry & other sectors (Online services) | 178 | 46.1% (82) | 39.9% (71) | 14.0% (25) | 53.9% (96) |
| Education & research (Homepages) | 15 | 46.7% (7) | 40.0% (6) | 13.3% (2) | 53.3% (8) |
| Education & research (Online services) | < 15 (withheld) | — | — | — | — |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 drawn via disproportionate stratified probability sampling from 6,978 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (500 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (4 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `f27f735ad272d1b76277d811`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (245 reachable endpoints) combined with same-domain links from public homepages (22 reachable endpoints). **MX-verified webmail filter:** 88 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 500):** Microsoft 365: 55.6% (278) · Nordic/Managed Webhost: 12.4% (62) · No MX: 11.4% (57) · Google Workspace: 9.2% (46) · Other Third-Party MX: 7.6% (38) · Self-Hosted Domain MX: 2.2% (11) · Cloud Email Security Gateway: 1.6% (8).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (142 of 465 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Portals & E-Services* accounts for the largest share (32.2%, 86 of 267). Comparison: *Webmail & Exchange* is at 35.4% with hybrid ML-KEM (8.3% legacy TLS ≤ 1.2), whereas the remaining 219 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 41.1% with hybrid ML-KEM (20.5% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Västra Götalands län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se232-vastra-gotalands-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
