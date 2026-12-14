# Post-Quantum Readiness in Östra Sverige (2026-12-13)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Östra Sverige (`SE1`, `se1-ostra-sverige`)
- **Release ID:** `se1-ostra-sverige/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:40:34Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se1-ostra-sverige/2026-12-13/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Östra Sverige on 13 December 2026. In the sample, 478 of 785 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 53.7%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 478 of 1,493 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **65.1%** with hybrid ML-KEM / **34.9%** without hybrid ML-KEM. Observed in sample: 899 with hybrid ML-KEM, 504 classical TLS 1.3 (29.2%), 90 legacy TLS ≤ 1.2 (5.7%) out of 1,493 reachable homepages (1,532 sampled; 39 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **46.3%** with hybrid ML-KEM / **53.7%** without hybrid ML-KEM. Observed in sample: 307 with hybrid ML-KEM, 346 classical TLS 1.3 (37.5%), 132 legacy TLS ≤ 1.2 (16.2%) across 785 reachable organization-hosted endpoints linked to 478 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +18.8 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 1,493 | 65.1% (899) | 29.2% (504) | 5.7% (90) | 34.9% (594) |
| Online services (organization-hosted subdomains) | 785 | 46.3% (307) | 37.5% (346) | 16.2% (132) | 53.7% (478) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 34.9% without hybrid ML-KEM (95% CI: 31.6% – 38.2%, ±3.3 pp) / 65.1% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 53.7% without hybrid ML-KEM (95% CI: 48.0% – 59.4%, ±5.7 pp) / 46.3% with hybrid ML-KEM.
- **Organization-level operational exposure:** 50.0% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 72 | 54.2% (39) | 25.0% (18) | 20.8% (15) | 45.8% (33) |
| Portals & E-Services | 111 | 30.6% (34) | 44.1% (49) | 25.2% (28) | 69.4% (77) |
| APIs & Applications | 146 | 44.5% (65) | 36.3% (53) | 19.2% (28) | 55.5% (81) |
| VPN & Remote Access | 109 | 20.2% (22) | 47.7% (52) | 32.1% (35) | 79.8% (87) |
| Webmail & Exchange | 347 | 42.4% (147) | 50.1% (174) | 7.5% (26) | 57.6% (200) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 52 | 53.8% (28) | 32.7% (17) | 13.5% (7) | 46.2% (24) |
| Large enterprise (Online services) | 48 | 16.7% (8) | 60.4% (29) | 22.9% (11) | 83.3% (40) |
| SME & mid-market (Homepages) | 1,293 | 60.2% (779) | 33.9% (438) | 5.9% (76) | 39.8% (514) |
| SME & mid-market (Online services) | 612 | 42.8% (262) | 42.8% (262) | 14.4% (88) | 57.2% (350) |
| Public, education & research (Homepages) | 148 | 62.2% (92) | 33.1% (49) | 4.7% (7) | 37.8% (56) |
| Public, education & research (Online services) | 125 | 29.6% (37) | 44.0% (55) | 26.4% (33) | 70.4% (88) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 71 | 64.8% (46) | 31.0% (22) | 4.2% (3) | 35.2% (25) |
| Public & municipal (Online services) | 83 | 22.9% (19) | 42.2% (35) | 34.9% (29) | 77.1% (64) |
| Healthcare & life science (Homepages) | 99 | 48.5% (48) | 45.5% (45) | 6.1% (6) | 51.5% (51) |
| Healthcare & life science (Online services) | 40 | 35.0% (14) | 47.5% (19) | 17.5% (7) | 65.0% (26) |
| Finance & insurance (Homepages) | 42 | 69.0% (29) | 21.4% (9) | 9.5% (4) | 31.0% (13) |
| Finance & insurance (Online services) | 29 | 37.9% (11) | 31.0% (9) | 31.0% (9) | 62.1% (18) |
| Tech, industry & other sectors (Homepages) | 1,204 | 60.6% (730) | 33.3% (401) | 6.1% (73) | 39.4% (474) |
| Tech, industry & other sectors (Online services) | 591 | 41.5% (245) | 44.5% (263) | 14.0% (83) | 58.5% (346) |
| Education & research (Homepages) | 77 | 59.7% (46) | 35.1% (27) | 5.2% (4) | 40.3% (31) |
| Education & research (Online services) | 42 | 42.9% (18) | 47.6% (20) | 9.5% (4) | 57.1% (24) |

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 1,532 sampled out of 7,722 HQ-verified organizations (1,532 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (0 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `121749a024108c2ca89c6ddd`

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (478 of 1,493 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (44.2%, 347 of 785). Webmail does not drag the headline down: *Webmail & Exchange* is at 42.4% with hybrid ML-KEM (7.5% legacy TLS ≤ 1.2), whereas the remaining 438 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 36.5% with hybrid ML-KEM (24.2% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Östra Sverige Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se1-ostra-sverige/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
