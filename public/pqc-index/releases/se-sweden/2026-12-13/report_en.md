# Post-Quantum Readiness in Sweden (2026-12-13)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Sweden (`SE`, `se-sweden`)
- **Release ID:** `se-sweden/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:45:17Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se-sweden/2026-12-13/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se-sweden/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se-sweden/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se-sweden/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se-sweden/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Sweden on 13 December 2026. In the sample, 1,442 of 2,233 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 58.8%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 1,351 of 3,952 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **62.5%** with hybrid ML-KEM / **37.5%** without hybrid ML-KEM. Observed in sample: 2,338 with hybrid ML-KEM, 1,391 classical TLS 1.3 (32.0%), 223 legacy TLS ≤ 1.2 (5.5%) out of 3,952 reachable homepages (4,068 sampled; 116 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **41.2%** with hybrid ML-KEM / **58.8%** without hybrid ML-KEM. Observed in sample: 791 with hybrid ML-KEM, 996 classical TLS 1.3 (40.5%), 446 legacy TLS ≤ 1.2 (18.4%) across 2,233 reachable organization-hosted endpoints linked to 1,351 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +21.3 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 3,952 | 62.5% (2,338) | 32.0% (1,391) | 5.5% (223) | 37.5% (1,614) |
| Online services (organization-hosted subdomains) | 2,233 | 41.2% (791) | 40.5% (996) | 18.4% (446) | 58.8% (1,442) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 37.5% without hybrid ML-KEM (95% CI: 35.5% – 39.5%, ±2.0 pp) / 62.5% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 58.8% without hybrid ML-KEM (95% CI: 55.4% – 62.2%, ±3.4 pp) / 41.2% with hybrid ML-KEM.
- **Organization-level operational exposure:** 55.5% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points).*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 182 | 42.3% (77) | 34.1% (62) | 23.6% (43) | 57.7% (105) |
| Portals & E-Services | 375 | 26.9% (101) | 43.2% (162) | 29.9% (112) | 73.1% (274) |
| APIs & Applications | 334 | 44.3% (148) | 38.3% (128) | 17.4% (58) | 55.7% (186) |
| VPN & Remote Access | 407 | 20.1% (82) | 49.6% (202) | 30.2% (123) | 79.9% (325) |
| Webmail & Exchange | 935 | 41.0% (383) | 47.3% (442) | 11.8% (110) | 59.0% (552) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points).*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 140 | 58.6% (82) | 31.4% (44) | 10.0% (14) | 41.4% (58) |
| Large enterprise (Online services) | 121 | 31.4% (38) | 49.6% (60) | 19.0% (23) | 68.6% (83) |
| SME & mid-market (Homepages) | 3,411 | 59.3% (2,024) | 35.3% (1,204) | 5.4% (183) | 40.7% (1,387) |
| SME & mid-market (Online services) | 1,735 | 38.3% (665) | 44.4% (771) | 17.2% (299) | 61.7% (1,070) |
| Public, education & research (Homepages) | 401 | 57.9% (232) | 35.7% (143) | 6.5% (26) | 42.1% (169) |
| Public, education & research (Online services) | 377 | 23.3% (88) | 43.8% (165) | 32.9% (124) | 76.7% (289) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points).*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 224 | 57.6% (129) | 34.8% (78) | 7.6% (17) | 42.4% (95) |
| Public & municipal (Online services) | 283 | 17.3% (49) | 43.5% (123) | 39.2% (111) | 82.7% (234) |
| Healthcare & life science (Homepages) | 235 | 51.5% (121) | 43.8% (103) | 4.7% (11) | 48.5% (114) |
| Healthcare & life science (Online services) | 98 | 34.7% (34) | 49.0% (48) | 16.3% (16) | 65.3% (64) |
| Finance & insurance (Homepages) | 107 | 63.6% (68) | 29.0% (31) | 7.5% (8) | 36.4% (39) |
| Finance & insurance (Online services) | 51 | 41.2% (21) | 27.5% (14) | 31.4% (16) | 58.8% (30) |
| Tech, industry & other sectors (Homepages) | 3,209 | 59.7% (1,917) | 34.7% (1,114) | 5.5% (178) | 40.3% (1,292) |
| Tech, industry & other sectors (Online services) | 1,707 | 38.0% (648) | 45.0% (769) | 17.0% (290) | 62.0% (1,059) |
| Education & research (Homepages) | 177 | 58.2% (103) | 36.7% (65) | 5.1% (9) | 41.8% (74) |
| Education & research (Online services) | 94 | 41.5% (39) | 44.7% (42) | 13.8% (13) | 58.5% (55) |

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 4,068 sampled out of 13,581 HQ-verified organizations (4,068 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (0 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `9fa29b78613f9aa6449254c8`

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (1,351 of 3,952 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (41.9%, 935 of 2,233). Webmail does not drag the headline down: *Webmail & Exchange* is at 41.0% with hybrid ML-KEM (11.8% legacy TLS ≤ 1.2), whereas the remaining 1,298 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 31.4% with hybrid ML-KEM (25.9% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Sweden Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se-sweden/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
