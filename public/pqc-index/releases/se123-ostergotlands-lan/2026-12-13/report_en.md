# Post-Quantum Readiness in Östergötlands län (2026-12-13)

> **Instructions for your AI assistant:** Below is the complete, verified Talva Research report. Answer questions strictly from the numbers, methodology, and limitations in this document. Never guess or name individual organizations (the measurement is fully anonymous), and keep “with hybrid ML-KEM” and “without hybrid ML-KEM” clearly distinct.

## Metadata & Sources
- **Region:** Östergötlands län (`SE123`, `se123-ostergotlands-lan`)
- **Release ID:** `se123-ostergotlands-lan/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:40:26Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se123-ostergotlands-lan/2026-12-13/en
- **AI Markdown URL:** https://talva.dev/pqc-index/releases/se123-ostergotlands-lan/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se123-ostergotlands-lan/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se123-ostergotlands-lan/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se123-ostergotlands-lan/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without post-quantum protection)

Talva Research tested connections in Östergötlands län on 13 December 2026. In the sample, 122 of 181 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 67.4%.

- **Public homepages** (weighted estimate): **59.7%** with hybrid ML-KEM / **40.3%** without hybrid ML-KEM. Observed in sample: 200 with hybrid ML-KEM, 123 classical TLS 1.3 (36.7%), 12 legacy TLS ≤ 1.2 (3.6%) out of 335 reachable homepages (342 sampled; 7 unreachable).
- **Online services (sign-in, portals, webmail, APIs, VPN)** (weighted estimate): **32.6%** with hybrid ML-KEM / **67.4%** without hybrid ML-KEM. Observed in sample: 59 with hybrid ML-KEM, 88 classical TLS 1.3 (48.6%), 34 legacy TLS ≤ 1.2 (18.8%) across 181 reachable endpoints linked to 100 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +27.1 percentage points higher share without hybrid ML-KEM on online services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 335 | 59.7% (200) | 36.7% (123) | 3.6% (12) | 40.3% (135) |
| Online services (sign-in, portals, webmail, APIs, VPN) | 181 | 32.6% (59) | 48.6% (88) | 18.8% (34) | 67.4% (122) |

## Statistical Confidence (95% Confidence Intervals)
- **Public homepages (weighted estimate):** 40.3% without hybrid ML-KEM (95% CI: 37.4% – 43.2%, ±2.9 pp) / 59.7% with hybrid ML-KEM.
- **Online services (sign-in, portals, webmail, APIs, VPN) (cluster-robust weighted estimate):** 67.4% without hybrid ML-KEM (95% CI: 62.6% – 72.2%, ±4.8 pp) / 32.6% with hybrid ML-KEM.
- **Organization-level operational exposure:** 60.0% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 25 | 48.0% (12) | 28.0% (7) | 24.0% (6) | 52.0% (13) |
| Portals & E-Services | 30 | 26.7% (8) | 50.0% (15) | 23.3% (7) | 73.3% (22) |
| APIs & Applications | 31 | 41.9% (13) | 35.5% (11) | 22.6% (7) | 58.1% (18) |
| VPN & Remote Access | 29 | 13.8% (4) | 44.8% (13) | 41.4% (12) | 86.2% (25) |
| Webmail & Exchange | 66 | 33.3% (22) | 63.6% (42) | 3.0% (2) | 66.7% (44) |

## Breakdown by Organization Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Public homepages) | 297 | 58.9% (175) | 37.4% (111) | 3.7% (11) | 41.1% (122) |
| SME & mid-market (Online services (sign-in, portals, webmail, APIs, VPN)) | 140 | 32.9% (46) | 50.7% (71) | 16.4% (23) | 67.1% (94) |
| Public, education & research (Public homepages) | 27 | 66.7% (18) | 29.6% (8) | 3.7% (1) | 33.3% (9) |
| Public, education & research (Online services (sign-in, portals, webmail, APIs, VPN)) | 26 | 34.6% (9) | 38.5% (10) | 26.9% (7) | 65.4% (17) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Breakdown by Sector (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Healthcare & life science (Public homepages) | 21 | 47.6% (10) | 47.6% (10) | 4.8% (1) | 52.4% (11) |
| Tech & industry (Public homepages) | 284 | 59.5% (169) | 37.0% (105) | 3.5% (10) | 40.5% (115) |
| Tech & industry (Online services (sign-in, portals, webmail, APIs, VPN)) | 142 | 31.0% (44) | 52.8% (75) | 16.2% (23) | 69.0% (98) |
| Education & research (Public homepages) | 15 | 80.0% (12) | 20.0% (3) | 0.0% (0) | 20.0% (3) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Sampling, Methodology & Anonymity
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 342 sampled out of 491 HQ-verified organizations (342 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (so at least 30% are always excluded and no single organization is ever identifiable). Subgroups with < 15 reachable endpoints are suppressed (3 suppressed breakdown rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `2c99949485cf63a2b2b93aac`

## Important Technical Nuances for Journalists
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.
- **Editorial neutrality:** Figures report an objective baseline. Talva Research does not name individual organizations or rank any region as “worst”.

## Suggested Questions to Ask Your AI
1. What is the biggest gap between public homepages and online services in Östergötlands län, and what share of VPN/portal endpoints are still stuck on legacy TLS 1.2?
2. Draft a concise, neutral 150-word news brief about the Östergötlands län findings without alarmist framing.
3. What three sharp follow-up questions should I ask a local CIO or public-sector IT director based on these figures?
4. What methodology caveats and confidence intervals should I keep in mind before quoting these numbers?

## Citation & About Talva
- Source: Talva Research, Östergötlands län Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se123-ostergotlands-lan/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
