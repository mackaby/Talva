# Post-Quantum Readiness in Östergötlands län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Östergötlands län (`SE123`, `se123-ostergotlands-lan`)
- **Release ID:** `se123-ostergotlands-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:25Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se123-ostergotlands-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se123-ostergotlands-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se123-ostergotlands-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se123-ostergotlands-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se123-ostergotlands-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Östergötlands län on 14 December 2026. In the sample, 154 of 251 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 56.2%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 129 of 475 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **52.7%** with hybrid ML-KEM / **47.3%** without hybrid ML-KEM. Observed in sample: 257 with hybrid ML-KEM, 194 classical TLS 1.3 (41.9%), 24 legacy TLS ≤ 1.2 (5.4%) out of 475 reachable homepages (500 sampled; 25 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **43.8%** with hybrid ML-KEM / **56.2%** without hybrid ML-KEM. Observed in sample: 97 with hybrid ML-KEM, 98 classical TLS 1.3 (40.4%), 56 legacy TLS ≤ 1.2 (15.8%) across 251 reachable organization-hosted endpoints linked to 129 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +8.9 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 475 | 52.7% (257) | 41.9% (194) | 5.4% (24) | 47.3% (218) |
| Online services (organization-hosted subdomains) | 251 | 43.8% (97) | 40.4% (98) | 15.8% (56) | 56.2% (154) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 47.3% without hybrid ML-KEM (95% CI: 42.4% – 52.2%, ±4.9 pp) / 52.7% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 56.2% without hybrid ML-KEM (95% CI: 47.3% – 65.1%, ±8.9 pp) / 43.8% with hybrid ML-KEM.
- **Organization-level operational exposure:** 52.5% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 29 | 41.4% (12) | 27.6% (8) | 31.0% (9) | 58.6% (17) |
| Portals & E-Services | 66 | 36.4% (24) | 37.9% (25) | 25.8% (17) | 63.6% (42) |
| APIs & Applications | 48 | 56.3% (27) | 31.3% (15) | 12.5% (6) | 43.8% (21) |
| VPN & Remote Access | 49 | 18.4% (9) | 46.9% (23) | 34.7% (17) | 81.6% (40) |
| Webmail & Exchange | 59 | 42.4% (25) | 45.8% (27) | 11.9% (7) | 57.6% (34) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 403 | 54.1% (218) | 40.7% (164) | 5.2% (21) | 45.9% (185) |
| SME & mid-market (Online services) | 174 | 44.8% (78) | 40.8% (71) | 14.4% (25) | 55.2% (96) |
| Public, education & research (Homepages) | 62 | 51.6% (32) | 43.5% (27) | 4.8% (3) | 48.4% (30) |
| Public, education & research (Online services) | 53 | 22.6% (12) | 34.0% (18) | 43.4% (23) | 77.4% (41) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 44 | 43.2% (19) | 50.0% (22) | 6.8% (3) | 56.8% (25) |
| Public & municipal (Online services) | 46 | 15.2% (7) | 34.8% (16) | 50.0% (23) | 84.8% (39) |
| Healthcare & life science (Homepages) | 38 | 68.4% (26) | 31.6% (12) | 0.0% (0) | 31.6% (12) |
| Healthcare & life science (Online services) | 18 | 38.9% (7) | 22.2% (4) | 38.9% (7) | 61.1% (11) |
| Tech, industry & other sectors (Homepages) | 368 | 52.7% (194) | 41.6% (153) | 5.7% (21) | 47.3% (174) |
| Tech, industry & other sectors (Online services) | 177 | 42.9% (76) | 42.9% (76) | 14.1% (25) | 57.1% (101) |
| Education & research (Homepages) | 15 | 66.7% (10) | 33.3% (5) | 0.0% (0) | 33.3% (5) |
| Education & research (Online services) | < 15 (withheld) | — | — | — | — |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 drawn via disproportionate stratified probability sampling from 1,728 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (500 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (3 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `97e0deffe6baf2909b27f44d`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (229 reachable endpoints) combined with same-domain links from public homepages (22 reachable endpoints). **MX-verified webmail filter:** 55 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 500):** Microsoft 365: 53.4% (267) · Nordic/Managed Webhost: 12.2% (61) · No MX: 9.4% (47) · Google Workspace: 9.4% (47) · Other Third-Party MX: 8.4% (42) · Self-Hosted Domain MX: 5.0% (25) · Cloud Email Security Gateway: 2.2% (11).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (129 of 475 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Portals & E-Services* accounts for the largest share (26.3%, 66 of 251). Comparison: *Webmail & Exchange* is at 42.4% with hybrid ML-KEM (11.9% legacy TLS ≤ 1.2), whereas the remaining 192 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 37.5% with hybrid ML-KEM (25.5% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Östergötlands län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se123-ostergotlands-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
