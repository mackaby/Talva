# Post-Quantum Readiness in Stockholms län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Stockholms län (`SE110`, `se110-stockholms-lan`)
- **Release ID:** `se110-stockholms-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:42Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se110-stockholms-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Stockholms län on 14 December 2026. In the sample, 120 of 250 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 48.9%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 133 of 468 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **63.1%** with hybrid ML-KEM / **36.9%** without hybrid ML-KEM. Observed in sample: 302 with hybrid ML-KEM, 143 classical TLS 1.3 (32.6%), 23 legacy TLS ≤ 1.2 (4.3%) out of 468 reachable homepages (500 sampled; 32 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **51.1%** with hybrid ML-KEM / **48.9%** without hybrid ML-KEM. Observed in sample: 130 with hybrid ML-KEM, 82 classical TLS 1.3 (33.7%), 38 legacy TLS ≤ 1.2 (15.1%) across 250 reachable organization-hosted endpoints linked to 133 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +12.0 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 468 | 63.1% (302) | 32.6% (143) | 4.3% (23) | 36.9% (166) |
| Online services (organization-hosted subdomains) | 250 | 51.1% (130) | 33.7% (82) | 15.1% (38) | 48.9% (120) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 36.9% without hybrid ML-KEM (95% CI: 32.4% – 41.4%, ±4.5 pp) / 63.1% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 48.9% without hybrid ML-KEM (95% CI: 40.2% – 57.6%, ±8.7 pp) / 51.1% with hybrid ML-KEM.
- **Organization-level operational exposure:** 45.2% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 22 | 50.0% (11) | 22.7% (5) | 27.3% (6) | 50.0% (11) |
| Portals & E-Services | 73 | 64.4% (47) | 19.2% (14) | 16.4% (12) | 35.6% (26) |
| APIs & Applications | 68 | 55.9% (38) | 27.9% (19) | 16.2% (11) | 44.1% (30) |
| VPN & Remote Access | 31 | 25.8% (8) | 48.4% (15) | 25.8% (8) | 74.2% (23) |
| Webmail & Exchange | 56 | 46.4% (26) | 51.8% (29) | 1.8% (1) | 53.6% (30) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 18 | 77.8% (14) | 11.1% (2) | 11.1% (2) | 22.2% (4) |
| Large enterprise (Online services) | 24 | 50.0% (12) | 20.8% (5) | 29.2% (7) | 50.0% (12) |
| SME & mid-market (Homepages) | 397 | 64.7% (257) | 31.2% (124) | 4.0% (16) | 35.3% (140) |
| SME & mid-market (Online services) | 197 | 55.3% (109) | 33.5% (66) | 11.2% (22) | 44.7% (88) |
| Public, education & research (Homepages) | 53 | 58.5% (31) | 32.1% (17) | 9.4% (5) | 41.5% (22) |
| Public, education & research (Online services) | 29 | 31.0% (9) | 37.9% (11) | 31.0% (9) | 69.0% (20) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 33 | 60.6% (20) | 33.3% (11) | 6.1% (2) | 39.4% (13) |
| Public & municipal (Online services) | 26 | 34.6% (9) | 30.8% (8) | 34.6% (9) | 65.4% (17) |
| Healthcare & life science (Homepages) | 44 | 68.2% (30) | 29.5% (13) | 2.3% (1) | 31.8% (14) |
| Healthcare & life science (Online services) | 21 | 52.4% (11) | 19.0% (4) | 28.6% (6) | 47.6% (10) |
| Finance & insurance (Homepages) | 21 | 42.9% (9) | 42.9% (9) | 14.3% (3) | 57.1% (12) |
| Finance & insurance (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 353 | 66.3% (234) | 29.7% (105) | 4.0% (14) | 33.7% (119) |
| Tech, industry & other sectors (Online services) | 187 | 54.5% (102) | 34.2% (64) | 11.2% (21) | 45.5% (85) |
| Education & research (Homepages) | 17 | 52.9% (9) | 29.4% (5) | 17.6% (3) | 47.1% (8) |
| Education & research (Online services) | < 15 (withheld) | — | — | — | — |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 drawn via disproportionate stratified probability sampling from 13,797 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (500 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (2 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `abbb64c2ffa7468d6b4f0593`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (221 reachable endpoints) combined with same-domain links from public homepages (29 reachable endpoints). **MX-verified webmail filter:** 54 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 500):** Microsoft 365: 44.0% (220) · Google Workspace: 17.8% (89) · Nordic/Managed Webhost: 15.0% (75) · No MX: 9.8% (49) · Other Third-Party MX: 7.4% (37) · Self-Hosted Domain MX: 4.4% (22) · Cloud Email Security Gateway: 1.6% (8).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (133 of 468 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Portals & E-Services* accounts for the largest share (29.2%, 73 of 250). Comparison: *Webmail & Exchange* is at 46.4% with hybrid ML-KEM (1.8% legacy TLS ≤ 1.2), whereas the remaining 194 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 53.6% with hybrid ML-KEM (19.1% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Stockholms län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se110-stockholms-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
