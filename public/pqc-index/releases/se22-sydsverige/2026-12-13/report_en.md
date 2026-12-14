# Post-Quantum Readiness in Sydsverige (2026-12-13)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Sydsverige (`SE22`, `se22-sydsverige`)
- **Release ID:** `se22-sydsverige/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:45:17Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se22-sydsverige/2026-12-13/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Sydsverige on 13 December 2026. In the sample, 172 of 273 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 62.5%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 175 of 526 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **57.7%** with hybrid ML-KEM / **42.3%** without hybrid ML-KEM. Observed in sample: 301 with hybrid ML-KEM, 196 classical TLS 1.3 (36.8%), 29 legacy TLS ≤ 1.2 (5.5%) out of 526 reachable homepages (551 sampled; 25 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **37.5%** with hybrid ML-KEM / **62.5%** without hybrid ML-KEM. Observed in sample: 101 with hybrid ML-KEM, 115 classical TLS 1.3 (40.8%), 57 legacy TLS ≤ 1.2 (21.8%) across 273 reachable organization-hosted endpoints linked to 175 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +20.2 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 526 | 57.7% (301) | 36.8% (196) | 5.5% (29) | 42.3% (225) |
| Online services (organization-hosted subdomains) | 273 | 37.5% (101) | 40.8% (115) | 21.8% (57) | 62.5% (172) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 42.3% without hybrid ML-KEM (95% CI: 38.6% – 46.0%, ±3.7 pp) / 57.7% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 62.5% without hybrid ML-KEM (95% CI: 55.9% – 69.1%, ±6.6 pp) / 37.5% with hybrid ML-KEM.
- **Organization-level operational exposure:** 62.0% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 22 | 40.9% (9) | 36.4% (8) | 22.7% (5) | 59.1% (13) |
| Portals & E-Services | 44 | 31.8% (14) | 36.4% (16) | 31.8% (14) | 68.2% (30) |
| APIs & Applications | 40 | 57.5% (23) | 30.0% (12) | 12.5% (5) | 42.5% (17) |
| VPN & Remote Access | 47 | 21.3% (10) | 46.8% (22) | 31.9% (15) | 78.7% (37) |
| Webmail & Exchange | 120 | 37.5% (45) | 47.5% (57) | 15.0% (18) | 62.5% (75) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 24 | 75.0% (18) | 16.7% (4) | 8.3% (2) | 25.0% (6) |
| Large enterprise (Online services) | 17 | 64.7% (11) | 29.4% (5) | 5.9% (1) | 35.3% (6) |
| SME & mid-market (Homepages) | 457 | 56.9% (260) | 38.3% (175) | 4.8% (22) | 43.1% (197) |
| SME & mid-market (Online services) | 232 | 35.8% (83) | 42.7% (99) | 21.6% (50) | 64.2% (149) |
| Public, education & research (Homepages) | 45 | 51.1% (23) | 37.8% (17) | 11.1% (5) | 48.9% (22) |
| Public, education & research (Online services) | 24 | 29.2% (7) | 45.8% (11) | 25.0% (6) | 70.8% (17) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 24 | 54.2% (13) | 29.2% (7) | 16.7% (4) | 45.8% (11) |
| Public & municipal (Online services) | 21 | 23.8% (5) | 47.6% (10) | 28.6% (6) | 76.2% (16) |
| Healthcare & life science (Homepages) | 42 | 52.4% (22) | 45.2% (19) | 2.4% (1) | 47.6% (20) |
| Healthcare & life science (Online services) | 26 | 26.9% (7) | 65.4% (17) | 7.7% (2) | 73.1% (19) |
| Finance & insurance (Homepages) | 16 | 43.8% (7) | 43.8% (7) | 12.5% (2) | 56.3% (9) |
| Finance & insurance (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 423 | 58.9% (249) | 36.2% (153) | 5.0% (21) | 41.1% (174) |
| Tech, industry & other sectors (Online services) | 216 | 38.0% (82) | 39.8% (86) | 22.2% (48) | 62.0% (134) |
| Education & research (Homepages) | 21 | 47.6% (10) | 47.6% (10) | 4.8% (1) | 52.4% (11) |
| Education & research (Online services) | < 15 (withheld) | — | — | — | — |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 551 sampled out of 1,968 HQ-verified organizations (551 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (2 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `1b856a02cddb9886b04804b4`

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (175 of 526 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (44.0%, 120 of 273). Webmail does not drag the headline down: *Webmail & Exchange* is at 37.5% with hybrid ML-KEM (15.0% legacy TLS ≤ 1.2), whereas the remaining 153 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 36.6% with hybrid ML-KEM (25.5% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Sydsverige Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se22-sydsverige/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
