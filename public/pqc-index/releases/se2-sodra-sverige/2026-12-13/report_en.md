# Post-Quantum Readiness in Södra Sverige (2026-12-13)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Södra Sverige (`SE2`, `se2-sodra-sverige`)
- **Release ID:** `se2-sodra-sverige/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:45:17Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se2-sodra-sverige/2026-12-13/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Södra Sverige on 13 December 2026. In the sample, 620 of 941 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 64.4%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 581 of 1,670 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **59.2%** with hybrid ML-KEM / **40.8%** without hybrid ML-KEM. Observed in sample: 977 with hybrid ML-KEM, 606 classical TLS 1.3 (35.7%), 87 legacy TLS ≤ 1.2 (5.1%) out of 1,670 reachable homepages (1,727 sampled; 57 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **35.6%** with hybrid ML-KEM / **64.4%** without hybrid ML-KEM. Observed in sample: 321 with hybrid ML-KEM, 417 classical TLS 1.3 (43.6%), 203 legacy TLS ≤ 1.2 (20.8%) across 941 reachable organization-hosted endpoints linked to 581 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +23.6 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 1,670 | 59.2% (977) | 35.7% (606) | 5.1% (87) | 40.8% (693) |
| Online services (organization-hosted subdomains) | 941 | 35.6% (321) | 43.6% (417) | 20.8% (203) | 64.4% (620) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 40.8% without hybrid ML-KEM (95% CI: 38.7% – 42.9%, ±2.1 pp) / 59.2% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 64.4% without hybrid ML-KEM (95% CI: 60.8% – 68.0%, ±3.6 pp) / 35.6% with hybrid ML-KEM.
- **Organization-level operational exposure:** 62.6% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 69 | 33.3% (23) | 39.1% (27) | 27.5% (19) | 66.7% (46) |
| Portals & E-Services | 157 | 26.8% (42) | 40.1% (63) | 33.1% (52) | 73.2% (115) |
| APIs & Applications | 137 | 46.0% (63) | 38.0% (52) | 16.1% (22) | 54.0% (74) |
| VPN & Remote Access | 188 | 19.7% (37) | 48.9% (92) | 31.4% (59) | 80.3% (151) |
| Webmail & Exchange | 390 | 40.0% (156) | 46.9% (183) | 13.1% (51) | 60.0% (234) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 69 | 62.3% (43) | 29.0% (20) | 8.7% (6) | 37.7% (26) |
| Large enterprise (Online services) | 50 | 44.0% (22) | 44.0% (22) | 12.0% (6) | 56.0% (28) |
| SME & mid-market (Homepages) | 1,451 | 58.8% (853) | 36.5% (529) | 4.8% (69) | 41.2% (598) |
| SME & mid-market (Online services) | 768 | 35.3% (271) | 45.3% (348) | 19.4% (149) | 64.7% (497) |
| Public, education & research (Homepages) | 150 | 54.0% (81) | 38.0% (57) | 8.0% (12) | 46.0% (69) |
| Public, education & research (Online services) | 123 | 22.8% (28) | 38.2% (47) | 39.0% (48) | 77.2% (95) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 89 | 52.8% (47) | 36.0% (32) | 11.2% (10) | 47.2% (42) |
| Public & municipal (Online services) | 99 | 19.2% (19) | 35.4% (35) | 45.5% (45) | 80.8% (80) |
| Healthcare & life science (Homepages) | 95 | 54.7% (52) | 43.2% (41) | 2.1% (2) | 45.3% (43) |
| Healthcare & life science (Online services) | 44 | 36.4% (16) | 56.8% (25) | 6.8% (3) | 63.6% (28) |
| Finance & insurance (Homepages) | 43 | 51.2% (22) | 41.9% (18) | 7.0% (3) | 48.8% (21) |
| Finance & insurance (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 1,382 | 59.5% (822) | 35.5% (490) | 5.1% (70) | 40.5% (560) |
| Tech, industry & other sectors (Online services) | 763 | 35.5% (271) | 44.8% (342) | 19.7% (150) | 64.5% (492) |
| Education & research (Homepages) | 61 | 55.7% (34) | 41.0% (25) | 3.3% (2) | 44.3% (27) |
| Education & research (Online services) | 24 | 37.5% (9) | 50.0% (12) | 12.5% (3) | 62.5% (15) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 1,727 sampled out of 4,692 HQ-verified organizations (1,727 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (1 withheld subgroup/service row in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `3723e5be9399ef89c7aa4224`

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (581 of 1,670 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (41.4%, 390 of 941). Webmail does not drag the headline down: *Webmail & Exchange* is at 40.0% with hybrid ML-KEM (13.1% legacy TLS ≤ 1.2), whereas the remaining 551 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 29.9% with hybrid ML-KEM (27.6% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Södra Sverige Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se2-sodra-sverige/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
