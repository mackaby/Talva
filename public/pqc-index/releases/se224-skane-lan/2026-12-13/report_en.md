# Post-Quantum Readiness in Skåne län (2026-12-13)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Skåne län (`SE224`, `se224-skane-lan`)
- **Release ID:** `se224-skane-lan/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:45:17Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se224-skane-lan/2026-12-13/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Skåne län on 13 December 2026. In the sample, 153 of 246 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 62.2%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 157 of 479 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **58.0%** with hybrid ML-KEM / **42.0%** without hybrid ML-KEM. Observed in sample: 278 with hybrid ML-KEM, 175 classical TLS 1.3 (36.5%), 26 legacy TLS ≤ 1.2 (5.4%) out of 479 reachable homepages (500 sampled; 21 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **37.8%** with hybrid ML-KEM / **62.2%** without hybrid ML-KEM. Observed in sample: 93 with hybrid ML-KEM, 98 classical TLS 1.3 (39.8%), 55 legacy TLS ≤ 1.2 (22.4%) across 246 reachable organization-hosted endpoints linked to 157 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +20.2 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 479 | 58.0% (278) | 36.5% (175) | 5.4% (26) | 42.0% (201) |
| Online services (organization-hosted subdomains) | 246 | 37.8% (93) | 39.8% (98) | 22.4% (55) | 62.2% (153) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 42.0% without hybrid ML-KEM (95% CI: 38.2% – 45.8%, ±3.8 pp) / 58.0% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 62.2% without hybrid ML-KEM (95% CI: 55.4% – 69.0%, ±6.8 pp) / 37.8% with hybrid ML-KEM.
- **Organization-level operational exposure:** 61.8% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 18 | 38.9% (7) | 33.3% (6) | 27.8% (5) | 61.1% (11) |
| Portals & E-Services | 40 | 30.0% (12) | 37.5% (15) | 32.5% (13) | 70.0% (28) |
| APIs & Applications | 40 | 57.5% (23) | 30.0% (12) | 12.5% (5) | 42.5% (17) |
| VPN & Remote Access | 37 | 24.3% (9) | 37.8% (14) | 37.8% (14) | 75.7% (28) |
| Webmail & Exchange | 111 | 37.8% (42) | 45.9% (51) | 16.2% (18) | 62.2% (69) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 21 | 76.2% (16) | 14.3% (3) | 9.5% (2) | 23.8% (5) |
| Large enterprise (Online services) | < 15 (withheld) | — | — | — | — |
| SME & mid-market (Homepages) | 419 | 58.0% (243) | 37.2% (156) | 4.8% (20) | 42.0% (176) |
| SME & mid-market (Online services) | 216 | 38.0% (82) | 39.4% (85) | 22.7% (49) | 62.0% (134) |
| Public, education & research (Homepages) | 39 | 48.7% (19) | 41.0% (16) | 10.3% (4) | 51.3% (20) |
| Public, education & research (Online services) | 17 | 23.5% (4) | 47.1% (8) | 29.4% (5) | 76.5% (13) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 19 | 47.4% (9) | 36.8% (7) | 15.8% (3) | 52.6% (10) |
| Public & municipal (Online services) | < 15 (withheld) | — | — | — | — |
| Healthcare & life science (Homepages) | 39 | 51.3% (20) | 46.2% (18) | 2.6% (1) | 48.7% (19) |
| Healthcare & life science (Online services) | 24 | 29.2% (7) | 62.5% (15) | 8.3% (2) | 70.8% (17) |
| Tech, industry & other sectors (Homepages) | 387 | 60.5% (234) | 34.6% (134) | 4.9% (19) | 39.5% (153) |
| Tech, industry & other sectors (Online services) | 198 | 38.9% (77) | 37.4% (74) | 23.7% (47) | 61.1% (121) |
| Education & research (Homepages) | 20 | 50.0% (10) | 45.0% (9) | 5.0% (1) | 50.0% (10) |
| Education & research (Online services) | < 15 (withheld) | — | — | — | — |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 sampled out of 1,894 HQ-verified organizations (500 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (4 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `803705ee567655738242b9b2`

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (157 of 479 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (45.1%, 111 of 246). Webmail does not drag the headline down: *Webmail & Exchange* is at 37.8% with hybrid ML-KEM (16.2% legacy TLS ≤ 1.2), whereas the remaining 135 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 37.8% with hybrid ML-KEM (27.4% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Skåne län Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se224-skane-lan/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
