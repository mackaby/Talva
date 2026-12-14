# Post-Quantum Readiness in Sydsverige (2026-12-13)

> **Instructions for your AI assistant:** Below is the complete, verified Talva Research report. Answer questions strictly from the numbers, methodology, and limitations in this document. Never guess or name individual organizations (the measurement is fully anonymous), and keep “with hybrid ML-KEM” and “without hybrid ML-KEM” clearly distinct.

## Metadata & Sources
- **Region:** Sydsverige (`SE22`, `se22-sydsverige`)
- **Release ID:** `se22-sydsverige/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:45:17Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se22-sydsverige/2026-12-13/en
- **AI Markdown URL:** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without post-quantum protection)

Talva Research tested connections in Sydsverige on 13 December 2026. In the sample, 172 of 273 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 62.5%.

- **Public homepages** (weighted estimate): **57.7%** with hybrid ML-KEM / **42.3%** without hybrid ML-KEM. Observed in sample: 301 with hybrid ML-KEM, 196 classical TLS 1.3 (36.8%), 29 legacy TLS ≤ 1.2 (5.5%) out of 526 reachable homepages (551 sampled; 25 unreachable).
- **Online services (sign-in, portals, webmail, APIs, VPN)** (weighted estimate): **37.5%** with hybrid ML-KEM / **62.5%** without hybrid ML-KEM. Observed in sample: 101 with hybrid ML-KEM, 115 classical TLS 1.3 (40.8%), 57 legacy TLS ≤ 1.2 (21.8%) across 273 reachable endpoints linked to 175 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +20.2 percentage points higher share without hybrid ML-KEM on online services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 526 | 57.7% (301) | 36.8% (196) | 5.5% (29) | 42.3% (225) |
| Online services (sign-in, portals, webmail, APIs, VPN) | 273 | 37.5% (101) | 40.8% (115) | 21.8% (57) | 62.5% (172) |

## Statistical Confidence (95% Confidence Intervals)
- **Public homepages (weighted estimate):** 42.3% without hybrid ML-KEM (95% CI: 38.6% – 46.0%, ±3.7 pp) / 57.7% with hybrid ML-KEM.
- **Online services (sign-in, portals, webmail, APIs, VPN) (cluster-robust weighted estimate):** 62.5% without hybrid ML-KEM (95% CI: 55.9% – 69.1%, ±6.6 pp) / 37.5% with hybrid ML-KEM.
- **Organization-level operational exposure:** 62.0% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 22 | 40.9% (9) | 36.4% (8) | 22.7% (5) | 59.1% (13) |
| Portals & E-Services | 44 | 31.8% (14) | 36.4% (16) | 31.8% (14) | 68.2% (30) |
| APIs & Applications | 40 | 57.5% (23) | 30.0% (12) | 12.5% (5) | 42.5% (17) |
| VPN & Remote Access | 47 | 21.3% (10) | 46.8% (22) | 31.9% (15) | 78.7% (37) |
| Webmail & Exchange | 120 | 37.5% (45) | 47.5% (57) | 15.0% (18) | 62.5% (75) |

## Breakdown by Organization Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Public homepages) | 24 | 75.0% (18) | 16.7% (4) | 8.3% (2) | 25.0% (6) |
| Large enterprise (Online services (sign-in, portals, webmail, APIs, VPN)) | 17 | 64.7% (11) | 29.4% (5) | 5.9% (1) | 35.3% (6) |
| SME & mid-market (Public homepages) | 457 | 56.9% (260) | 38.3% (175) | 4.8% (22) | 43.1% (197) |
| SME & mid-market (Online services (sign-in, portals, webmail, APIs, VPN)) | 232 | 35.8% (83) | 42.7% (99) | 21.6% (50) | 64.2% (149) |
| Public, education & research (Public homepages) | 45 | 51.1% (23) | 37.8% (17) | 11.1% (5) | 48.9% (22) |
| Public, education & research (Online services (sign-in, portals, webmail, APIs, VPN)) | 24 | 29.2% (7) | 45.8% (11) | 25.0% (6) | 70.8% (17) |

## Breakdown by Sector (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Public homepages) | 24 | 54.2% (13) | 29.2% (7) | 16.7% (4) | 45.8% (11) |
| Public & municipal (Online services (sign-in, portals, webmail, APIs, VPN)) | 21 | 23.8% (5) | 47.6% (10) | 28.6% (6) | 76.2% (16) |
| Healthcare & life science (Public homepages) | 42 | 52.4% (22) | 45.2% (19) | 2.4% (1) | 47.6% (20) |
| Healthcare & life science (Online services (sign-in, portals, webmail, APIs, VPN)) | 26 | 26.9% (7) | 65.4% (17) | 7.7% (2) | 73.1% (19) |
| Finance & insurance (Public homepages) | 16 | 43.8% (7) | 43.8% (7) | 12.5% (2) | 56.3% (9) |
| Tech & industry (Public homepages) | 423 | 58.9% (249) | 36.2% (153) | 5.0% (21) | 41.1% (174) |
| Tech & industry (Online services (sign-in, portals, webmail, APIs, VPN)) | 216 | 38.0% (82) | 39.8% (86) | 22.2% (48) | 62.0% (134) |
| Education & research (Public homepages) | 21 | 47.6% (10) | 47.6% (10) | 4.8% (1) | 52.4% (11) |

## Sampling, Methodology & Anonymity
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 551 sampled out of 1,968 HQ-verified organizations (551 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (so at least 30% are always excluded and no single organization is ever identifiable). Subgroups with < 15 reachable endpoints are suppressed (0 suppressed breakdown rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `1b856a02cddb9886b04804b4`

## Important Technical Nuances for Journalists
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.
- **Editorial neutrality:** Figures report an objective baseline. Talva Research does not name individual organizations or rank any region as “worst”.

## Suggested Questions to Ask Your AI
1. What is the biggest gap between public homepages and online services in Sydsverige, and what share of VPN/portal endpoints are still stuck on legacy TLS 1.2?
2. Draft a concise, neutral 150-word news brief about the Sydsverige findings without alarmist framing.
3. What three sharp follow-up questions should I ask a local CIO or public-sector IT director based on these figures?
4. What methodology caveats and confidence intervals should I keep in mind before quoting these numbers?

## Citation & About Talva
- Source: Talva Research, Sydsverige Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se22-sydsverige/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
