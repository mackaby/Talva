# Post-Quantum Readiness in Värmlands län (2026-12-13)

> **Instructions for your AI assistant:** Below is the complete, verified Talva Research report. Answer questions strictly from the numbers, methodology, and limitations in this document. Never guess or name individual organizations (the measurement is fully anonymous), and keep “with hybrid ML-KEM” and “without hybrid ML-KEM” clearly distinct.

## Metadata & Sources
- **Region:** Värmlands län (`SE311`, `se311-varmlands-lan`)
- **Release ID:** `se311-varmlands-lan/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:15:53Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se311-varmlands-lan/2026-12-13/en
- **AI Markdown URL:** https://talva.dev/pqc-index/releases/se311-varmlands-lan/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se311-varmlands-lan/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se311-varmlands-lan/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se311-varmlands-lan/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without post-quantum protection)

Talva Research tested connections in Värmlands län on 13 December 2026. In the sample, 48 of 63 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 76.3%.

- **Public homepages** (weighted estimate): **44.9%** with hybrid ML-KEM / **55.1%** without hybrid ML-KEM. Observed in sample: 48 with hybrid ML-KEM, 54 classical TLS 1.3 (50.4%), 5 legacy TLS ≤ 1.2 (4.7%) out of 107 reachable homepages (107 sampled; 0 unreachable).
- **Online services (sign-in, portals, webmail, APIs, VPN)** (weighted estimate): **23.7%** with hybrid ML-KEM / **76.3%** without hybrid ML-KEM. Observed in sample: 15 with hybrid ML-KEM, 31 classical TLS 1.3 (49.2%), 17 legacy TLS ≤ 1.2 (27.1%) across 63 reachable endpoints linked to 39 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +21.2 percentage points higher share without hybrid ML-KEM on online services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 107 | 44.9% (48) | 50.4% (54) | 4.7% (5) | 55.1% (59) |
| Online services (sign-in, portals, webmail, APIs, VPN) | 63 | 23.7% (15) | 49.2% (31) | 27.1% (17) | 76.3% (48) |

## Statistical Confidence (95% Confidence Intervals)
- **Public homepages (weighted estimate):** 55.1% without hybrid ML-KEM (95% CI: 49.9% – 60.3%, ±5.2 pp) / 44.9% with hybrid ML-KEM.
- **Online services (sign-in, portals, webmail, APIs, VPN) (cluster-robust weighted estimate):** 76.3% without hybrid ML-KEM (95% CI: 70.4% – 82.2%, ±5.9 pp) / 23.7% with hybrid ML-KEM.
- **Organization-level operational exposure:** 64.0% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| VPN & Remote Access | 23 | 21.7% (5) | 52.2% (12) | 26.1% (6) | 78.3% (18) |
| Webmail & Exchange | 20 | 30.0% (6) | 45.0% (9) | 25.0% (5) | 70.0% (14) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Breakdown by Organization Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Public homepages) | 92 | 42.4% (39) | 52.2% (48) | 5.4% (5) | 57.6% (53) |
| SME & mid-market (Online services (sign-in, portals, webmail, APIs, VPN)) | 47 | 27.7% (13) | 53.2% (25) | 19.1% (9) | 72.3% (34) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Breakdown by Sector (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Tech & industry (Public homepages) | 88 | 45.5% (40) | 48.9% (43) | 5.7% (5) | 54.5% (48) |
| Tech & industry (Online services (sign-in, portals, webmail, APIs, VPN)) | 51 | 27.5% (14) | 52.9% (27) | 19.6% (10) | 72.5% (37) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity.*

## Sampling, Methodology & Anonymity
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 107 sampled out of 154 HQ-verified organizations (107 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (so at least 30% are always excluded and no single organization is ever identifiable). Subgroups with < 15 reachable endpoints are suppressed (9 suppressed breakdown rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `af1e93bc645d3901b3a396ed`

## Important Technical Nuances for Journalists
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.
- **Editorial neutrality:** Figures report an objective baseline. Talva Research does not name individual organizations or rank any region as “worst”.

## Suggested Questions to Ask Your AI
1. What is the biggest gap between public homepages and online services in Värmlands län, and what share of VPN/portal endpoints are still stuck on legacy TLS 1.2?
2. Draft a concise, neutral 150-word news brief about the Värmlands län findings without alarmist framing.
3. What three sharp follow-up questions should I ask a local CIO or public-sector IT director based on these figures?
4. What methodology caveats and confidence intervals should I keep in mind before quoting these numbers?

## Citation & About Talva
- Source: Talva Research, Värmlands län Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se311-varmlands-lan/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
