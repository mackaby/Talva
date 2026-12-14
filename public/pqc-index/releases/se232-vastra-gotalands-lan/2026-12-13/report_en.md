# Post-Quantum Readiness in Västra Götalands län (2026-12-13)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Västra Götalands län (`SE232`, `se232-vastra-gotalands-lan`)
- **Release ID:** `se232-vastra-gotalands-lan/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:40:38Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se232-vastra-gotalands-lan/2026-12-13/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Västra Götalands län on 13 December 2026. In the sample, 175 of 277 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 63.2%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 172 of 489 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **62.2%** with hybrid ML-KEM / **37.8%** without hybrid ML-KEM. Observed in sample: 304 with hybrid ML-KEM, 164 classical TLS 1.3 (33.5%), 21 legacy TLS ≤ 1.2 (4.3%) out of 489 reachable homepages (500 sampled; 11 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **36.8%** with hybrid ML-KEM / **63.2%** without hybrid ML-KEM. Observed in sample: 102 with hybrid ML-KEM, 127 classical TLS 1.3 (45.8%), 48 legacy TLS ≤ 1.2 (17.3%) across 277 reachable organization-hosted endpoints linked to 172 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +25.4 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 489 | 62.2% (304) | 33.5% (164) | 4.3% (21) | 37.8% (185) |
| Online services (organization-hosted subdomains) | 277 | 36.8% (102) | 45.8% (127) | 17.3% (48) | 63.2% (175) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 37.8% without hybrid ML-KEM (95% CI: 34.2% – 41.4%, ±3.6 pp) / 62.2% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 63.2% without hybrid ML-KEM (95% CI: 57.1% – 69.3%, ±6.1 pp) / 36.8% with hybrid ML-KEM.
- **Organization-level operational exposure:** 62.2% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 17 | 52.9% (9) | 29.4% (5) | 17.6% (3) | 47.1% (8) |
| Portals & E-Services | 38 | 34.2% (13) | 44.7% (17) | 21.1% (8) | 65.8% (25) |
| APIs & Applications | 43 | 48.8% (21) | 39.5% (17) | 11.6% (5) | 51.2% (22) |
| VPN & Remote Access | 47 | 6.4% (3) | 53.2% (25) | 40.4% (19) | 93.6% (44) |
| Webmail & Exchange | 132 | 42.4% (56) | 47.7% (63) | 9.8% (13) | 57.6% (76) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 23 | 47.8% (11) | 43.5% (10) | 8.7% (2) | 52.2% (12) |
| Large enterprise (Online services) | 17 | 23.5% (4) | 58.8% (10) | 17.6% (3) | 76.5% (13) |
| SME & mid-market (Homepages) | 420 | 64.0% (269) | 32.1% (135) | 3.8% (16) | 36.0% (151) |
| SME & mid-market (Online services) | 225 | 36.9% (83) | 46.7% (105) | 16.4% (37) | 63.1% (142) |
| Public, education & research (Homepages) | 46 | 52.2% (24) | 41.3% (19) | 6.5% (3) | 47.8% (22) |
| Public, education & research (Online services) | 35 | 42.9% (15) | 34.3% (12) | 22.9% (8) | 57.1% (20) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 24 | 45.8% (11) | 45.8% (11) | 8.3% (2) | 54.2% (13) |
| Public & municipal (Online services) | 23 | 39.1% (9) | 26.1% (6) | 34.8% (8) | 60.9% (14) |
| Healthcare & life science (Homepages) | 20 | 75.0% (15) | 25.0% (5) | 0.0% (0) | 25.0% (5) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 409 | 63.3% (259) | 32.3% (132) | 4.4% (18) | 36.7% (150) |
| Tech, industry & other sectors (Online services) | 228 | 35.5% (81) | 46.9% (107) | 17.5% (40) | 64.5% (147) |
| Education & research (Homepages) | 22 | 59.1% (13) | 36.4% (8) | 4.5% (1) | 40.9% (9) |
| Education & research (Online services) | < 15 (withheld) | — | — | — | — |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 sampled out of 1,748 HQ-verified organizations (500 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (3 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `c77435e72c4d51bd08f32628`

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (172 of 489 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (47.7%, 132 of 277). Webmail does not drag the headline down: *Webmail & Exchange* is at 42.4% with hybrid ML-KEM (9.8% legacy TLS ≤ 1.2), whereas the remaining 145 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 31.7% with hybrid ML-KEM (24.1% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Västra Götalands län Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se232-vastra-gotalands-lan/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
