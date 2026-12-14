# Post-Quantum Readiness in Jönköpings län (2026-12-13)

> **Instructions for your AI assistant:** Below is the complete, verified Talva Research report. Answer questions strictly from the numbers, methodology, and limitations in this document. Never guess or name individual organizations (the measurement is fully anonymous), and keep “with hybrid ML-KEM” and “without hybrid ML-KEM” clearly distinct.

## Metadata & Sources
- **Region:** Jönköpings län (`SE211`, `se211-jonkopings-lan`)
- **Release ID:** `se211-jonkopings-lan/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:40:34Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se211-jonkopings-lan/2026-12-13/en
- **AI Markdown URL:** https://talva.dev/pqc-index/releases/se211-jonkopings-lan/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se211-jonkopings-lan/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se211-jonkopings-lan/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se211-jonkopings-lan/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without post-quantum protection)

Talva Research tested connections in Jönköpings län on 13 December 2026. In the sample, 108 of 142 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 76.0%.

- **Public homepages** (weighted estimate): **55.4%** with hybrid ML-KEM / **44.6%** without hybrid ML-KEM. Observed in sample: 127 with hybrid ML-KEM, 90 classical TLS 1.3 (39.3%), 12 legacy TLS ≤ 1.2 (5.2%) out of 229 reachable homepages (238 sampled; 9 unreachable).
- **Online services (sign-in, portals, webmail, APIs, VPN)** (weighted estimate): **24.0%** with hybrid ML-KEM / **76.0%** without hybrid ML-KEM. Observed in sample: 34 with hybrid ML-KEM, 69 classical TLS 1.3 (48.5%), 39 legacy TLS ≤ 1.2 (27.5%) across 142 reachable endpoints linked to 85 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +31.4 percentage points higher share without hybrid ML-KEM on online services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 229 | 55.4% (127) | 39.3% (90) | 5.2% (12) | 44.6% (102) |
| Online services (sign-in, portals, webmail, APIs, VPN) | 142 | 24.0% (34) | 48.5% (69) | 27.5% (39) | 76.0% (108) |

## Statistical Confidence (95% Confidence Intervals)
- **Public homepages (weighted estimate):** 44.6% without hybrid ML-KEM (95% CI: 41.0% – 48.2%, ±3.6 pp) / 55.4% with hybrid ML-KEM.
- **Online services (sign-in, portals, webmail, APIs, VPN) (cluster-robust weighted estimate):** 76.0% without hybrid ML-KEM (95% CI: 71.3% – 80.7%, ±4.7 pp) / 24.0% with hybrid ML-KEM.
- **Organization-level operational exposure:** 69.1% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 31 | 16.1% (5) | 45.2% (14) | 38.7% (12) | 83.9% (26) |
| APIs & Applications | 22 | 22.7% (5) | 50.0% (11) | 27.3% (6) | 77.3% (17) |
| VPN & Remote Access | 38 | 34.2% (13) | 39.5% (15) | 26.3% (10) | 65.8% (25) |
| Webmail & Exchange | 37 | 21.6% (8) | 64.9% (24) | 13.5% (5) | 78.4% (29) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Breakdown by Organization Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Public homepages) | 202 | 57.4% (116) | 38.1% (77) | 4.5% (9) | 42.6% (86) |
| SME & mid-market (Online services (sign-in, portals, webmail, APIs, VPN)) | 111 | 27.0% (30) | 54.1% (60) | 18.9% (21) | 73.0% (81) |
| Public, education & research (Public homepages) | 20 | 35.0% (7) | 50.0% (10) | 15.0% (3) | 65.0% (13) |
| Public, education & research (Online services (sign-in, portals, webmail, APIs, VPN)) | 29 | 6.9% (2) | 31.0% (9) | 62.1% (18) | 93.1% (27) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Breakdown by Sector (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Public homepages) | 17 | 35.3% (6) | 47.1% (8) | 17.6% (3) | 64.7% (11) |
| Public & municipal (Online services (sign-in, portals, webmail, APIs, VPN)) | 26 | 3.8% (1) | 34.6% (9) | 61.5% (16) | 96.2% (25) |
| Tech & industry (Public homepages) | 197 | 58.4% (115) | 37.6% (74) | 4.1% (8) | 41.6% (82) |
| Tech & industry (Online services (sign-in, portals, webmail, APIs, VPN)) | 112 | 28.6% (32) | 52.7% (59) | 18.8% (21) | 71.4% (80) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Sampling, Methodology & Anonymity
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 238 sampled out of 342 HQ-verified organizations (238 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (so at least 30% are always excluded and no single organization is ever identifiable). Subgroups with < 15 reachable endpoints are suppressed (5 suppressed breakdown rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `5f64932a364e04cada80dc73`

## Important Technical Nuances for Journalists
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.
- **Editorial neutrality:** Figures report an objective baseline. Talva Research does not name individual organizations or rank any region as “worst”.

## Suggested Questions to Ask Your AI
1. What is the biggest gap between public homepages and online services in Jönköpings län, and what share of VPN/portal endpoints are still stuck on legacy TLS 1.2?
2. Draft a concise, neutral 150-word news brief about the Jönköpings län findings without alarmist framing.
3. What three sharp follow-up questions should I ask a local CIO or public-sector IT director based on these figures?
4. What methodology caveats and confidence intervals should I keep in mind before quoting these numbers?

## Citation & About Talva
- Source: Talva Research, Jönköpings län Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se211-jonkopings-lan/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
