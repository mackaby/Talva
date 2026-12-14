# Post-Quantum Readiness in Norrbottens län (2026-12-13)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Norrbottens län (`SE332`, `se332-norrbottens-lan`)
- **Release ID:** `se332-norrbottens-lan/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:40:22Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se332-norrbottens-lan/2026-12-13/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se332-norrbottens-lan/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se332-norrbottens-lan/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se332-norrbottens-lan/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se332-norrbottens-lan/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Norrbottens län on 13 December 2026. In the sample, 59 of 83 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 71.2%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 54 of 136 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **62.5%** with hybrid ML-KEM / **37.5%** without hybrid ML-KEM. Observed in sample: 85 with hybrid ML-KEM, 47 classical TLS 1.3 (34.6%), 4 legacy TLS ≤ 1.2 (3.0%) out of 136 reachable homepages (142 sampled; 6 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **28.8%** with hybrid ML-KEM / **71.2%** without hybrid ML-KEM. Observed in sample: 24 with hybrid ML-KEM, 42 classical TLS 1.3 (50.6%), 17 legacy TLS ≤ 1.2 (20.6%) across 83 reachable organization-hosted endpoints linked to 54 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +33.7 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 136 | 62.5% (85) | 34.6% (47) | 3.0% (4) | 37.5% (51) |
| Online services (organization-hosted subdomains) | 83 | 28.8% (24) | 50.6% (42) | 20.6% (17) | 71.2% (59) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 37.5% without hybrid ML-KEM (95% CI: 32.9% – 42.1%, ±4.6 pp) / 62.5% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 71.2% without hybrid ML-KEM (95% CI: 64.4% – 78.0%, ±6.8 pp) / 28.8% with hybrid ML-KEM.
- **Organization-level operational exposure:** 66.7% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 17 | 41.2% (7) | 29.4% (5) | 29.4% (5) | 58.8% (10) |
| Webmail & Exchange | 37 | 16.2% (6) | 70.3% (26) | 13.5% (5) | 83.8% (31) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 119 | 63.0% (75) | 34.5% (41) | 2.5% (3) | 37.0% (44) |
| SME & mid-market (Online services) | 64 | 32.8% (21) | 50.0% (32) | 17.2% (11) | 67.2% (43) |
| Public, education & research (Homepages) | 15 | 60.0% (9) | 33.3% (5) | 6.7% (1) | 40.0% (6) |
| Public, education & research (Online services) | 15 | 13.3% (2) | 53.3% (8) | 33.3% (5) | 86.7% (13) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Tech, industry & other sectors (Homepages) | 112 | 62.5% (70) | 34.8% (39) | 2.7% (3) | 37.5% (42) |
| Tech, industry & other sectors (Online services) | 62 | 33.9% (21) | 54.8% (34) | 11.3% (7) | 66.1% (41) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 142 sampled out of 205 HQ-verified organizations (142 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (8 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `e233aee5f6ddbdefcedf6467`

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (54 of 136 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (44.6%, 37 of 83). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Norrbottens län Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se332-norrbottens-lan/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
