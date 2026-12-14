# Post-Quantum Readiness in Örebro län (2026-12-13)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Örebro län (`SE124`, `se124-orebro-lan`)
- **Release ID:** `se124-orebro-lan/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:15:52Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se124-orebro-lan/2026-12-13/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se124-orebro-lan/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se124-orebro-lan/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se124-orebro-lan/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se124-orebro-lan/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Örebro län on 13 December 2026. In the sample, 73 of 108 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 67.7%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 67 of 189 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **53.9%** with hybrid ML-KEM / **46.1%** without hybrid ML-KEM. Observed in sample: 102 with hybrid ML-KEM, 77 classical TLS 1.3 (40.8%), 10 legacy TLS ≤ 1.2 (5.3%) out of 189 reachable homepages (194 sampled; 5 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **32.3%** with hybrid ML-KEM / **67.7%** without hybrid ML-KEM. Observed in sample: 35 with hybrid ML-KEM, 61 classical TLS 1.3 (56.6%), 12 legacy TLS ≤ 1.2 (11.1%) across 108 reachable organization-hosted endpoints linked to 67 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +21.6 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 189 | 53.9% (102) | 40.8% (77) | 5.3% (10) | 46.1% (87) |
| Online services (organization-hosted subdomains) | 108 | 32.3% (35) | 56.6% (61) | 11.1% (12) | 67.7% (73) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 46.1% without hybrid ML-KEM (95% CI: 42.2% – 50.0%, ±3.9 pp) / 53.9% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 67.7% without hybrid ML-KEM (95% CI: 61.8% – 73.6%, ±5.9 pp) / 32.3% with hybrid ML-KEM.
- **Organization-level operational exposure:** 64.2% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| APIs & Applications | 15 | 20.0% (3) | 66.7% (10) | 13.3% (2) | 80.0% (12) |
| VPN & Remote Access | 18 | 16.7% (3) | 50.0% (9) | 33.3% (6) | 83.3% (15) |
| Webmail & Exchange | 63 | 41.3% (26) | 52.4% (33) | 6.3% (4) | 58.7% (37) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 168 | 55.4% (93) | 39.9% (67) | 4.8% (8) | 44.6% (75) |
| SME & mid-market (Online services) | 93 | 35.5% (33) | 52.7% (49) | 11.8% (11) | 64.5% (60) |
| Public, education & research (Homepages) | 17 | 41.2% (7) | 52.9% (9) | 5.9% (1) | 58.8% (10) |
| Public, education & research (Online services) | 15 | 13.3% (2) | 80.0% (12) | 6.7% (1) | 86.7% (13) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Tech, industry & other sectors (Homepages) | 161 | 55.3% (89) | 39.1% (63) | 5.6% (9) | 44.7% (72) |
| Tech, industry & other sectors (Online services) | 90 | 35.6% (32) | 52.2% (47) | 12.2% (11) | 64.4% (58) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 194 sampled out of 279 HQ-verified organizations (194 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (7 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `6031e958f958651d96fd35e1`

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (67 of 189 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (58.3%, 63 of 108). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Örebro län Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se124-orebro-lan/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
