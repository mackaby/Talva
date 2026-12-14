# Post-Quantum Readiness in Småland med öarna (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Småland med öarna (`SE21`, `se21-smaland-med-oarna`)
- **Release ID:** `se21-smaland-med-oarna/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:53Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se21-smaland-med-oarna/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Småland med öarna on 14 December 2026. In the sample, 402 of 640 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 63.2%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 390 of 1,542 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **53.7%** with hybrid ML-KEM / **46.3%** without hybrid ML-KEM. Observed in sample: 837 with hybrid ML-KEM, 625 classical TLS 1.3 (41.1%), 80 legacy TLS ≤ 1.2 (5.2%) out of 1,542 reachable homepages (1,681 sampled; 139 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **36.8%** with hybrid ML-KEM / **63.2%** without hybrid ML-KEM. Observed in sample: 238 with hybrid ML-KEM, 265 classical TLS 1.3 (44.2%), 137 legacy TLS ≤ 1.2 (19.1%) across 640 reachable organization-hosted endpoints linked to 390 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +16.9 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 1,542 | 53.7% (837) | 41.1% (625) | 5.2% (80) | 46.3% (705) |
| Online services (organization-hosted subdomains) | 640 | 36.8% (238) | 44.2% (265) | 19.1% (137) | 63.2% (402) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 46.3% without hybrid ML-KEM (95% CI: 44.0% – 48.6%, ±2.3 pp) / 53.7% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 63.2% without hybrid ML-KEM (95% CI: 59.5% – 66.9%, ±3.7 pp) / 36.8% with hybrid ML-KEM.
- **Organization-level operational exposure:** 58.4% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 44 | 25.0% (11) | 36.4% (16) | 38.6% (17) | 75.0% (33) |
| Portals & E-Services | 163 | 35.6% (58) | 36.8% (60) | 27.6% (45) | 64.4% (105) |
| APIs & Applications | 86 | 36.0% (31) | 43.0% (37) | 20.9% (18) | 64.0% (55) |
| VPN & Remote Access | 122 | 28.7% (35) | 39.3% (48) | 32.0% (39) | 71.3% (87) |
| Webmail & Exchange | 225 | 45.8% (103) | 46.2% (104) | 8.0% (18) | 54.2% (122) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 15 | 60.0% (9) | 33.3% (5) | 6.7% (1) | 40.0% (6) |
| Large enterprise (Online services) | < 15 (withheld) | — | — | — | — |
| SME & mid-market (Homepages) | 1,361 | 54.3% (739) | 41.3% (562) | 4.4% (60) | 45.7% (622) |
| SME & mid-market (Online services) | 497 | 38.8% (193) | 42.9% (213) | 18.3% (91) | 61.2% (304) |
| Public, education & research (Homepages) | 166 | 53.6% (89) | 34.9% (58) | 11.4% (19) | 46.4% (77) |
| Public, education & research (Online services) | 133 | 27.8% (37) | 38.3% (51) | 33.8% (45) | 72.2% (96) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 131 | 49.6% (65) | 35.9% (47) | 14.5% (19) | 50.4% (66) |
| Public & municipal (Online services) | 122 | 28.7% (35) | 34.4% (42) | 36.9% (45) | 71.3% (87) |
| Healthcare & life science (Homepages) | 106 | 58.5% (62) | 40.6% (43) | 0.9% (1) | 41.5% (44) |
| Healthcare & life science (Online services) | 32 | 28.1% (9) | 59.4% (19) | 12.5% (4) | 71.9% (23) |
| Finance & insurance (Homepages) | 40 | 57.5% (23) | 40.0% (16) | 2.5% (1) | 42.5% (17) |
| Finance & insurance (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 1,238 | 54.0% (668) | 41.3% (511) | 4.8% (59) | 46.0% (570) |
| Tech, industry & other sectors (Online services) | 469 | 39.9% (187) | 41.6% (195) | 18.6% (87) | 60.1% (282) |
| Education & research (Homepages) | 27 | 70.4% (19) | 29.6% (8) | 0.0% (0) | 29.6% (8) |
| Education & research (Online services) | < 15 (withheld) | — | — | — | — |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 1,681 drawn via disproportionate stratified probability sampling from 3,519 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (1,681 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (3 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `0fb4a106709a54fe0edbe672`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (579 reachable endpoints) combined with same-domain links from public homepages (61 reachable endpoints). **MX-verified webmail filter:** 202 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 1,681):** Microsoft 365: 44.3% (744) · Nordic/Managed Webhost: 20.2% (339) · No MX: 12.7% (213) · Other Third-Party MX: 11.3% (190) · Google Workspace: 5.8% (97) · Self-Hosted Domain MX: 4.9% (83) · Cloud Email Security Gateway: 0.9% (15).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (390 of 1,542 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (35.2%, 225 of 640). Comparison: *Webmail & Exchange* is at 45.8% with hybrid ML-KEM (8.0% legacy TLS ≤ 1.2), whereas the remaining 415 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 32.5% with hybrid ML-KEM (28.7% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Småland med öarna Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se21-smaland-med-oarna/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
