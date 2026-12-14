# Post-Quantum Readiness in Västsverige (2026-12-13)

> **Instructions for your AI assistant:** Below is the complete, verified Talva Research report. Answer questions strictly from the numbers, methodology, and limitations in this document. Never guess or name individual organizations (the measurement is fully anonymous), and keep “with hybrid ML-KEM” and “without hybrid ML-KEM” clearly distinct.

## Metadata & Sources
- **Region:** Västsverige (`SE23`, `se23-vastsverige`)
- **Release ID:** `se23-vastsverige/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:40:38Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se23-vastsverige/2026-12-13/en
- **AI Markdown URL:** https://talva.dev/pqc-index/releases/se23-vastsverige/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se23-vastsverige/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se23-vastsverige/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se23-vastsverige/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without post-quantum protection)

Talva Research tested connections in Västsverige on 13 December 2026. In the sample, 245 of 372 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 64.5%.

- **Public homepages** (weighted estimate): **61.8%** with hybrid ML-KEM / **38.2%** without hybrid ML-KEM. Observed in sample: 400 with hybrid ML-KEM, 223 classical TLS 1.3 (33.9%), 29 legacy TLS ≤ 1.2 (4.4%) out of 652 reachable homepages (669 sampled; 17 unreachable).
- **Online services (sign-in, portals, webmail, APIs, VPN)** (weighted estimate): **35.5%** with hybrid ML-KEM / **64.5%** without hybrid ML-KEM. Observed in sample: 127 with hybrid ML-KEM, 176 classical TLS 1.3 (46.6%), 69 legacy TLS ≤ 1.2 (17.9%) across 372 reachable endpoints linked to 224 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +26.3 percentage points higher share without hybrid ML-KEM on online services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 652 | 61.8% (400) | 33.9% (223) | 4.4% (29) | 38.2% (252) |
| Online services (sign-in, portals, webmail, APIs, VPN) | 372 | 35.5% (127) | 46.6% (176) | 17.9% (69) | 64.5% (245) |

## Statistical Confidence (95% Confidence Intervals)
- **Public homepages (weighted estimate):** 38.2% without hybrid ML-KEM (95% CI: 35.0% – 41.4%, ±3.2 pp) / 61.8% with hybrid ML-KEM.
- **Online services (sign-in, portals, webmail, APIs, VPN) (cluster-robust weighted estimate):** 64.5% without hybrid ML-KEM (95% CI: 59.1% – 69.9%, ±5.4 pp) / 35.5% with hybrid ML-KEM.
- **Organization-level operational exposure:** 62.8% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 24 | 37.5% (9) | 41.7% (10) | 20.8% (5) | 62.5% (15) |
| Portals & E-Services | 51 | 27.5% (14) | 45.1% (23) | 27.5% (14) | 72.5% (37) |
| APIs & Applications | 56 | 44.6% (25) | 42.9% (24) | 12.5% (7) | 55.4% (31) |
| VPN & Remote Access | 67 | 6.0% (4) | 58.2% (39) | 35.8% (24) | 94.0% (63) |
| Webmail & Exchange | 174 | 43.1% (75) | 46.0% (80) | 10.9% (19) | 56.9% (99) |

## Breakdown by Organization Type (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Public homepages) | 30 | 53.3% (16) | 36.7% (11) | 10.0% (3) | 46.7% (14) |
| Large enterprise (Online services (sign-in, portals, webmail, APIs, VPN)) | 23 | 21.7% (5) | 56.5% (13) | 21.7% (5) | 78.3% (18) |
| SME & mid-market (Public homepages) | 563 | 62.3% (351) | 33.6% (189) | 4.1% (23) | 37.7% (212) |
| SME & mid-market (Online services (sign-in, portals, webmail, APIs, VPN)) | 301 | 35.5% (107) | 47.8% (144) | 16.6% (50) | 64.5% (194) |
| Public, education & research (Public homepages) | 59 | 55.9% (33) | 39.0% (23) | 5.1% (3) | 44.1% (26) |
| Public, education & research (Online services (sign-in, portals, webmail, APIs, VPN)) | 48 | 31.3% (15) | 39.6% (19) | 29.2% (14) | 68.8% (33) |

## Breakdown by Sector (observed in sample)

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Public homepages) | 31 | 54.8% (17) | 38.7% (12) | 6.5% (2) | 45.2% (14) |
| Public & municipal (Online services (sign-in, portals, webmail, APIs, VPN)) | 30 | 30.0% (9) | 26.7% (8) | 43.3% (13) | 70.0% (21) |
| Healthcare & life science (Public homepages) | 30 | 63.3% (19) | 36.7% (11) | 0.0% (0) | 36.7% (11) |
| Healthcare & life science (Online services (sign-in, portals, webmail, APIs, VPN)) | 15 | 53.3% (8) | 46.7% (7) | 0.0% (0) | 46.7% (7) |
| Finance & insurance (Public homepages) | 20 | 50.0% (10) | 45.0% (9) | 5.0% (1) | 50.0% (10) |
| Tech & industry (Public homepages) | 543 | 62.2% (338) | 33.1% (180) | 4.6% (25) | 37.8% (205) |
| Tech & industry (Online services (sign-in, portals, webmail, APIs, VPN)) | 305 | 33.8% (103) | 48.5% (148) | 17.7% (54) | 66.2% (202) |
| Education & research (Public homepages) | 28 | 57.1% (16) | 39.3% (11) | 3.6% (1) | 42.9% (12) |
| Education & research (Online services (sign-in, portals, webmail, APIs, VPN)) | 18 | 33.3% (6) | 61.1% (11) | 5.6% (1) | 66.7% (12) |

## Sampling, Methodology & Anonymity
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 669 sampled out of 1,991 HQ-verified organizations (669 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (so at least 30% are always excluded and no single organization is ever identifiable). Subgroups with < 15 reachable endpoints are suppressed (0 suppressed breakdown rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `358adba20314dffa5f1fa2e7`

## Important Technical Nuances for Journalists
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.
- **Editorial neutrality:** Figures report an objective baseline. Talva Research does not name individual organizations or rank any region as “worst”.

## Suggested Questions to Ask Your AI
1. What is the biggest gap between public homepages and online services in Västsverige, and what share of VPN/portal endpoints are still stuck on legacy TLS 1.2?
2. Draft a concise, neutral 150-word news brief about the Västsverige findings without alarmist framing.
3. What three sharp follow-up questions should I ask a local CIO or public-sector IT director based on these figures?
4. What methodology caveats and confidence intervals should I keep in mind before quoting these numbers?

## Citation & About Talva
- Source: Talva Research, Västsverige Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se23-vastsverige/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
