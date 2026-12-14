# Post-Quantum Readiness in Stockholms län (2026-12-13)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Stockholms län (`SE110`, `se110-stockholms-lan`)
- **Release ID:** `se110-stockholms-lan/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:40:34Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se110-stockholms-lan/2026-12-13/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Stockholms län on 13 December 2026. In the sample, 134 of 263 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 50.9%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 164 of 488 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **67.0%** with hybrid ML-KEM / **33.0%** without hybrid ML-KEM. Observed in sample: 327 with hybrid ML-KEM, 134 classical TLS 1.3 (27.5%), 27 legacy TLS ≤ 1.2 (5.5%) out of 488 reachable homepages (500 sampled; 12 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **49.1%** with hybrid ML-KEM / **50.9%** without hybrid ML-KEM. Observed in sample: 129 with hybrid ML-KEM, 92 classical TLS 1.3 (34.9%), 42 legacy TLS ≤ 1.2 (16.0%) across 263 reachable organization-hosted endpoints linked to 164 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +17.9 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 488 | 67.0% (327) | 27.5% (134) | 5.5% (27) | 33.0% (161) |
| Online services (organization-hosted subdomains) | 263 | 49.1% (129) | 34.9% (92) | 16.0% (42) | 50.9% (134) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 33.0% without hybrid ML-KEM (95% CI: 29.0% – 37.0%, ±4.0 pp) / 67.0% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 50.9% without hybrid ML-KEM (95% CI: 44.0% – 57.8%, ±6.9 pp) / 49.1% with hybrid ML-KEM.
- **Organization-level operational exposure:** 47.5% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 23 | 65.2% (15) | 17.4% (4) | 17.4% (4) | 34.8% (8) |
| Portals & E-Services | 30 | 43.3% (13) | 33.3% (10) | 23.3% (7) | 56.7% (17) |
| APIs & Applications | 65 | 52.3% (34) | 26.2% (17) | 21.5% (14) | 47.7% (31) |
| VPN & Remote Access | 28 | 35.7% (10) | 35.7% (10) | 28.6% (8) | 64.3% (18) |
| Webmail & Exchange | 117 | 48.7% (57) | 43.6% (51) | 7.7% (9) | 51.3% (60) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 29 | 58.6% (17) | 31.0% (9) | 10.3% (3) | 41.4% (12) |
| Large enterprise (Online services) | 26 | 15.4% (4) | 61.5% (16) | 23.1% (6) | 84.6% (22) |
| SME & mid-market (Homepages) | 410 | 68.3% (280) | 26.6% (109) | 5.1% (21) | 31.7% (130) |
| SME & mid-market (Online services) | 202 | 55.4% (112) | 29.7% (60) | 14.9% (30) | 44.6% (90) |
| Public, education & research (Homepages) | 49 | 61.2% (30) | 32.7% (16) | 6.1% (3) | 38.8% (19) |
| Public, education & research (Online services) | 35 | 37.1% (13) | 45.7% (16) | 17.1% (6) | 62.9% (22) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 18 | 55.6% (10) | 38.9% (7) | 5.6% (1) | 44.4% (8) |
| Public & municipal (Online services) | 19 | 31.6% (6) | 52.6% (10) | 15.8% (3) | 68.4% (13) |
| Healthcare & life science (Homepages) | 36 | 58.3% (21) | 33.3% (12) | 8.3% (3) | 41.7% (15) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Finance & insurance (Homepages) | 25 | 68.0% (17) | 20.0% (5) | 12.0% (3) | 32.0% (8) |
| Finance & insurance (Online services) | 22 | 36.4% (8) | 36.4% (8) | 27.3% (6) | 63.6% (14) |
| Tech, industry & other sectors (Homepages) | 378 | 68.5% (259) | 26.7% (101) | 4.8% (18) | 31.5% (119) |
| Tech, industry & other sectors (Online services) | 192 | 54.7% (105) | 30.7% (59) | 14.6% (28) | 45.3% (87) |
| Education & research (Homepages) | 31 | 64.5% (20) | 29.0% (9) | 6.5% (2) | 35.5% (11) |
| Education & research (Online services) | 16 | 43.8% (7) | 37.5% (6) | 18.8% (3) | 56.3% (9) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 sampled out of 6,239 HQ-verified organizations (500 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (1 withheld subgroup/service row in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `3df01b439156e4b13607eb9e`

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (164 of 488 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (44.5%, 117 of 263). Webmail does not drag the headline down: *Webmail & Exchange* is at 48.7% with hybrid ML-KEM (7.7% legacy TLS ≤ 1.2), whereas the remaining 146 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 49.3% with hybrid ML-KEM (22.6% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Stockholms län Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se110-stockholms-lan/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
