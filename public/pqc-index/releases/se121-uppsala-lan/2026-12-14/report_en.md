# Post-Quantum Readiness in Uppsala län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Uppsala län (`SE121`, `se121-uppsala-lan`)
- **Release ID:** `se121-uppsala-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:45Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se121-uppsala-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se121-uppsala-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se121-uppsala-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se121-uppsala-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se121-uppsala-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Uppsala län on 14 December 2026. In the sample, 101 of 177 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 56.7%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 103 of 449 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **52.1%** with hybrid ML-KEM / **47.9%** without hybrid ML-KEM. Observed in sample: 227 with hybrid ML-KEM, 195 classical TLS 1.3 (40.9%), 27 legacy TLS ≤ 1.2 (7.0%) out of 449 reachable homepages (500 sampled; 51 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **43.3%** with hybrid ML-KEM / **56.7%** without hybrid ML-KEM. Observed in sample: 76 with hybrid ML-KEM, 71 classical TLS 1.3 (40.3%), 30 legacy TLS ≤ 1.2 (16.4%) across 177 reachable organization-hosted endpoints linked to 103 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +8.8 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 449 | 52.1% (227) | 40.9% (195) | 7.0% (27) | 47.9% (222) |
| Online services (organization-hosted subdomains) | 177 | 43.3% (76) | 40.3% (71) | 16.4% (30) | 56.7% (101) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 47.9% without hybrid ML-KEM (95% CI: 43.8% – 52.0%, ±4.1 pp) / 52.1% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 56.7% without hybrid ML-KEM (95% CI: 48.6% – 64.8%, ±8.1 pp) / 43.3% with hybrid ML-KEM.
- **Organization-level operational exposure:** 51.8% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 20 | 60.0% (12) | 20.0% (4) | 20.0% (4) | 40.0% (8) |
| Portals & E-Services | 46 | 45.7% (21) | 34.8% (16) | 19.6% (9) | 54.3% (25) |
| APIs & Applications | 40 | 45.0% (18) | 37.5% (15) | 17.5% (7) | 55.0% (22) |
| VPN & Remote Access | 16 | 25.0% (4) | 43.8% (7) | 31.3% (5) | 75.0% (12) |
| Webmail & Exchange | 55 | 38.2% (21) | 52.7% (29) | 9.1% (5) | 61.8% (34) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 373 | 50.1% (187) | 43.2% (161) | 6.7% (25) | 49.9% (186) |
| SME & mid-market (Online services) | 136 | 42.6% (58) | 41.2% (56) | 16.2% (22) | 57.4% (78) |
| Public, education & research (Homepages) | 72 | 51.4% (37) | 45.8% (33) | 2.8% (2) | 48.6% (35) |
| Public, education & research (Online services) | 34 | 47.1% (16) | 41.2% (14) | 11.8% (4) | 52.9% (18) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 44 | 54.5% (24) | 40.9% (18) | 4.5% (2) | 45.5% (20) |
| Public & municipal (Online services) | 22 | 31.8% (7) | 50.0% (11) | 18.2% (4) | 68.2% (15) |
| Healthcare & life science (Homepages) | 53 | 32.1% (17) | 58.5% (31) | 9.4% (5) | 67.9% (36) |
| Healthcare & life science (Online services) | 16 | 56.3% (9) | 43.8% (7) | 0.0% (0) | 43.8% (7) |
| Finance & insurance (Homepages) | 15 | 53.3% (8) | 33.3% (5) | 13.3% (2) | 46.7% (7) |
| Finance & insurance (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 314 | 53.2% (167) | 41.1% (129) | 5.7% (18) | 46.8% (147) |
| Tech, industry & other sectors (Online services) | 120 | 42.5% (51) | 40.0% (48) | 17.5% (21) | 57.5% (69) |
| Education & research (Homepages) | 23 | 47.8% (11) | 52.2% (12) | 0.0% (0) | 52.2% (12) |
| Education & research (Online services) | < 15 (withheld) | — | — | — | — |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 drawn via disproportionate stratified probability sampling from 1,227 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (500 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (3 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `71018f7d36c6b612d182fa91`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (160 reachable endpoints) combined with same-domain links from public homepages (17 reachable endpoints). **MX-verified webmail filter:** 78 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 500):** Microsoft 365: 44.8% (224) · Nordic/Managed Webhost: 18.4% (92) · No MX: 13.4% (67) · Google Workspace: 9.4% (47) · Other Third-Party MX: 8.6% (43) · Self-Hosted Domain MX: 5.2% (26) · Cloud Email Security Gateway: 0.2% (1).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (103 of 449 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (31.1%, 55 of 177). Comparison: *Webmail & Exchange* is at 38.2% with hybrid ML-KEM (9.1% legacy TLS ≤ 1.2), whereas the remaining 122 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 45.1% with hybrid ML-KEM (20.5% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Uppsala län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se121-uppsala-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
