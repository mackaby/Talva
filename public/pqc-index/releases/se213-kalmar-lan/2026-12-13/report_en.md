# Post-Quantum Readiness in Kalmar län (2026-12-13)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Kalmar län (`SE213`, `se213-kalmar-lan`)
- **Release ID:** `se213-kalmar-lan/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:40:22Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se213-kalmar-lan/2026-12-13/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se213-kalmar-lan/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se213-kalmar-lan/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se213-kalmar-lan/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se213-kalmar-lan/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Kalmar län on 13 December 2026. In the sample, 44 of 73 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 60.3%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 48 of 119 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **59.8%** with hybrid ML-KEM / **40.2%** without hybrid ML-KEM. Observed in sample: 71 with hybrid ML-KEM, 40 classical TLS 1.3 (33.5%), 8 legacy TLS ≤ 1.2 (6.8%) out of 119 reachable homepages (122 sampled; 3 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **39.7%** with hybrid ML-KEM / **60.3%** without hybrid ML-KEM. Observed in sample: 29 with hybrid ML-KEM, 30 classical TLS 1.3 (41.3%), 14 legacy TLS ≤ 1.2 (19.0%) across 73 reachable organization-hosted endpoints linked to 48 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +20.1 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 119 | 59.8% (71) | 33.5% (40) | 6.8% (8) | 40.2% (48) |
| Online services (organization-hosted subdomains) | 73 | 39.7% (29) | 41.3% (30) | 19.0% (14) | 60.3% (44) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 40.2% without hybrid ML-KEM (95% CI: 35.2% – 45.2%, ±5.0 pp) / 59.8% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 60.3% without hybrid ML-KEM (95% CI: 53.6% – 67.0%, ±6.7 pp) / 39.7% with hybrid ML-KEM.
- **Organization-level operational exposure:** 54.1% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 16 | 25.0% (4) | 43.8% (7) | 31.3% (5) | 75.0% (12) |
| Webmail & Exchange | 29 | 41.4% (12) | 41.4% (12) | 17.2% (5) | 58.6% (17) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 97 | 58.8% (57) | 35.1% (34) | 6.2% (6) | 41.2% (40) |
| SME & mid-market (Online services) | 54 | 44.4% (24) | 37.0% (20) | 18.5% (10) | 55.6% (30) |
| Public, education & research (Homepages) | 17 | 58.8% (10) | 35.3% (6) | 5.9% (1) | 41.2% (7) |
| Public, education & research (Online services) | < 15 (withheld) | — | — | — | — |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Tech, industry & other sectors (Homepages) | 90 | 58.9% (53) | 33.3% (30) | 7.8% (7) | 41.1% (37) |
| Tech, industry & other sectors (Online services) | 59 | 44.1% (26) | 40.7% (24) | 15.3% (9) | 55.9% (33) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 122 sampled out of 177 HQ-verified organizations (122 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (9 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `ba3f713bf408e97d81576efe`

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (48 of 119 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (39.7%, 29 of 73). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Kalmar län Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se213-kalmar-lan/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
