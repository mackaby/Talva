# Post-Quantum Readiness in Södra Sverige (2026-12-13)

> **Instructions for your AI assistant:** Below is the complete, verified Talva Research report. Answer questions strictly from the numbers, methodology, and limitations in this document. Never guess or name individual organizations (the measurement is fully anonymous), and keep “with hybrid ML-KEM” and “without hybrid ML-KEM” clearly distinct.

## Metadata & Sources
- **Region:** Södra Sverige (`SE2`, `se2-sodra-sverige`)
- **Release ID:** `se2-sodra-sverige/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:45:17Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se2-sodra-sverige/2026-12-13/en
- **AI Markdown URL:** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without post-quantum protection)

Talva Research tested connections in Södra Sverige on 13 December 2026. In the sample, 620 of 941 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 64.4%.

- **Public homepages** (weighted estimate): **59.2%** with hybrid ML-KEM / **40.8%** without hybrid ML-KEM. Observed in sample: 977 with hybrid ML-KEM, 606 classical TLS 1.3 (35.7%), 87 legacy TLS ≤ 1.2 (5.1%) out of 1,670 reachable homepages (1,727 sampled; 57 unreachable).
- **Online services (sign-in, portals, webmail, APIs, VPN)** (weighted estimate): **35.6%** with hybrid ML-KEM / **64.4%** without hybrid ML-KEM. Observed in sample: 321 with hybrid ML-KEM, 417 classical TLS 1.3 (43.6%), 203 legacy TLS ≤ 1.2 (20.8%) across 941 reachable endpoints linked to 581 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +23.6 percentage points higher share without hybrid ML-KEM on online services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 1,670 | 59.2% (977) | 35.7% (606) | 5.1% (87) | 40.8% (693) |
| Online services (sign-in, portals, webmail, APIs, VPN) | 941 | 35.6% (321) | 43.6% (417) | 20.8% (203) | 64.4% (620) |

## Statistical Confidence (95% Confidence Intervals)
- **Public homepages (weighted estimate):** 40.8% without hybrid ML-KEM (95% CI: 38.7% – 42.9%, ±2.1 pp) / 59.2% with hybrid ML-KEM.
- **Online services (sign-in, portals, webmail, APIs, VPN) (cluster-robust weighted estimate):** 64.4% without hybrid ML-KEM (95% CI: 60.8% – 68.0%, ±3.6 pp) / 35.6% with hybrid ML-KEM.
- **Organization-level operational exposure:** 62.6% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 69 | 33.3% (23) | 39.1% (27) | 27.5% (19) | 66.7% (46) |
| Portals & E-Services | 157 | 26.8% (42) | 40.1% (63) | 33.1% (52) | 73.2% (115) |
| APIs & Applications | 137 | 46.0% (63) | 38.0% (52) | 16.1% (22) | 54.0% (74) |
| VPN & Remote Access | 188 | 19.7% (37) | 48.9% (92) | 31.4% (59) | 80.3% (151) |
| Webmail & Exchange | 390 | 40.0% (156) | 46.9% (183) | 13.1% (51) | 60.0% (234) |

## Breakdown by Organization Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Public homepages) | 69 | 62.3% (43) | 29.0% (20) | 8.7% (6) | 37.7% (26) |
| Large enterprise (Online services (sign-in, portals, webmail, APIs, VPN)) | 50 | 44.0% (22) | 44.0% (22) | 12.0% (6) | 56.0% (28) |
| SME & mid-market (Public homepages) | 1,451 | 58.8% (853) | 36.5% (529) | 4.8% (69) | 41.2% (598) |
| SME & mid-market (Online services (sign-in, portals, webmail, APIs, VPN)) | 768 | 35.3% (271) | 45.3% (348) | 19.4% (149) | 64.7% (497) |
| Public, education & research (Public homepages) | 150 | 54.0% (81) | 38.0% (57) | 8.0% (12) | 46.0% (69) |
| Public, education & research (Online services (sign-in, portals, webmail, APIs, VPN)) | 123 | 22.8% (28) | 38.2% (47) | 39.0% (48) | 77.2% (95) |

## Breakdown by Sector (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Public homepages) | 89 | 52.8% (47) | 36.0% (32) | 11.2% (10) | 47.2% (42) |
| Public & municipal (Online services (sign-in, portals, webmail, APIs, VPN)) | 99 | 19.2% (19) | 35.4% (35) | 45.5% (45) | 80.8% (80) |
| Healthcare & life science (Public homepages) | 95 | 54.7% (52) | 43.2% (41) | 2.1% (2) | 45.3% (43) |
| Healthcare & life science (Online services (sign-in, portals, webmail, APIs, VPN)) | 44 | 36.4% (16) | 56.8% (25) | 6.8% (3) | 63.6% (28) |
| Finance & insurance (Public homepages) | 43 | 51.2% (22) | 41.9% (18) | 7.0% (3) | 48.8% (21) |
| Tech & industry (Public homepages) | 1,382 | 59.5% (822) | 35.5% (490) | 5.1% (70) | 40.5% (560) |
| Tech & industry (Online services (sign-in, portals, webmail, APIs, VPN)) | 763 | 35.5% (271) | 44.8% (342) | 19.7% (150) | 64.5% (492) |
| Education & research (Public homepages) | 61 | 55.7% (34) | 41.0% (25) | 3.3% (2) | 44.3% (27) |
| Education & research (Online services (sign-in, portals, webmail, APIs, VPN)) | 24 | 37.5% (9) | 50.0% (12) | 12.5% (3) | 62.5% (15) |

## Sampling, Methodology & Anonymity
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 1,727 sampled out of 4,692 HQ-verified organizations (1,727 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (so at least 30% are always excluded and no single organization is ever identifiable). Subgroups with < 15 reachable endpoints are suppressed (0 suppressed breakdown rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `3723e5be9399ef89c7aa4224`

## Important Technical Nuances for Journalists
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.
- **Editorial neutrality:** Figures report an objective baseline. Talva Research does not name individual organizations or rank any region as “worst”.

## Suggested Questions to Ask Your AI
1. What is the biggest gap between public homepages and online services in Södra Sverige, and what share of VPN/portal endpoints are still stuck on legacy TLS 1.2?
2. Draft a concise, neutral 150-word news brief about the Södra Sverige findings without alarmist framing.
3. What three sharp follow-up questions should I ask a local CIO or public-sector IT director based on these figures?
4. What methodology caveats and confidence intervals should I keep in mind before quoting these numbers?

## Citation & About Talva
- Source: Talva Research, Södra Sverige Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se2-sodra-sverige/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
