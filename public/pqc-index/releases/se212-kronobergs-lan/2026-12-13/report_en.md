# Post-Quantum Readiness in Kronobergs län (2026-12-13)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Kronobergs län (`SE212`, `se212-kronobergs-lan`)
- **Release ID:** `se212-kronobergs-lan/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:15:53Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se212-kronobergs-lan/2026-12-13/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se212-kronobergs-lan/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se212-kronobergs-lan/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se212-kronobergs-lan/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se212-kronobergs-lan/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Kronobergs län on 13 December 2026. In the sample, 48 of 71 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 67.6%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 44 of 130 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **54.7%** with hybrid ML-KEM / **45.3%** without hybrid ML-KEM. Observed in sample: 71 with hybrid ML-KEM, 51 classical TLS 1.3 (39.2%), 8 legacy TLS ≤ 1.2 (6.1%) out of 130 reachable homepages (133 sampled; 3 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **32.4%** with hybrid ML-KEM / **67.6%** without hybrid ML-KEM. Observed in sample: 23 with hybrid ML-KEM, 26 classical TLS 1.3 (36.4%), 22 legacy TLS ≤ 1.2 (31.2%) across 71 reachable organization-hosted endpoints linked to 44 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +22.3 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 130 | 54.7% (71) | 39.2% (51) | 6.1% (8) | 45.3% (59) |
| Online services (organization-hosted subdomains) | 71 | 32.4% (23) | 36.4% (26) | 31.2% (22) | 67.6% (48) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 45.3% without hybrid ML-KEM (95% CI: 40.5% – 50.1%, ±4.8 pp) / 54.7% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 67.6% without hybrid ML-KEM (95% CI: 59.7% – 75.5%, ±7.9 pp) / 32.4% with hybrid ML-KEM.
- **Organization-level operational exposure:** 69.9% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| VPN & Remote Access | 22 | 18.2% (4) | 45.5% (10) | 36.4% (8) | 81.8% (18) |
| Webmail & Exchange | 25 | 52.0% (13) | 40.0% (10) | 8.0% (2) | 48.0% (12) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 120 | 53.3% (64) | 40.0% (48) | 6.7% (8) | 46.7% (56) |
| SME & mid-market (Online services) | 60 | 33.3% (20) | 40.0% (24) | 26.7% (16) | 66.7% (40) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Tech, industry & other sectors (Homepages) | 117 | 53.0% (62) | 40.2% (47) | 6.8% (8) | 47.0% (55) |
| Tech, industry & other sectors (Online services) | 61 | 34.4% (21) | 39.3% (24) | 26.2% (16) | 65.6% (40) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 133 sampled out of 193 HQ-verified organizations (133 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (9 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `5169dd21356455c618f5ca07`

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (44 of 130 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (35.2%, 25 of 71). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Kronobergs län Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se212-kronobergs-lan/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
