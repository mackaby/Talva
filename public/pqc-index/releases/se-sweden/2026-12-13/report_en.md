# Post-Quantum Readiness in Sweden (2026-12-13)

> **Instructions for your AI assistant:** Below is the complete, verified Talva Research report. Answer questions strictly from the numbers, methodology, and limitations in this document. Never guess or name individual organizations (the measurement is fully anonymous), and keep “with hybrid ML-KEM” and “without hybrid ML-KEM” clearly distinct.

## Metadata & Sources
- **Region:** Sweden (`SE`, `se-sweden`)
- **Release ID:** `se-sweden/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:45:17Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se-sweden/2026-12-13/en
- **AI Markdown URL:** https://talva.dev/pqc-index/releases/se-sweden/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se-sweden/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se-sweden/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se-sweden/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without post-quantum protection)

Talva Research tested connections in Sweden on 13 December 2026. In the sample, 1,442 of 2,233 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 58.8%.

- **Public homepages** (weighted estimate): **62.5%** with hybrid ML-KEM / **37.5%** without hybrid ML-KEM. Observed in sample: 2,338 with hybrid ML-KEM, 1,391 classical TLS 1.3 (32.0%), 223 legacy TLS ≤ 1.2 (5.5%) out of 3,952 reachable homepages (4,068 sampled; 116 unreachable).
- **Online services (sign-in, portals, webmail, APIs, VPN)** (weighted estimate): **41.2%** with hybrid ML-KEM / **58.8%** without hybrid ML-KEM. Observed in sample: 791 with hybrid ML-KEM, 996 classical TLS 1.3 (40.5%), 446 legacy TLS ≤ 1.2 (18.4%) across 2,233 reachable endpoints linked to 1,351 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +21.3 percentage points higher share without hybrid ML-KEM on online services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 3,952 | 62.5% (2,338) | 32.0% (1,391) | 5.5% (223) | 37.5% (1,614) |
| Online services (sign-in, portals, webmail, APIs, VPN) | 2,233 | 41.2% (791) | 40.5% (996) | 18.4% (446) | 58.8% (1,442) |

## Statistical Confidence (95% Confidence Intervals)
- **Public homepages (weighted estimate):** 37.5% without hybrid ML-KEM (95% CI: 35.5% – 39.5%, ±2.0 pp) / 62.5% with hybrid ML-KEM.
- **Online services (sign-in, portals, webmail, APIs, VPN) (cluster-robust weighted estimate):** 58.8% without hybrid ML-KEM (95% CI: 55.4% – 62.2%, ±3.4 pp) / 41.2% with hybrid ML-KEM.
- **Organization-level operational exposure:** 55.5% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 182 | 42.3% (77) | 34.1% (62) | 23.6% (43) | 57.7% (105) |
| Portals & E-Services | 375 | 26.9% (101) | 43.2% (162) | 29.9% (112) | 73.1% (274) |
| APIs & Applications | 334 | 44.3% (148) | 38.3% (128) | 17.4% (58) | 55.7% (186) |
| VPN & Remote Access | 407 | 20.1% (82) | 49.6% (202) | 30.2% (123) | 79.9% (325) |
| Webmail & Exchange | 935 | 41.0% (383) | 47.3% (442) | 11.8% (110) | 59.0% (552) |

## Breakdown by Organization Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Public homepages) | 140 | 58.6% (82) | 31.4% (44) | 10.0% (14) | 41.4% (58) |
| Large enterprise (Online services (sign-in, portals, webmail, APIs, VPN)) | 121 | 31.4% (38) | 49.6% (60) | 19.0% (23) | 68.6% (83) |
| SME & mid-market (Public homepages) | 3,411 | 59.3% (2,024) | 35.3% (1,204) | 5.4% (183) | 40.7% (1,387) |
| SME & mid-market (Online services (sign-in, portals, webmail, APIs, VPN)) | 1,735 | 38.3% (665) | 44.4% (771) | 17.2% (299) | 61.7% (1,070) |
| Public, education & research (Public homepages) | 401 | 57.9% (232) | 35.7% (143) | 6.5% (26) | 42.1% (169) |
| Public, education & research (Online services (sign-in, portals, webmail, APIs, VPN)) | 377 | 23.3% (88) | 43.8% (165) | 32.9% (124) | 76.7% (289) |

## Breakdown by Sector (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Public homepages) | 224 | 57.6% (129) | 34.8% (78) | 7.6% (17) | 42.4% (95) |
| Public & municipal (Online services (sign-in, portals, webmail, APIs, VPN)) | 283 | 17.3% (49) | 43.5% (123) | 39.2% (111) | 82.7% (234) |
| Healthcare & life science (Public homepages) | 235 | 51.5% (121) | 43.8% (103) | 4.7% (11) | 48.5% (114) |
| Healthcare & life science (Online services (sign-in, portals, webmail, APIs, VPN)) | 98 | 34.7% (34) | 49.0% (48) | 16.3% (16) | 65.3% (64) |
| Finance & insurance (Public homepages) | 107 | 63.6% (68) | 29.0% (31) | 7.5% (8) | 36.4% (39) |
| Finance & insurance (Online services (sign-in, portals, webmail, APIs, VPN)) | 51 | 41.2% (21) | 27.5% (14) | 31.4% (16) | 58.8% (30) |
| Tech & industry (Public homepages) | 3,209 | 59.7% (1,917) | 34.7% (1,114) | 5.5% (178) | 40.3% (1,292) |
| Tech & industry (Online services (sign-in, portals, webmail, APIs, VPN)) | 1,707 | 38.0% (648) | 45.0% (769) | 17.0% (290) | 62.0% (1,059) |
| Education & research (Public homepages) | 177 | 58.2% (103) | 36.7% (65) | 5.1% (9) | 41.8% (74) |
| Education & research (Online services (sign-in, portals, webmail, APIs, VPN)) | 94 | 41.5% (39) | 44.7% (42) | 13.8% (13) | 58.5% (55) |

## Sampling, Methodology & Anonymity
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 4,068 sampled out of 13,581 HQ-verified organizations (4,068 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (so at least 30% are always excluded and no single organization is ever identifiable). Subgroups with < 15 reachable endpoints are suppressed (0 suppressed breakdown rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `9fa29b78613f9aa6449254c8`

## Important Technical Nuances for Journalists
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.
- **Editorial neutrality:** Figures report an objective baseline. Talva Research does not name individual organizations or rank any region as “worst”.

## Suggested Questions to Ask Your AI
1. What is the biggest gap between public homepages and online services in Sweden, and what share of VPN/portal endpoints are still stuck on legacy TLS 1.2?
2. Draft a concise, neutral 150-word news brief about the Sweden findings without alarmist framing.
3. What three sharp follow-up questions should I ask a local CIO or public-sector IT director based on these figures?
4. What methodology caveats and confidence intervals should I keep in mind before quoting these numbers?

## Citation & About Talva
- Source: Talva Research, Sweden Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se-sweden/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
