# Post-Quantum Readiness in Västernorrlands län (2026-12-13)

> **Instructions for your AI assistant:** Below is the complete, verified Talva Research report. Answer questions strictly from the numbers, methodology, and limitations in this document. Never guess or name individual organizations (the measurement is fully anonymous), and keep “with hybrid ML-KEM” and “without hybrid ML-KEM” clearly distinct.

## Metadata & Sources
- **Region:** Västernorrlands län (`SE321`, `se321-vasternorrlands-lan`)
- **Release ID:** `se321-vasternorrlands-lan/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:15:51Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se321-vasternorrlands-lan/2026-12-13/en
- **AI Markdown URL:** https://talva.dev/pqc-index/releases/se321-vasternorrlands-lan/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se321-vasternorrlands-lan/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se321-vasternorrlands-lan/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se321-vasternorrlands-lan/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without post-quantum protection)

Talva Research tested connections in Västernorrlands län on 13 December 2026. In the sample, 62 of 96 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 64.6%.

- **Public homepages** (weighted estimate): **55.1%** with hybrid ML-KEM / **44.9%** without hybrid ML-KEM. Observed in sample: 65 with hybrid ML-KEM, 45 classical TLS 1.3 (38.1%), 8 legacy TLS ≤ 1.2 (6.8%) out of 118 reachable homepages (123 sampled; 5 unreachable).
- **Online services (sign-in, portals, webmail, APIs, VPN)** (weighted estimate): **35.4%** with hybrid ML-KEM / **64.6%** without hybrid ML-KEM. Observed in sample: 34 with hybrid ML-KEM, 40 classical TLS 1.3 (41.7%), 22 legacy TLS ≤ 1.2 (22.9%) across 96 reachable endpoints linked to 48 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +19.7 percentage points higher share without hybrid ML-KEM on online services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 118 | 55.1% (65) | 38.1% (45) | 6.8% (8) | 44.9% (53) |
| Online services (sign-in, portals, webmail, APIs, VPN) | 96 | 35.4% (34) | 41.7% (40) | 22.9% (22) | 64.6% (62) |

## Statistical Confidence (95% Confidence Intervals)
- **Public homepages (weighted estimate):** 44.9% without hybrid ML-KEM (95% CI: 39.9% – 49.9%, ±5.0 pp) / 55.1% with hybrid ML-KEM.
- **Online services (sign-in, portals, webmail, APIs, VPN) (cluster-robust weighted estimate):** 64.6% without hybrid ML-KEM (95% CI: 58.2% – 71.0%, ±6.4 pp) / 35.4% with hybrid ML-KEM.
- **Organization-level operational exposure:** 54.1% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 20 | 15.0% (3) | 65.0% (13) | 20.0% (4) | 85.0% (17) |
| VPN & Remote Access | 15 | 26.7% (4) | 40.0% (6) | 33.3% (5) | 73.3% (11) |
| Webmail & Exchange | 33 | 48.5% (16) | 27.3% (9) | 24.2% (8) | 51.5% (17) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Breakdown by Organization Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Public homepages) | 101 | 55.4% (56) | 36.6% (37) | 7.9% (8) | 44.6% (45) |
| SME & mid-market (Online services (sign-in, portals, webmail, APIs, VPN)) | 65 | 40.0% (26) | 40.0% (26) | 20.0% (13) | 60.0% (39) |
| Public, education & research (Public homepages) | 16 | 50.0% (8) | 50.0% (8) | 0.0% (0) | 50.0% (8) |
| Public, education & research (Online services (sign-in, portals, webmail, APIs, VPN)) | 29 | 27.6% (8) | 44.8% (13) | 27.6% (8) | 72.4% (21) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Breakdown by Sector (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Tech & industry (Public homepages) | 95 | 53.7% (51) | 37.9% (36) | 8.4% (8) | 46.3% (44) |
| Tech & industry (Online services (sign-in, portals, webmail, APIs, VPN)) | 61 | 41.0% (25) | 39.3% (24) | 19.7% (12) | 59.0% (36) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Sampling, Methodology & Anonymity
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 123 sampled out of 177 HQ-verified organizations (123 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (so at least 30% are always excluded and no single organization is ever identifiable). Subgroups with < 15 reachable endpoints are suppressed (7 suppressed breakdown rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `6ba004d4b06e15d59144afd3`

## Important Technical Nuances for Journalists
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.
- **Editorial neutrality:** Figures report an objective baseline. Talva Research does not name individual organizations or rank any region as “worst”.

## Suggested Questions to Ask Your AI
1. What is the biggest gap between public homepages and online services in Västernorrlands län, and what share of VPN/portal endpoints are still stuck on legacy TLS 1.2?
2. Draft a concise, neutral 150-word news brief about the Västernorrlands län findings without alarmist framing.
3. What three sharp follow-up questions should I ask a local CIO or public-sector IT director based on these figures?
4. What methodology caveats and confidence intervals should I keep in mind before quoting these numbers?

## Citation & About Talva
- Source: Talva Research, Västernorrlands län Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se321-vasternorrlands-lan/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
