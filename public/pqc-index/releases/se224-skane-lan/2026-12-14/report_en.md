# Post-Quantum Readiness in Skåne län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Skåne län (`SE224`, `se224-skane-lan`)
- **Release ID:** `se224-skane-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T09:31:22Z`)
- **Methodology:** v3 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se224-skane-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Skåne län on 14 December 2026. In the sample, 204 of 347 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 58.8%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 197 of 489 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **59.5%** with hybrid ML-KEM / **40.5%** without hybrid ML-KEM. Observed in sample: 291 with hybrid ML-KEM, 169 classical TLS 1.3 (34.6%), 29 legacy TLS ≤ 1.2 (5.9%) out of 489 reachable homepages (500 sampled; 11 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **41.2%** with hybrid ML-KEM / **58.8%** without hybrid ML-KEM. Observed in sample: 143 with hybrid ML-KEM, 148 classical TLS 1.3 (42.6%), 56 legacy TLS ≤ 1.2 (16.1%) across 347 reachable organization-hosted endpoints linked to 197 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +18.3 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 489 | 59.5% (291) | 34.6% (169) | 5.9% (29) | 40.5% (198) |
| Online services (organization-hosted subdomains) | 347 | 41.2% (143) | 42.6% (148) | 16.1% (56) | 58.8% (204) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 40.5% without hybrid ML-KEM (95% CI: 36.8% – 44.2%, ±3.7 pp) / 59.5% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 58.8% without hybrid ML-KEM (95% CI: 53.2% – 64.4%, ±5.6 pp) / 41.2% with hybrid ML-KEM.
- **Organization-level operational exposure:** 51.3% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 38 | 52.6% (20) | 31.6% (12) | 15.8% (6) | 47.4% (18) |
| Portals & E-Services | 97 | 49.5% (48) | 30.9% (30) | 19.6% (19) | 50.5% (49) |
| APIs & Applications | 48 | 50.0% (24) | 37.5% (18) | 12.5% (6) | 50.0% (24) |
| VPN & Remote Access | 48 | 18.8% (9) | 56.3% (27) | 25.0% (12) | 81.3% (39) |
| Webmail & Exchange | 116 | 36.2% (42) | 52.6% (61) | 11.2% (13) | 63.8% (74) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 23 | 78.3% (18) | 8.7% (2) | 13.0% (3) | 21.7% (5) |
| Large enterprise (Online services) | 21 | 52.4% (11) | 47.6% (10) | 0.0% (0) | 47.6% (10) |
| SME & mid-market (Homepages) | 427 | 57.8% (247) | 36.5% (156) | 5.6% (24) | 42.2% (180) |
| SME & mid-market (Online services) | 283 | 39.9% (113) | 42.8% (121) | 17.3% (49) | 60.1% (170) |
| Public, education & research (Homepages) | 39 | 66.7% (26) | 28.2% (11) | 5.1% (2) | 33.3% (13) |
| Public, education & research (Online services) | 43 | 44.2% (19) | 39.5% (17) | 16.3% (7) | 55.8% (24) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 18 | 66.7% (12) | 27.8% (5) | 5.6% (1) | 33.3% (6) |
| Public & municipal (Online services) | 37 | 40.5% (15) | 40.5% (15) | 18.9% (7) | 59.5% (22) |
| Healthcare & life science (Homepages) | 42 | 64.3% (27) | 26.2% (11) | 9.5% (4) | 35.7% (15) |
| Healthcare & life science (Online services) | 32 | 56.3% (18) | 43.8% (14) | 0.0% (0) | 43.8% (14) |
| Tech, industry & other sectors (Homepages) | 398 | 57.8% (230) | 36.4% (145) | 5.8% (23) | 42.2% (168) |
| Tech, industry & other sectors (Online services) | 265 | 38.1% (101) | 43.8% (116) | 18.1% (48) | 61.9% (164) |
| Education & research (Homepages) | 21 | 66.7% (14) | 28.6% (6) | 4.8% (1) | 33.3% (7) |
| Education & research (Online services) | < 15 (withheld) | — | — | — | — |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 sampled out of 1,894 HQ-verified organizations (500 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (2 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `717549d7c7e057de4a94792b`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (303 reachable endpoints) combined with same-domain links from public homepages (44 reachable endpoints).
- **Email infrastructure (public DNS MX across all sampled orgs, n = 500):** Microsoft 365: 68.6% (343) · Google Workspace: 8.2% (41) · Other Third-Party MX: 7.8% (39) · Nordic/Managed Webhost: 6.4% (32) · No MX: 5.4% (27) · Cloud Email Security Gateway: 1.8% (9) · Self-Hosted Domain MX: 1.8% (9).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (197 of 489 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (33.4%, 116 of 347). Comparison: *Webmail & Exchange* is at 36.2% with hybrid ML-KEM (11.2% legacy TLS ≤ 1.2), whereas the remaining 231 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 43.7% with hybrid ML-KEM (18.6% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Skåne län Post-Quantum Readiness Index — 2026-12-14.
- https://talva.dev/pqc-index/se224-skane-lan/2026-12-14/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
