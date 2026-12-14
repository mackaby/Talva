# Post-Quantum Readiness in Norra Mellansverige (2026-12-13)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Norra Mellansverige (`SE31`, `se31-norra-mellansverige`)
- **Release ID:** `se31-norra-mellansverige/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:15:55Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se31-norra-mellansverige/2026-12-13/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Norra Mellansverige on 13 December 2026. In the sample, 149 of 221 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 67.5%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 129 of 348 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **56.1%** with hybrid ML-KEM / **43.9%** without hybrid ML-KEM. Observed in sample: 195 with hybrid ML-KEM, 129 classical TLS 1.3 (37.0%), 24 legacy TLS ≤ 1.2 (6.9%) out of 348 reachable homepages (351 sampled; 3 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **32.5%** with hybrid ML-KEM / **67.5%** without hybrid ML-KEM. Observed in sample: 72 with hybrid ML-KEM, 97 classical TLS 1.3 (44.0%), 52 legacy TLS ≤ 1.2 (23.5%) across 221 reachable organization-hosted endpoints linked to 129 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +23.6 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 348 | 56.1% (195) | 37.0% (129) | 6.9% (24) | 43.9% (153) |
| Online services (organization-hosted subdomains) | 221 | 32.5% (72) | 44.0% (97) | 23.5% (52) | 67.5% (149) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 43.9% without hybrid ML-KEM (95% CI: 41.0% – 46.8%, ±2.9 pp) / 56.1% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 67.5% without hybrid ML-KEM (95% CI: 63.4% – 71.6%, ±4.1 pp) / 32.5% with hybrid ML-KEM.
- **Organization-level operational exposure:** 60.5% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 45 | 26.7% (12) | 37.8% (17) | 35.6% (16) | 73.3% (33) |
| APIs & Applications | 21 | 33.3% (7) | 52.4% (11) | 14.3% (3) | 66.7% (14) |
| VPN & Remote Access | 56 | 17.9% (10) | 57.1% (32) | 25.0% (14) | 82.1% (46) |
| Webmail & Exchange | 90 | 44.4% (40) | 38.9% (35) | 16.7% (15) | 55.6% (50) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 291 | 54.3% (158) | 38.5% (112) | 7.2% (21) | 45.7% (133) |
| SME & mid-market (Online services) | 155 | 36.8% (57) | 45.8% (71) | 17.4% (27) | 63.2% (98) |
| Public, education & research (Homepages) | 47 | 63.8% (30) | 29.8% (14) | 6.4% (3) | 36.2% (17) |
| Public, education & research (Online services) | 53 | 20.8% (11) | 37.7% (20) | 41.5% (22) | 79.2% (42) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 30 | 70.0% (21) | 26.7% (8) | 3.3% (1) | 30.0% (9) |
| Public & municipal (Online services) | 42 | 16.7% (7) | 40.5% (17) | 42.9% (18) | 83.3% (35) |
| Healthcare & life science (Homepages) | 18 | 44.4% (8) | 44.4% (8) | 11.1% (2) | 55.6% (10) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 275 | 55.3% (152) | 38.2% (105) | 6.5% (18) | 44.7% (123) |
| Tech, industry & other sectors (Online services) | 162 | 35.8% (58) | 46.9% (76) | 17.3% (28) | 64.2% (104) |
| Education & research (Homepages) | 17 | 52.9% (9) | 35.3% (6) | 11.8% (2) | 47.1% (8) |
| Education & research (Online services) | < 15 (withheld) | — | — | — | — |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 351 sampled out of 506 HQ-verified organizations (351 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (5 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `51e96316be0b14c4333b0f23`

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (129 of 348 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (40.7%, 90 of 221). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Norra Mellansverige Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se31-norra-mellansverige/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
