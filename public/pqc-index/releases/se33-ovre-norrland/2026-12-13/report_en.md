# Post-Quantum Readiness in Övre Norrland (2026-12-13)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Övre Norrland (`SE33`, `se33-ovre-norrland`)
- **Release ID:** `se33-ovre-norrland/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:40:22Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se33-ovre-norrland/2026-12-13/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se33-ovre-norrland/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se33-ovre-norrland/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se33-ovre-norrland/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se33-ovre-norrland/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Övre Norrland on 13 December 2026. In the sample, 111 of 158 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 70.4%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 96 of 278 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **63.6%** with hybrid ML-KEM / **36.4%** without hybrid ML-KEM. Observed in sample: 177 with hybrid ML-KEM, 89 classical TLS 1.3 (32.1%), 12 legacy TLS ≤ 1.2 (4.4%) out of 278 reachable homepages (289 sampled; 11 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **29.6%** with hybrid ML-KEM / **70.4%** without hybrid ML-KEM. Observed in sample: 47 with hybrid ML-KEM, 79 classical TLS 1.3 (50.0%), 32 legacy TLS ≤ 1.2 (20.4%) across 158 reachable organization-hosted endpoints linked to 96 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +34.0 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 278 | 63.6% (177) | 32.1% (89) | 4.4% (12) | 36.4% (101) |
| Online services (organization-hosted subdomains) | 158 | 29.6% (47) | 50.0% (79) | 20.4% (32) | 70.4% (111) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 36.4% without hybrid ML-KEM (95% CI: 33.2% – 39.6%, ±3.2 pp) / 63.6% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 70.4% without hybrid ML-KEM (95% CI: 65.4% – 75.4%, ±5.0 pp) / 29.6% with hybrid ML-KEM.
- **Organization-level operational exposure:** 66.8% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 32 | 28.1% (9) | 43.8% (14) | 28.1% (9) | 71.9% (23) |
| VPN & Remote Access | 32 | 21.9% (7) | 46.9% (15) | 31.3% (10) | 78.1% (25) |
| Webmail & Exchange | 66 | 27.3% (18) | 59.1% (39) | 13.6% (9) | 72.7% (48) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 241 | 65.1% (157) | 31.1% (75) | 3.7% (9) | 34.9% (84) |
| SME & mid-market (Online services) | 115 | 36.5% (42) | 45.2% (52) | 18.3% (21) | 63.5% (73) |
| Public, education & research (Homepages) | 30 | 56.7% (17) | 36.7% (11) | 6.7% (2) | 43.3% (13) |
| Public, education & research (Online services) | 36 | 5.6% (2) | 69.4% (25) | 25.0% (9) | 94.4% (34) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 19 | 52.6% (10) | 42.1% (8) | 5.3% (1) | 47.4% (9) |
| Public & municipal (Online services) | 31 | 3.2% (1) | 67.7% (21) | 29.0% (9) | 96.8% (30) |
| Tech, industry & other sectors (Homepages) | 224 | 64.7% (145) | 31.3% (70) | 4.0% (9) | 35.3% (79) |
| Tech, industry & other sectors (Online services) | 112 | 38.4% (43) | 47.3% (53) | 14.3% (16) | 61.6% (69) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 289 sampled out of 417 HQ-verified organizations (289 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (6 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `8c8674e97182027de1fb9da7`

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (96 of 278 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (41.8%, 66 of 158). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Övre Norrland Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se33-ovre-norrland/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
