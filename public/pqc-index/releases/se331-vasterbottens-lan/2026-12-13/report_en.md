# Post-Quantum Readiness in Västerbottens län (2026-12-13)

> **Instructions for your AI assistant:** Below is the complete, verified Talva Research report. Answer questions strictly from the numbers, methodology, and limitations in this document. Never guess or name individual organizations (the measurement is fully anonymous), and keep “with hybrid ML-KEM” and “without hybrid ML-KEM” clearly distinct.

## Metadata & Sources
- **Region:** Västerbottens län (`SE331`, `se331-vasterbottens-lan`)
- **Release ID:** `se331-vasterbottens-lan/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:15:51Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se331-vasterbottens-lan/2026-12-13/en
- **AI Markdown URL:** https://talva.dev/pqc-index/releases/se331-vasterbottens-lan/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se331-vasterbottens-lan/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se331-vasterbottens-lan/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se331-vasterbottens-lan/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without post-quantum protection)

Talva Research tested connections in Västerbottens län on 13 December 2026. In the sample, 52 of 75 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 69.4%.

- **Public homepages** (weighted estimate): **64.7%** with hybrid ML-KEM / **35.3%** without hybrid ML-KEM. Observed in sample: 92 with hybrid ML-KEM, 42 classical TLS 1.3 (29.6%), 8 legacy TLS ≤ 1.2 (5.7%) out of 142 reachable homepages (147 sampled; 5 unreachable).
- **Online services (sign-in, portals, webmail, APIs, VPN)** (weighted estimate): **30.6%** with hybrid ML-KEM / **69.4%** without hybrid ML-KEM. Observed in sample: 23 with hybrid ML-KEM, 37 classical TLS 1.3 (49.3%), 15 legacy TLS ≤ 1.2 (20.1%) across 75 reachable endpoints linked to 42 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +34.1 percentage points higher share without hybrid ML-KEM on online services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 142 | 64.7% (92) | 29.6% (42) | 5.7% (8) | 35.3% (50) |
| Online services (sign-in, portals, webmail, APIs, VPN) | 75 | 30.6% (23) | 49.3% (37) | 20.1% (15) | 69.4% (52) |

## Statistical Confidence (95% Confidence Intervals)
- **Public homepages (weighted estimate):** 35.3% without hybrid ML-KEM (95% CI: 30.9% – 39.7%, ±4.4 pp) / 64.7% with hybrid ML-KEM.
- **Online services (sign-in, portals, webmail, APIs, VPN) (cluster-robust weighted estimate):** 69.4% without hybrid ML-KEM (95% CI: 61.9% – 76.9%, ±7.5 pp) / 30.6% with hybrid ML-KEM.
- **Organization-level operational exposure:** 66.9% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 15 | 13.3% (2) | 60.0% (9) | 26.7% (4) | 86.7% (13) |
| VPN & Remote Access | 19 | 21.1% (4) | 47.4% (9) | 31.6% (6) | 78.9% (15) |
| Webmail & Exchange | 29 | 41.4% (12) | 44.8% (13) | 13.8% (4) | 58.6% (17) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Breakdown by Organization Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Public homepages) | 122 | 67.2% (82) | 27.9% (34) | 4.9% (6) | 32.8% (40) |
| SME & mid-market (Online services (sign-in, portals, webmail, APIs, VPN)) | 51 | 41.2% (21) | 39.2% (20) | 19.6% (10) | 58.8% (30) |
| Public, education & research (Public homepages) | 15 | 53.3% (8) | 40.0% (6) | 6.7% (1) | 46.7% (7) |
| Public, education & research (Online services (sign-in, portals, webmail, APIs, VPN)) | 21 | 0.0% (0) | 81.0% (17) | 19.0% (4) | 100.0% (21) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Breakdown by Sector (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Tech & industry (Public homepages) | 112 | 67.0% (75) | 27.7% (31) | 5.4% (6) | 33.0% (37) |
| Tech & industry (Online services (sign-in, portals, webmail, APIs, VPN)) | 50 | 44.0% (22) | 38.0% (19) | 18.0% (9) | 56.0% (28) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Sampling, Methodology & Anonymity
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 147 sampled out of 212 HQ-verified organizations (147 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (so at least 30% are always excluded and no single organization is ever identifiable). Subgroups with < 15 reachable endpoints are suppressed (7 suppressed breakdown rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `7335b5d78fe49604d205120a`

## Important Technical Nuances for Journalists
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.
- **Editorial neutrality:** Figures report an objective baseline. Talva Research does not name individual organizations or rank any region as “worst”.

## Suggested Questions to Ask Your AI
1. What is the biggest gap between public homepages and online services in Västerbottens län, and what share of VPN/portal endpoints are still stuck on legacy TLS 1.2?
2. Draft a concise, neutral 150-word news brief about the Västerbottens län findings without alarmist framing.
3. What three sharp follow-up questions should I ask a local CIO or public-sector IT director based on these figures?
4. What methodology caveats and confidence intervals should I keep in mind before quoting these numbers?

## Citation & About Talva
- Source: Talva Research, Västerbottens län Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se331-vasterbottens-lan/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
