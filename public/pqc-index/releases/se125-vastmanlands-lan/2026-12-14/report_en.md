# Post-Quantum Readiness in Västmanlands län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Västmanlands län (`SE125`, `se125-vastmanlands-lan`)
- **Release ID:** `se125-vastmanlands-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:41Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se125-vastmanlands-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se125-vastmanlands-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se125-vastmanlands-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se125-vastmanlands-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se125-vastmanlands-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Västmanlands län on 14 December 2026. In the sample, 100 of 160 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 61.6%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 100 of 454 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **53.7%** with hybrid ML-KEM / **46.3%** without hybrid ML-KEM. Observed in sample: 246 with hybrid ML-KEM, 184 classical TLS 1.3 (41.3%), 24 legacy TLS ≤ 1.2 (5.0%) out of 454 reachable homepages (500 sampled; 46 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **38.4%** with hybrid ML-KEM / **61.6%** without hybrid ML-KEM. Observed in sample: 60 with hybrid ML-KEM, 69 classical TLS 1.3 (44.5%), 31 legacy TLS ≤ 1.2 (17.0%) across 160 reachable organization-hosted endpoints linked to 100 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +15.3 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 454 | 53.7% (246) | 41.3% (184) | 5.0% (24) | 46.3% (208) |
| Online services (organization-hosted subdomains) | 160 | 38.4% (60) | 44.5% (69) | 17.0% (31) | 61.6% (100) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 46.3% without hybrid ML-KEM (95% CI: 42.8% – 49.8%, ±3.5 pp) / 53.7% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 61.6% without hybrid ML-KEM (95% CI: 54.3% – 68.9%, ±7.3 pp) / 38.4% with hybrid ML-KEM.
- **Organization-level operational exposure:** 62.0% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 38 | 36.8% (14) | 36.8% (14) | 26.3% (10) | 63.2% (24) |
| APIs & Applications | 29 | 58.6% (17) | 24.1% (7) | 17.2% (5) | 41.4% (12) |
| VPN & Remote Access | 24 | 4.2% (1) | 62.5% (15) | 33.3% (8) | 95.8% (23) |
| Webmail & Exchange | 55 | 36.4% (20) | 54.5% (30) | 9.1% (5) | 63.6% (35) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 396 | 55.1% (218) | 39.6% (157) | 5.3% (21) | 44.9% (178) |
| SME & mid-market (Online services) | 129 | 42.6% (55) | 39.5% (51) | 17.8% (23) | 57.4% (74) |
| Public, education & research (Homepages) | 55 | 49.1% (27) | 45.5% (25) | 5.5% (3) | 50.9% (28) |
| Public, education & research (Online services) | 29 | 10.3% (3) | 62.1% (18) | 27.6% (8) | 89.7% (26) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 660, portals n = 1,048, APIs n = 578, auth n = 333), see the Sweden national report (`se-sweden`, n = 9,882): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 39 | 43.6% (17) | 53.8% (21) | 2.6% (1) | 56.4% (22) |
| Public & municipal (Online services) | 25 | 4.0% (1) | 68.0% (17) | 28.0% (7) | 96.0% (24) |
| Healthcare & life science (Homepages) | 41 | 51.2% (21) | 46.3% (19) | 2.4% (1) | 48.8% (20) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 351 | 56.1% (197) | 38.2% (134) | 5.7% (20) | 43.9% (154) |
| Tech, industry & other sectors (Online services) | 115 | 42.6% (49) | 40.0% (46) | 17.4% (20) | 57.4% (66) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 drawn via disproportionate stratified probability sampling from 1,011 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (500 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (5 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `e2829e6680c8bd51ad654ff8`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (147 reachable endpoints) combined with same-domain links from public homepages (13 reachable endpoints). **MX-verified webmail filter:** 46 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 500):** Microsoft 365: 48.6% (243) · Nordic/Managed Webhost: 17.8% (89) · No MX: 13.2% (66) · Other Third-Party MX: 8.8% (44) · Google Workspace: 7.8% (39) · Self-Hosted Domain MX: 2.8% (14) · Cloud Email Security Gateway: 1.0% (5).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (100 of 454 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (34.4%, 55 of 160). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Västmanlands län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se125-vastmanlands-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
