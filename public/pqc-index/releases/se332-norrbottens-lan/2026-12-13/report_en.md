# Post-Quantum Readiness in Norrbottens län (2026-12-13)

> **Instructions for your AI assistant:** Below is the complete, verified Talva Research report. Answer questions strictly from the numbers, methodology, and limitations in this document. Never guess or name individual organizations (the measurement is fully anonymous), and keep “with hybrid ML-KEM” and “without hybrid ML-KEM” clearly distinct.

## Metadata & Sources
- **Region:** Norrbottens län (`SE332`, `se332-norrbottens-lan`)
- **Release ID:** `se332-norrbottens-lan/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:40:22Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se332-norrbottens-lan/2026-12-13/en
- **AI Markdown URL:** https://talva.dev/pqc-index/releases/se332-norrbottens-lan/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se332-norrbottens-lan/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se332-norrbottens-lan/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se332-norrbottens-lan/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without post-quantum protection)

Talva Research tested connections in Norrbottens län on 13 December 2026. In the sample, 59 of 83 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 71.2%.

- **Public homepages** (weighted estimate): **62.5%** with hybrid ML-KEM / **37.5%** without hybrid ML-KEM. Observed in sample: 85 with hybrid ML-KEM, 47 classical TLS 1.3 (34.6%), 4 legacy TLS ≤ 1.2 (3.0%) out of 136 reachable homepages (142 sampled; 6 unreachable).
- **Online services (sign-in, portals, webmail, APIs, VPN)** (weighted estimate): **28.8%** with hybrid ML-KEM / **71.2%** without hybrid ML-KEM. Observed in sample: 24 with hybrid ML-KEM, 42 classical TLS 1.3 (50.6%), 17 legacy TLS ≤ 1.2 (20.6%) across 83 reachable endpoints linked to 54 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +33.7 percentage points higher share without hybrid ML-KEM on online services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 136 | 62.5% (85) | 34.6% (47) | 3.0% (4) | 37.5% (51) |
| Online services (sign-in, portals, webmail, APIs, VPN) | 83 | 28.8% (24) | 50.6% (42) | 20.6% (17) | 71.2% (59) |

## Statistical Confidence (95% Confidence Intervals)
- **Public homepages (weighted estimate):** 37.5% without hybrid ML-KEM (95% CI: 32.9% – 42.1%, ±4.6 pp) / 62.5% with hybrid ML-KEM.
- **Online services (sign-in, portals, webmail, APIs, VPN) (cluster-robust weighted estimate):** 71.2% without hybrid ML-KEM (95% CI: 64.4% – 78.0%, ±6.8 pp) / 28.8% with hybrid ML-KEM.
- **Organization-level operational exposure:** 66.7% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 17 | 41.2% (7) | 29.4% (5) | 29.4% (5) | 58.8% (10) |
| Webmail & Exchange | 37 | 16.2% (6) | 70.3% (26) | 13.5% (5) | 83.8% (31) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Breakdown by Organization Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Public homepages) | 119 | 63.0% (75) | 34.5% (41) | 2.5% (3) | 37.0% (44) |
| SME & mid-market (Online services (sign-in, portals, webmail, APIs, VPN)) | 64 | 32.8% (21) | 50.0% (32) | 17.2% (11) | 67.2% (43) |
| Public, education & research (Public homepages) | 15 | 60.0% (9) | 33.3% (5) | 6.7% (1) | 40.0% (6) |
| Public, education & research (Online services (sign-in, portals, webmail, APIs, VPN)) | 15 | 13.3% (2) | 53.3% (8) | 33.3% (5) | 86.7% (13) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Breakdown by Sector (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Tech & industry (Public homepages) | 112 | 62.5% (70) | 34.8% (39) | 2.7% (3) | 37.5% (42) |
| Tech & industry (Online services (sign-in, portals, webmail, APIs, VPN)) | 62 | 33.9% (21) | 54.8% (34) | 11.3% (7) | 66.1% (41) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Sampling, Methodology & Anonymity
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 142 sampled out of 205 HQ-verified organizations (142 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (so at least 30% are always excluded and no single organization is ever identifiable). Subgroups with < 15 reachable endpoints are suppressed (8 suppressed breakdown rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `e233aee5f6ddbdefcedf6467`

## Important Technical Nuances for Journalists
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.
- **Editorial neutrality:** Figures report an objective baseline. Talva Research does not name individual organizations or rank any region as “worst”.

## Suggested Questions to Ask Your AI
1. What is the biggest gap between public homepages and online services in Norrbottens län, and what share of VPN/portal endpoints are still stuck on legacy TLS 1.2?
2. Draft a concise, neutral 150-word news brief about the Norrbottens län findings without alarmist framing.
3. What three sharp follow-up questions should I ask a local CIO or public-sector IT director based on these figures?
4. What methodology caveats and confidence intervals should I keep in mind before quoting these numbers?

## Citation & About Talva
- Source: Talva Research, Norrbottens län Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se332-norrbottens-lan/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
