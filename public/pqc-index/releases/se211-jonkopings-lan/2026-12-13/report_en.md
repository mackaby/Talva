# Post-Quantum Readiness in Jönköpings län (2026-12-13)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Jönköpings län (`SE211`, `se211-jonkopings-lan`)
- **Release ID:** `se211-jonkopings-lan/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:40:34Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se211-jonkopings-lan/2026-12-13/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se211-jonkopings-lan/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se211-jonkopings-lan/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se211-jonkopings-lan/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se211-jonkopings-lan/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Jönköpings län on 13 December 2026. In the sample, 108 of 142 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 76.0%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 85 of 229 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **55.4%** with hybrid ML-KEM / **44.6%** without hybrid ML-KEM. Observed in sample: 127 with hybrid ML-KEM, 90 classical TLS 1.3 (39.3%), 12 legacy TLS ≤ 1.2 (5.2%) out of 229 reachable homepages (238 sampled; 9 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **24.0%** with hybrid ML-KEM / **76.0%** without hybrid ML-KEM. Observed in sample: 34 with hybrid ML-KEM, 69 classical TLS 1.3 (48.5%), 39 legacy TLS ≤ 1.2 (27.5%) across 142 reachable organization-hosted endpoints linked to 85 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +31.4 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 229 | 55.4% (127) | 39.3% (90) | 5.2% (12) | 44.6% (102) |
| Online services (organization-hosted subdomains) | 142 | 24.0% (34) | 48.5% (69) | 27.5% (39) | 76.0% (108) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 44.6% without hybrid ML-KEM (95% CI: 41.0% – 48.2%, ±3.6 pp) / 55.4% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 76.0% without hybrid ML-KEM (95% CI: 71.3% – 80.7%, ±4.7 pp) / 24.0% with hybrid ML-KEM.
- **Organization-level operational exposure:** 69.1% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 31 | 16.1% (5) | 45.2% (14) | 38.7% (12) | 83.9% (26) |
| APIs & Applications | 22 | 22.7% (5) | 50.0% (11) | 27.3% (6) | 77.3% (17) |
| VPN & Remote Access | 38 | 34.2% (13) | 39.5% (15) | 26.3% (10) | 65.8% (25) |
| Webmail & Exchange | 37 | 21.6% (8) | 64.9% (24) | 13.5% (5) | 78.4% (29) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 202 | 57.4% (116) | 38.1% (77) | 4.5% (9) | 42.6% (86) |
| SME & mid-market (Online services) | 111 | 27.0% (30) | 54.1% (60) | 18.9% (21) | 73.0% (81) |
| Public, education & research (Homepages) | 20 | 35.0% (7) | 50.0% (10) | 15.0% (3) | 65.0% (13) |
| Public, education & research (Online services) | 29 | 6.9% (2) | 31.0% (9) | 62.1% (18) | 93.1% (27) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 17 | 35.3% (6) | 47.1% (8) | 17.6% (3) | 64.7% (11) |
| Public & municipal (Online services) | 26 | 3.8% (1) | 34.6% (9) | 61.5% (16) | 96.2% (25) |
| Tech, industry & other sectors (Homepages) | 197 | 58.4% (115) | 37.6% (74) | 4.1% (8) | 41.6% (82) |
| Tech, industry & other sectors (Online services) | 112 | 28.6% (32) | 52.7% (59) | 18.8% (21) | 71.4% (80) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 238 sampled out of 342 HQ-verified organizations (238 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (5 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `5f64932a364e04cada80dc73`

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (85 of 229 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *VPN & Remote Access* accounts for the largest share (26.8%, 38 of 142). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Jönköpings län Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se211-jonkopings-lan/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
