# Post-Quantum Readiness in Mellersta Norrland (2026-12-13)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Mellersta Norrland (`SE32`, `se32-mellersta-norrland`)
- **Release ID:** `se32-mellersta-norrland/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:15:51Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se32-mellersta-norrland/2026-12-13/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se32-mellersta-norrland/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se32-mellersta-norrland/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se32-mellersta-norrland/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se32-mellersta-norrland/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Mellersta Norrland on 13 December 2026. In the sample, 84 of 128 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 65.7%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 67 of 163 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **55.2%** with hybrid ML-KEM / **44.8%** without hybrid ML-KEM. Observed in sample: 90 with hybrid ML-KEM, 63 classical TLS 1.3 (38.7%), 10 legacy TLS ≤ 1.2 (6.2%) out of 163 reachable homepages (169 sampled; 6 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **34.3%** with hybrid ML-KEM / **65.7%** without hybrid ML-KEM. Observed in sample: 44 with hybrid ML-KEM, 57 classical TLS 1.3 (44.5%), 27 legacy TLS ≤ 1.2 (21.1%) across 128 reachable organization-hosted endpoints linked to 67 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +20.9 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 163 | 55.2% (90) | 38.7% (63) | 6.2% (10) | 44.8% (73) |
| Online services (organization-hosted subdomains) | 128 | 34.3% (44) | 44.5% (57) | 21.1% (27) | 65.7% (84) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 44.8% without hybrid ML-KEM (95% CI: 40.5% – 49.1%, ±4.3 pp) / 55.2% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 65.7% without hybrid ML-KEM (95% CI: 60.1% – 71.3%, ±5.6 pp) / 34.3% with hybrid ML-KEM.
- **Organization-level operational exposure:** 55.2% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 18 | 38.9% (7) | 44.4% (8) | 16.7% (3) | 61.1% (11) |
| Portals & E-Services | 30 | 13.3% (4) | 63.3% (19) | 23.3% (7) | 86.7% (26) |
| APIs & Applications | 16 | 31.3% (5) | 50.0% (8) | 18.8% (3) | 68.8% (11) |
| VPN & Remote Access | 22 | 27.3% (6) | 50.0% (11) | 22.7% (5) | 72.7% (16) |
| Webmail & Exchange | 42 | 52.4% (22) | 26.2% (11) | 21.4% (9) | 47.6% (20) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 135 | 57.0% (77) | 37.0% (50) | 5.9% (8) | 43.0% (58) |
| SME & mid-market (Online services) | 85 | 38.8% (33) | 44.7% (38) | 16.5% (14) | 61.2% (52) |
| Public, education & research (Homepages) | 26 | 46.2% (12) | 46.2% (12) | 7.7% (2) | 53.8% (14) |
| Public, education & research (Online services) | 40 | 25.0% (10) | 45.0% (18) | 30.0% (12) | 75.0% (30) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 15 | 33.3% (5) | 53.3% (8) | 13.3% (2) | 66.7% (10) |
| Public & municipal (Online services) | 28 | 10.7% (3) | 53.6% (15) | 35.7% (10) | 89.3% (25) |
| Tech, industry & other sectors (Homepages) | 124 | 54.8% (68) | 38.7% (48) | 6.5% (8) | 45.2% (56) |
| Tech, industry & other sectors (Online services) | 79 | 39.2% (31) | 44.3% (35) | 16.5% (13) | 60.8% (48) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 169 sampled out of 244 HQ-verified organizations (169 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (4 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `96f68e79c31ae39094bacb86`

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (67 of 163 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (32.8%, 42 of 128). Webmail does not drag the headline down: *Webmail & Exchange* is at 52.4% with hybrid ML-KEM (21.4% legacy TLS ≤ 1.2), whereas the remaining 86 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 25.6% with hybrid ML-KEM (20.9% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Mellersta Norrland Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se32-mellersta-norrland/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
