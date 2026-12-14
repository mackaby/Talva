# Post-Quantum Readiness in Östra Mellansverige (2026-12-13)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Östra Mellansverige (`SE12`, `se12-ostra-mellansverige`)
- **Release ID:** `se12-ostra-mellansverige/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:40:34Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se12-ostra-mellansverige/2026-12-13/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se12-ostra-mellansverige/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se12-ostra-mellansverige/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se12-ostra-mellansverige/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se12-ostra-mellansverige/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Östra Mellansverige on 13 December 2026. In the sample, 344 of 522 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 66.0%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 314 of 1,005 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **56.9%** with hybrid ML-KEM / **43.1%** without hybrid ML-KEM. Observed in sample: 572 with hybrid ML-KEM, 370 classical TLS 1.3 (36.8%), 63 legacy TLS ≤ 1.2 (6.3%) out of 1,005 reachable homepages (1,032 sampled; 27 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **34.0%** with hybrid ML-KEM / **66.0%** without hybrid ML-KEM. Observed in sample: 178 with hybrid ML-KEM, 254 classical TLS 1.3 (48.7%), 90 legacy TLS ≤ 1.2 (17.3%) across 522 reachable organization-hosted endpoints linked to 314 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +22.9 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 1,005 | 56.9% (572) | 36.8% (370) | 6.3% (63) | 43.1% (433) |
| Online services (organization-hosted subdomains) | 522 | 34.0% (178) | 48.7% (254) | 17.3% (90) | 66.0% (344) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 43.1% without hybrid ML-KEM (95% CI: 41.4% – 44.8%, ±1.7 pp) / 56.9% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 66.0% without hybrid ML-KEM (95% CI: 63.2% – 68.8%, ±2.8 pp) / 34.0% with hybrid ML-KEM.
- **Organization-level operational exposure:** 61.5% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 49 | 49.0% (24) | 28.6% (14) | 22.4% (11) | 51.0% (25) |
| Portals & E-Services | 81 | 25.9% (21) | 48.1% (39) | 25.9% (21) | 74.1% (60) |
| APIs & Applications | 81 | 38.3% (31) | 44.4% (36) | 17.3% (14) | 61.7% (50) |
| VPN & Remote Access | 81 | 14.8% (12) | 51.9% (42) | 33.3% (27) | 85.2% (69) |
| Webmail & Exchange | 230 | 39.1% (90) | 53.5% (123) | 7.4% (17) | 60.9% (140) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 23 | 47.8% (11) | 34.8% (8) | 17.4% (4) | 52.2% (12) |
| Large enterprise (Online services) | 22 | 18.2% (4) | 59.1% (13) | 22.7% (5) | 81.8% (18) |
| SME & mid-market (Homepages) | 883 | 56.5% (499) | 37.3% (329) | 6.2% (55) | 43.5% (384) |
| SME & mid-market (Online services) | 410 | 36.6% (150) | 49.3% (202) | 14.1% (58) | 63.4% (260) |
| Public, education & research (Homepages) | 99 | 62.6% (62) | 33.3% (33) | 4.0% (4) | 37.4% (37) |
| Public, education & research (Online services) | 90 | 26.7% (24) | 43.3% (39) | 30.0% (27) | 73.3% (66) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 53 | 67.9% (36) | 28.3% (15) | 3.8% (2) | 32.1% (17) |
| Public & municipal (Online services) | 64 | 20.3% (13) | 39.1% (25) | 40.6% (26) | 79.7% (51) |
| Healthcare & life science (Homepages) | 63 | 42.9% (27) | 52.4% (33) | 4.8% (3) | 57.1% (36) |
| Healthcare & life science (Online services) | 26 | 42.3% (11) | 38.5% (10) | 19.2% (5) | 57.7% (15) |
| Finance & insurance (Homepages) | 17 | 70.6% (12) | 23.5% (4) | 5.9% (1) | 29.4% (5) |
| Finance & insurance (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 826 | 57.0% (471) | 36.3% (300) | 6.7% (55) | 43.0% (355) |
| Tech, industry & other sectors (Online services) | 399 | 35.1% (140) | 51.1% (204) | 13.8% (55) | 64.9% (259) |
| Education & research (Homepages) | 46 | 56.5% (26) | 39.1% (18) | 4.3% (2) | 43.5% (20) |
| Education & research (Online services) | 26 | 42.3% (11) | 53.8% (14) | 3.8% (1) | 57.7% (15) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 1,032 sampled out of 1,483 HQ-verified organizations (1,032 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (1 withheld subgroup/service row in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `0ba3891d7ea226ed554676a1`

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (314 of 1,005 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (44.1%, 230 of 522). Webmail does not drag the headline down: *Webmail & Exchange* is at 39.1% with hybrid ML-KEM (7.4% legacy TLS ≤ 1.2), whereas the remaining 292 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 30.1% with hybrid ML-KEM (25.0% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Östra Mellansverige Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se12-ostra-mellansverige/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
