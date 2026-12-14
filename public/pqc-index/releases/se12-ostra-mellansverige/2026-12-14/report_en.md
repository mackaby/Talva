# Post-Quantum Readiness in Östra Mellansverige (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Östra Mellansverige (`SE12`, `se12-ostra-mellansverige`)
- **Release ID:** `se12-ostra-mellansverige/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:45Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se12-ostra-mellansverige/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se12-ostra-mellansverige/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se12-ostra-mellansverige/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se12-ostra-mellansverige/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se12-ostra-mellansverige/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Östra Mellansverige on 14 December 2026. In the sample, 561 of 905 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 59.1%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 525 of 2,282 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **53.7%** with hybrid ML-KEM / **46.3%** without hybrid ML-KEM. Observed in sample: 1,232 with hybrid ML-KEM, 922 classical TLS 1.3 (40.8%), 128 legacy TLS ≤ 1.2 (5.5%) out of 2,282 reachable homepages (2,500 sampled; 218 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **40.9%** with hybrid ML-KEM / **59.1%** without hybrid ML-KEM. Observed in sample: 344 with hybrid ML-KEM, 388 classical TLS 1.3 (42.5%), 173 legacy TLS ≤ 1.2 (16.6%) across 905 reachable organization-hosted endpoints linked to 525 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +12.8 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 2,282 | 53.7% (1,232) | 40.8% (922) | 5.5% (128) | 46.3% (1,050) |
| Online services (organization-hosted subdomains) | 905 | 40.9% (344) | 42.5% (388) | 16.6% (173) | 59.1% (561) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 46.3% without hybrid ML-KEM (95% CI: 44.3% – 48.3%, ±2.0 pp) / 53.7% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 59.1% without hybrid ML-KEM (95% CI: 55.1% – 63.1%, ±4.0 pp) / 40.9% with hybrid ML-KEM.
- **Organization-level operational exposure:** 56.2% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 80 | 46.3% (37) | 28.8% (23) | 25.0% (20) | 53.8% (43) |
| Portals & E-Services | 247 | 40.1% (99) | 37.7% (93) | 22.3% (55) | 59.9% (148) |
| APIs & Applications | 158 | 46.2% (73) | 39.9% (63) | 13.9% (22) | 53.8% (85) |
| VPN & Remote Access | 142 | 17.6% (25) | 50.7% (72) | 31.7% (45) | 82.4% (117) |
| Webmail & Exchange | 278 | 39.6% (110) | 49.3% (137) | 11.2% (31) | 60.4% (168) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 22 | 63.6% (14) | 36.4% (8) | 0.0% (0) | 36.4% (8) |
| Large enterprise (Online services) | 35 | 31.4% (11) | 34.3% (12) | 34.3% (12) | 68.6% (24) |
| SME & mid-market (Homepages) | 1,956 | 54.4% (1,064) | 39.7% (777) | 5.9% (115) | 45.6% (892) |
| SME & mid-market (Online services) | 677 | 41.4% (280) | 43.4% (294) | 15.2% (103) | 58.6% (397) |
| Public, education & research (Homepages) | 304 | 50.7% (154) | 45.1% (137) | 4.3% (13) | 49.3% (150) |
| Public, education & research (Online services) | 193 | 27.5% (53) | 42.5% (82) | 30.1% (58) | 72.5% (140) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 210 | 48.1% (101) | 46.7% (98) | 5.2% (11) | 51.9% (109) |
| Public & municipal (Online services) | 161 | 21.7% (35) | 42.9% (69) | 35.4% (57) | 78.3% (126) |
| Healthcare & life science (Homepages) | 210 | 51.0% (107) | 43.8% (92) | 5.2% (11) | 49.0% (103) |
| Healthcare & life science (Online services) | 68 | 51.5% (35) | 30.9% (21) | 17.6% (12) | 48.5% (33) |
| Finance & insurance (Homepages) | 66 | 60.6% (40) | 31.8% (21) | 7.6% (5) | 39.4% (26) |
| Finance & insurance (Online services) | 17 | 29.4% (5) | 23.5% (4) | 47.1% (8) | 70.6% (12) |
| Tech, industry & other sectors (Homepages) | 1,724 | 54.8% (945) | 39.4% (679) | 5.8% (100) | 45.2% (779) |
| Tech, industry & other sectors (Online services) | 632 | 40.0% (253) | 44.8% (283) | 15.2% (96) | 60.0% (379) |
| Education & research (Homepages) | 72 | 54.2% (39) | 44.4% (32) | 1.4% (1) | 45.8% (33) |
| Education & research (Online services) | 27 | 59.3% (16) | 40.7% (11) | 0.0% (0) | 40.7% (11) |

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 2,500 drawn via disproportionate stratified probability sampling from 6,030 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (2,500 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (0 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `6825a94b36f76f5a4cea47b7`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (816 reachable endpoints) combined with same-domain links from public homepages (89 reachable endpoints). **MX-verified webmail filter:** 314 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 2,500):** Microsoft 365: 48.4% (1,209) · Nordic/Managed Webhost: 17.0% (424) · No MX: 12.3% (308) · Other Third-Party MX: 8.8% (220) · Google Workspace: 8.0% (199) · Self-Hosted Domain MX: 4.5% (112) · Cloud Email Security Gateway: 1.1% (28).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (525 of 2,282 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (30.7%, 278 of 905). Comparison: *Webmail & Exchange* is at 39.6% with hybrid ML-KEM (11.2% legacy TLS ≤ 1.2), whereas the remaining 627 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 37.3% with hybrid ML-KEM (22.6% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Östra Mellansverige Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se12-ostra-mellansverige/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
