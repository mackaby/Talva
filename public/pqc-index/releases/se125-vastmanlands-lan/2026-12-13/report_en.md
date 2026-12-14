# Post-Quantum Readiness in Västmanlands län (2026-12-13)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Västmanlands län (`SE125`, `se125-vastmanlands-lan`)
- **Release ID:** `se125-vastmanlands-lan/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:15:57Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se125-vastmanlands-lan/2026-12-13/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se125-vastmanlands-lan/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se125-vastmanlands-lan/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se125-vastmanlands-lan/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se125-vastmanlands-lan/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Västmanlands län on 13 December 2026. In the sample, 54 of 78 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 69.2%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 51 of 175 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **60.5%** with hybrid ML-KEM / **39.5%** without hybrid ML-KEM. Observed in sample: 106 with hybrid ML-KEM, 55 classical TLS 1.3 (31.5%), 14 legacy TLS ≤ 1.2 (8.0%) out of 175 reachable homepages (180 sampled; 5 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **30.8%** with hybrid ML-KEM / **69.2%** without hybrid ML-KEM. Observed in sample: 24 with hybrid ML-KEM, 33 classical TLS 1.3 (42.3%), 21 legacy TLS ≤ 1.2 (26.9%) across 78 reachable organization-hosted endpoints linked to 51 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +29.7 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 175 | 60.5% (106) | 31.5% (55) | 8.0% (14) | 39.5% (69) |
| Online services (organization-hosted subdomains) | 78 | 30.8% (24) | 42.3% (33) | 26.9% (21) | 69.2% (54) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 39.5% without hybrid ML-KEM (95% CI: 35.5% – 43.5%, ±4.0 pp) / 60.5% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 69.2% without hybrid ML-KEM (95% CI: 62.5% – 75.9%, ±6.7 pp) / 30.8% with hybrid ML-KEM.
- **Organization-level operational exposure:** 66.6% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 16 | 31.3% (5) | 25.0% (4) | 43.8% (7) | 68.8% (11) |
| Webmail & Exchange | 25 | 24.0% (6) | 60.0% (15) | 16.0% (4) | 76.0% (19) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 158 | 60.1% (95) | 31.6% (50) | 8.2% (13) | 39.9% (63) |
| SME & mid-market (Online services) | 68 | 33.8% (23) | 42.6% (29) | 23.5% (16) | 66.2% (45) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Tech, industry & other sectors (Homepages) | 144 | 61.8% (89) | 29.2% (42) | 9.0% (13) | 38.2% (55) |
| Tech, industry & other sectors (Online services) | 61 | 36.1% (22) | 42.6% (26) | 21.3% (13) | 63.9% (39) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 180 sampled out of 258 HQ-verified organizations (180 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (9 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `c9afde6d1494f7de4617526f`

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (51 of 175 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (32.1%, 25 of 78). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Västmanlands län Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se125-vastmanlands-lan/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
