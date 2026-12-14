# Post-Quantum Readiness in Blekinge län (2026-12-13)

> **Instructions for your AI assistant:** Below is the complete, verified Talva Research report. Answer questions strictly from the numbers, methodology, and limitations in this document. Never guess or name individual organizations (the measurement is fully anonymous), and keep “with hybrid ML-KEM” and “without hybrid ML-KEM” clearly distinct.

## Metadata & Sources
- **Region:** Blekinge län (`SE221`, `se221-blekinge-lan`)
- **Release ID:** `se221-blekinge-lan/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:15:44Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se221-blekinge-lan/2026-12-13/en
- **AI Markdown URL:** https://talva.dev/pqc-index/releases/se221-blekinge-lan/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se221-blekinge-lan/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se221-blekinge-lan/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se221-blekinge-lan/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without post-quantum protection)

Talva Research tested connections in Blekinge län on 13 December 2026. In the sample, 19 of 27 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 70.2%.

- **Public homepages** (weighted estimate): **49.0%** with hybrid ML-KEM / **51.0%** without hybrid ML-KEM. Observed in sample: 23 with hybrid ML-KEM, 21 classical TLS 1.3 (44.5%), 3 legacy TLS ≤ 1.2 (6.4%) out of 47 reachable homepages (51 sampled; 4 unreachable).
- **Online services (sign-in, portals, webmail, APIs, VPN)** (weighted estimate): **29.8%** with hybrid ML-KEM / **70.2%** without hybrid ML-KEM. Observed in sample: 8 with hybrid ML-KEM, 17 classical TLS 1.3 (62.8%), 2 legacy TLS ≤ 1.2 (7.5%) across 27 reachable endpoints linked to 18 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +19.2 percentage points higher share without hybrid ML-KEM on online services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 47 | 49.0% (23) | 44.5% (21) | 6.4% (3) | 51.0% (24) |
| Online services (sign-in, portals, webmail, APIs, VPN) | 27 | 29.8% (8) | 62.8% (17) | 7.5% (2) | 70.2% (19) |

## Statistical Confidence (95% Confidence Intervals)
- **Public homepages (weighted estimate):** 51.0% without hybrid ML-KEM (95% CI: 42.9% – 59.1%, ±8.1 pp) / 49.0% with hybrid ML-KEM.
- **Online services (sign-in, portals, webmail, APIs, VPN) (cluster-robust weighted estimate):** 70.2% without hybrid ML-KEM (95% CI: 59.2% – 81.2%, ±11.0 pp) / 29.8% with hybrid ML-KEM.
- **Organization-level operational exposure:** 66.2% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (observed in sample)

No individual service category reached the anonymity threshold of at least 15 reachable endpoints in this region.

## Breakdown by Organization Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Public homepages) | 38 | 44.7% (17) | 50.0% (19) | 5.3% (2) | 55.3% (21) |
| SME & mid-market (Online services (sign-in, portals, webmail, APIs, VPN)) | 16 | 6.3% (1) | 87.5% (14) | 6.3% (1) | 93.8% (15) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Breakdown by Sector (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Tech & industry (Public homepages) | 36 | 41.7% (15) | 52.8% (19) | 5.6% (2) | 58.3% (21) |
| Tech & industry (Online services (sign-in, portals, webmail, APIs, VPN)) | 18 | 27.8% (5) | 66.7% (12) | 5.6% (1) | 72.2% (13) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Sampling, Methodology & Anonymity
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 51 sampled out of 74 HQ-verified organizations (51 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (so at least 30% are always excluded and no single organization is ever identifiable). Subgroups with < 15 reachable endpoints are suppressed (10 suppressed breakdown rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `18d127565df99a20982c44cc`

## Important Technical Nuances for Journalists
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.
- **Editorial neutrality:** Figures report an objective baseline. Talva Research does not name individual organizations or rank any region as “worst”.

## Suggested Questions to Ask Your AI
1. What is the biggest gap between public homepages and online services in Blekinge län, and what share of VPN/portal endpoints are still stuck on legacy TLS 1.2?
2. Draft a concise, neutral 150-word news brief about the Blekinge län findings without alarmist framing.
3. What three sharp follow-up questions should I ask a local CIO or public-sector IT director based on these figures?
4. What methodology caveats and confidence intervals should I keep in mind before quoting these numbers?

## Citation & About Talva
- Source: Talva Research, Blekinge län Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se221-blekinge-lan/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
