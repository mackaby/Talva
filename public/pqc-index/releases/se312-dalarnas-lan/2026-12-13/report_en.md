# Post-Quantum Readiness in Dalarnas län (2026-12-13)

> **Instructions for your AI assistant:** Below is the complete, verified Talva Research report. Answer questions strictly from the numbers, methodology, and limitations in this document. Never guess or name individual organizations (the measurement is fully anonymous), and keep “with hybrid ML-KEM” and “without hybrid ML-KEM” clearly distinct.

## Metadata & Sources
- **Region:** Dalarnas län (`SE312`, `se312-dalarnas-lan`)
- **Release ID:** `se312-dalarnas-lan/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:15:55Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se312-dalarnas-lan/2026-12-13/en
- **AI Markdown URL:** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without post-quantum protection)

Talva Research tested connections in Dalarnas län on 13 December 2026. In the sample, 64 of 103 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 62.1%.

- **Public homepages** (weighted estimate): **63.9%** with hybrid ML-KEM / **36.1%** without hybrid ML-KEM. Observed in sample: 92 with hybrid ML-KEM, 42 classical TLS 1.3 (29.2%), 10 legacy TLS ≤ 1.2 (6.9%) out of 144 reachable homepages (145 sampled; 1 unreachable).
- **Online services (sign-in, portals, webmail, APIs, VPN)** (weighted estimate): **37.9%** with hybrid ML-KEM / **62.1%** without hybrid ML-KEM. Observed in sample: 39 with hybrid ML-KEM, 41 classical TLS 1.3 (39.8%), 23 legacy TLS ≤ 1.2 (22.3%) across 103 reachable endpoints linked to 60 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +26.0 percentage points higher share without hybrid ML-KEM on online services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 144 | 63.9% (92) | 29.2% (42) | 6.9% (10) | 36.1% (52) |
| Online services (sign-in, portals, webmail, APIs, VPN) | 103 | 37.9% (39) | 39.8% (41) | 22.3% (23) | 62.1% (64) |

## Statistical Confidence (95% Confidence Intervals)
- **Public homepages (weighted estimate):** 36.1% without hybrid ML-KEM (95% CI: 31.8% – 40.4%, ±4.3 pp) / 63.9% with hybrid ML-KEM.
- **Online services (sign-in, portals, webmail, APIs, VPN) (cluster-robust weighted estimate):** 62.1% without hybrid ML-KEM (95% CI: 55.7% – 68.5%, ±6.4 pp) / 37.9% with hybrid ML-KEM.
- **Organization-level operational exposure:** 58.3% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 24 | 41.7% (10) | 25.0% (6) | 33.3% (8) | 58.3% (14) |
| VPN & Remote Access | 23 | 8.7% (2) | 65.2% (15) | 26.1% (6) | 91.3% (21) |
| Webmail & Exchange | 39 | 53.8% (21) | 33.3% (13) | 12.8% (5) | 46.2% (18) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Breakdown by Organization Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Public homepages) | 119 | 62.2% (74) | 30.3% (36) | 7.6% (9) | 37.8% (45) |
| SME & mid-market (Online services (sign-in, portals, webmail, APIs, VPN)) | 69 | 42.0% (29) | 42.0% (29) | 15.9% (11) | 58.0% (40) |
| Public, education & research (Public homepages) | 21 | 71.4% (15) | 23.8% (5) | 4.8% (1) | 28.6% (6) |
| Public, education & research (Online services (sign-in, portals, webmail, APIs, VPN)) | 30 | 26.7% (8) | 33.3% (10) | 40.0% (12) | 73.3% (22) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Breakdown by Sector (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Tech & industry (Public homepages) | 112 | 62.5% (70) | 31.3% (35) | 6.3% (7) | 37.5% (42) |
| Tech & industry (Online services (sign-in, portals, webmail, APIs, VPN)) | 73 | 42.5% (31) | 42.5% (31) | 15.1% (11) | 57.5% (42) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Sampling, Methodology & Anonymity
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 145 sampled out of 208 HQ-verified organizations (145 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (so at least 30% are always excluded and no single organization is ever identifiable). Subgroups with < 15 reachable endpoints are suppressed (7 suppressed breakdown rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `e4b0762016ed78b8c7c92290`

## Important Technical Nuances for Journalists
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.
- **Editorial neutrality:** Figures report an objective baseline. Talva Research does not name individual organizations or rank any region as “worst”.

## Suggested Questions to Ask Your AI
1. What is the biggest gap between public homepages and online services in Dalarnas län, and what share of VPN/portal endpoints are still stuck on legacy TLS 1.2?
2. Draft a concise, neutral 150-word news brief about the Dalarnas län findings without alarmist framing.
3. What three sharp follow-up questions should I ask a local CIO or public-sector IT director based on these figures?
4. What methodology caveats and confidence intervals should I keep in mind before quoting these numbers?

## Citation & About Talva
- Source: Talva Research, Dalarnas län Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se312-dalarnas-lan/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
