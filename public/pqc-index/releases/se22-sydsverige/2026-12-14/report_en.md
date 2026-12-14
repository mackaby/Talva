# Post-Quantum Readiness in Sydsverige (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Sydsverige (`SE22`, `se22-sydsverige`)
- **Release ID:** `se22-sydsverige/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:42Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se22-sydsverige/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Sydsverige on 14 December 2026. In the sample, 198 of 335 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 56.8%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 205 of 780 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **54.2%** with hybrid ML-KEM / **45.8%** without hybrid ML-KEM. Observed in sample: 419 with hybrid ML-KEM, 326 classical TLS 1.3 (41.5%), 35 legacy TLS ≤ 1.2 (4.3%) out of 780 reachable homepages (845 sampled; 65 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **43.2%** with hybrid ML-KEM / **56.8%** without hybrid ML-KEM. Observed in sample: 137 with hybrid ML-KEM, 152 classical TLS 1.3 (46.0%), 46 legacy TLS ≤ 1.2 (10.8%) across 335 reachable organization-hosted endpoints linked to 205 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +11.0 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 780 | 54.2% (419) | 41.5% (326) | 4.3% (35) | 45.8% (361) |
| Online services (organization-hosted subdomains) | 335 | 43.2% (137) | 46.0% (152) | 10.8% (46) | 56.8% (198) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 45.8% without hybrid ML-KEM (95% CI: 41.1% – 50.5%, ±4.7 pp) / 54.2% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 56.8% without hybrid ML-KEM (95% CI: 47.0% – 66.6%, ±9.8 pp) / 43.2% with hybrid ML-KEM.
- **Organization-level operational exposure:** 55.9% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 26 | 53.8% (14) | 30.8% (8) | 15.4% (4) | 46.2% (12) |
| Portals & E-Services | 87 | 48.3% (42) | 35.6% (31) | 16.1% (14) | 51.7% (45) |
| APIs & Applications | 44 | 61.4% (27) | 27.3% (12) | 11.4% (5) | 38.6% (17) |
| VPN & Remote Access | 56 | 21.4% (12) | 57.1% (32) | 21.4% (12) | 78.6% (44) |
| Webmail & Exchange | 122 | 34.4% (42) | 56.6% (69) | 9.0% (11) | 65.6% (80) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 15 | 66.7% (10) | 20.0% (3) | 13.3% (2) | 33.3% (5) |
| Large enterprise (Online services) | < 15 (withheld) | — | — | — | — |
| SME & mid-market (Homepages) | 673 | 52.6% (354) | 43.1% (290) | 4.3% (29) | 47.4% (319) |
| SME & mid-market (Online services) | 273 | 40.7% (111) | 45.4% (124) | 13.9% (38) | 59.3% (162) |
| Public, education & research (Homepages) | 92 | 59.8% (55) | 35.9% (33) | 4.3% (4) | 40.2% (37) |
| Public, education & research (Online services) | 53 | 41.5% (22) | 43.4% (23) | 15.1% (8) | 58.5% (31) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 67 | 61.2% (41) | 35.8% (24) | 3.0% (2) | 38.8% (26) |
| Public & municipal (Online services) | 37 | 29.7% (11) | 48.6% (18) | 21.6% (8) | 70.3% (26) |
| Healthcare & life science (Homepages) | 76 | 57.9% (44) | 40.8% (31) | 1.3% (1) | 42.1% (32) |
| Healthcare & life science (Online services) | 28 | 32.1% (9) | 67.9% (19) | 0.0% (0) | 67.9% (19) |
| Finance & insurance (Homepages) | 21 | 57.1% (12) | 38.1% (8) | 4.8% (1) | 42.9% (9) |
| Finance & insurance (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 594 | 52.0% (309) | 43.1% (256) | 4.9% (29) | 48.0% (285) |
| Tech, industry & other sectors (Online services) | 243 | 39.9% (97) | 44.4% (108) | 15.6% (38) | 60.1% (146) |
| Education & research (Homepages) | 22 | 59.1% (13) | 31.8% (7) | 9.1% (2) | 40.9% (9) |
| Education & research (Online services) | 16 | 68.8% (11) | 31.3% (5) | 0.0% (0) | 31.3% (5) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 845 drawn via disproportionate stratified probability sampling from 6,591 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (845 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (2 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `07bc4e4023b0e78a3223ca06`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (302 reachable endpoints) combined with same-domain links from public homepages (33 reachable endpoints). **MX-verified webmail filter:** 92 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 845):** Microsoft 365: 40.2% (340) · Nordic/Managed Webhost: 18.8% (159) · Other Third-Party MX: 13.8% (117) · Google Workspace: 10.8% (91) · No MX: 10.1% (85) · Self-Hosted Domain MX: 5.1% (43) · Cloud Email Security Gateway: 1.2% (10).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (205 of 780 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (36.4%, 122 of 335). Comparison: *Webmail & Exchange* is at 34.4% with hybrid ML-KEM (9.0% legacy TLS ≤ 1.2), whereas the remaining 213 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 44.6% with hybrid ML-KEM (16.4% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Sydsverige Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se22-sydsverige/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
