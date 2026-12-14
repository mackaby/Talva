# Post-Quantum Readiness in Västmanlands län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Västmanlands län (`SE125`, `se125-vastmanlands-lan`)
- **Release ID:** `se125-vastmanlands-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T09:31:24Z`)
- **Methodology:** v3 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se125-vastmanlands-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se125-vastmanlands-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se125-vastmanlands-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se125-vastmanlands-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se125-vastmanlands-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Västmanlands län on 14 December 2026. In the sample, 66 of 102 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 64.6%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 65 of 176 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **58.5%** with hybrid ML-KEM / **41.5%** without hybrid ML-KEM. Observed in sample: 103 with hybrid ML-KEM, 58 classical TLS 1.3 (33.0%), 15 legacy TLS ≤ 1.2 (8.5%) out of 176 reachable homepages (180 sampled; 4 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **35.4%** with hybrid ML-KEM / **64.6%** without hybrid ML-KEM. Observed in sample: 36 with hybrid ML-KEM, 43 classical TLS 1.3 (42.1%), 23 legacy TLS ≤ 1.2 (22.4%) across 102 reachable organization-hosted endpoints linked to 65 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +23.1 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 176 | 58.5% (103) | 33.0% (58) | 8.5% (15) | 41.5% (73) |
| Online services (organization-hosted subdomains) | 102 | 35.4% (36) | 42.1% (43) | 22.4% (23) | 64.6% (66) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 41.5% without hybrid ML-KEM (95% CI: 37.4% – 45.6%, ±4.1 pp) / 58.5% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 64.6% without hybrid ML-KEM (95% CI: 58.1% – 71.1%, ±6.5 pp) / 35.4% with hybrid ML-KEM.
- **Organization-level operational exposure:** 60.0% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 28 | 46.4% (13) | 32.1% (9) | 21.4% (6) | 53.6% (15) |
| APIs & Applications | 19 | 52.6% (10) | 36.8% (7) | 10.5% (2) | 47.4% (9) |
| VPN & Remote Access | 18 | 5.6% (1) | 55.6% (10) | 38.9% (7) | 94.4% (17) |
| Webmail & Exchange | 24 | 25.0% (6) | 58.3% (14) | 16.7% (4) | 75.0% (18) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 159 | 57.9% (92) | 33.3% (53) | 8.8% (14) | 42.1% (67) |
| SME & mid-market (Online services) | 78 | 39.7% (31) | 37.2% (29) | 23.1% (18) | 60.3% (47) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Tech, industry & other sectors (Homepages) | 146 | 58.9% (86) | 32.2% (47) | 8.9% (13) | 41.1% (60) |
| Tech, industry & other sectors (Online services) | 71 | 40.8% (29) | 36.6% (26) | 22.5% (16) | 59.2% (42) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 180 sampled out of 258 HQ-verified organizations (180 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (7 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `504f2ce9e856f83da96a8d52`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (91 reachable endpoints) combined with same-domain links from public homepages (11 reachable endpoints).
- **Email infrastructure (public DNS MX across all sampled orgs, n = 180):** Microsoft 365: 76.1% (137) · Google Workspace: 8.9% (16) · Other Third-Party MX: 5.6% (10) · No MX: 4.4% (8) · Nordic/Managed Webhost: 3.3% (6) · Cloud Email Security Gateway: 1.1% (2) · Self-Hosted Domain MX: 0.6% (1).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (65 of 176 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Portals & E-Services* accounts for the largest share (27.5%, 28 of 102). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Västmanlands län Post-Quantum Readiness Index — 2026-12-14.
- https://talva.dev/pqc-index/se125-vastmanlands-lan/2026-12-14/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
