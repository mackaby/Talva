# Post-Quantum Readiness in Småland med öarna (2026-12-13)

> **Instructions for your AI assistant:** Below is the complete, verified Talva Research report. Answer questions strictly from the numbers, methodology, and limitations in this document. Never guess or name individual organizations (the measurement is fully anonymous), and keep “with hybrid ML-KEM” and “without hybrid ML-KEM” clearly distinct.

## Metadata & Sources
- **Region:** Småland med öarna (`SE21`, `se21-smaland-med-oarna`)
- **Release ID:** `se21-smaland-med-oarna/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:40:34Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se21-smaland-med-oarna/2026-12-13/en
- **AI Markdown URL:** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without post-quantum protection)

Talva Research tested connections in Småland med öarna on 13 December 2026. In the sample, 203 of 296 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 68.5%.

- **Public homepages** (weighted estimate): **56.1%** with hybrid ML-KEM / **43.9%** without hybrid ML-KEM. Observed in sample: 276 with hybrid ML-KEM, 187 classical TLS 1.3 (38.0%), 29 legacy TLS ≤ 1.2 (5.9%) out of 492 reachable homepages (507 sampled; 15 unreachable).
- **Online services (sign-in, portals, webmail, APIs, VPN)** (weighted estimate): **31.5%** with hybrid ML-KEM / **68.5%** without hybrid ML-KEM. Observed in sample: 93 with hybrid ML-KEM, 126 classical TLS 1.3 (42.4%), 77 legacy TLS ≤ 1.2 (26.0%) across 296 reachable endpoints linked to 182 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +24.6 percentage points higher share without hybrid ML-KEM on online services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 492 | 56.1% (276) | 38.0% (187) | 5.9% (29) | 43.9% (216) |
| Online services (sign-in, portals, webmail, APIs, VPN) | 296 | 31.5% (93) | 42.4% (126) | 26.0% (77) | 68.5% (203) |

## Statistical Confidence (95% Confidence Intervals)
- **Public homepages (weighted estimate):** 43.9% without hybrid ML-KEM (95% CI: 41.5% – 46.3%, ±2.4 pp) / 56.1% with hybrid ML-KEM.
- **Online services (sign-in, portals, webmail, APIs, VPN) (cluster-robust weighted estimate):** 68.5% without hybrid ML-KEM (95% CI: 64.9% – 72.1%, ±3.6 pp) / 31.5% with hybrid ML-KEM.
- **Organization-level operational exposure:** 63.8% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 23 | 21.7% (5) | 39.1% (9) | 39.1% (9) | 78.3% (18) |
| Portals & E-Services | 62 | 22.6% (14) | 38.7% (24) | 38.7% (24) | 77.4% (48) |
| APIs & Applications | 41 | 36.6% (15) | 39.0% (16) | 24.4% (10) | 63.4% (26) |
| VPN & Remote Access | 74 | 31.1% (23) | 41.9% (31) | 27.0% (20) | 68.9% (51) |
| Webmail & Exchange | 96 | 37.5% (36) | 47.9% (46) | 14.6% (14) | 62.5% (60) |

## Breakdown by Organization Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Public homepages) | 15 | 60.0% (9) | 33.3% (5) | 6.7% (1) | 40.0% (6) |
| SME & mid-market (Public homepages) | 431 | 56.1% (242) | 38.3% (165) | 5.6% (24) | 43.9% (189) |
| SME & mid-market (Online services (sign-in, portals, webmail, APIs, VPN)) | 235 | 34.5% (81) | 44.7% (105) | 20.9% (49) | 65.5% (154) |
| Public, education & research (Public homepages) | 46 | 54.3% (25) | 37.0% (17) | 8.7% (4) | 45.7% (21) |
| Public, education & research (Online services (sign-in, portals, webmail, APIs, VPN)) | 51 | 11.8% (6) | 33.3% (17) | 54.9% (28) | 88.2% (45) |

## Breakdown by Sector (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Public homepages) | 34 | 50.0% (17) | 38.2% (13) | 11.8% (4) | 50.0% (17) |
| Public & municipal (Online services (sign-in, portals, webmail, APIs, VPN)) | 48 | 10.4% (5) | 35.4% (17) | 54.2% (26) | 89.6% (43) |
| Healthcare & life science (Public homepages) | 23 | 47.8% (11) | 47.8% (11) | 4.3% (1) | 52.2% (12) |
| Tech & industry (Public homepages) | 416 | 56.5% (235) | 37.7% (157) | 5.8% (24) | 43.5% (181) |
| Tech & industry (Online services (sign-in, portals, webmail, APIs, VPN)) | 242 | 35.5% (86) | 44.6% (108) | 19.8% (48) | 64.5% (156) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Sampling, Methodology & Anonymity
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 507 sampled out of 733 HQ-verified organizations (507 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (so at least 30% are always excluded and no single organization is ever identifiable). Subgroups with < 15 reachable endpoints are suppressed (2 suppressed breakdown rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `a7f4eccbd89b03b8a46eaa7c`

## Important Technical Nuances for Journalists
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.
- **Editorial neutrality:** Figures report an objective baseline. Talva Research does not name individual organizations or rank any region as “worst”.

## Suggested Questions to Ask Your AI
1. What is the biggest gap between public homepages and online services in Småland med öarna, and what share of VPN/portal endpoints are still stuck on legacy TLS 1.2?
2. Draft a concise, neutral 150-word news brief about the Småland med öarna findings without alarmist framing.
3. What three sharp follow-up questions should I ask a local CIO or public-sector IT director based on these figures?
4. What methodology caveats and confidence intervals should I keep in mind before quoting these numbers?

## Citation & About Talva
- Source: Talva Research, Småland med öarna Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se21-smaland-med-oarna/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
