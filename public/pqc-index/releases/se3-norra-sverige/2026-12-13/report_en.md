# Post-Quantum Readiness in Norra Sverige (2026-12-13)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Norra Sverige (`SE3`, `se3-norra-sverige`)
- **Release ID:** `se3-norra-sverige/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:40:22Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se3-norra-sverige/2026-12-13/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Norra Sverige on 13 December 2026. In the sample, 344 of 507 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 67.9%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 292 of 789 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **58.5%** with hybrid ML-KEM / **41.5%** without hybrid ML-KEM. Observed in sample: 462 with hybrid ML-KEM, 281 classical TLS 1.3 (35.6%), 46 legacy TLS ≤ 1.2 (5.8%) out of 789 reachable homepages (809 sampled; 20 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **32.1%** with hybrid ML-KEM / **67.9%** without hybrid ML-KEM. Observed in sample: 163 with hybrid ML-KEM, 233 classical TLS 1.3 (46.0%), 111 legacy TLS ≤ 1.2 (21.9%) across 507 reachable organization-hosted endpoints linked to 292 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +26.4 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 789 | 58.5% (462) | 35.6% (281) | 5.8% (46) | 41.5% (327) |
| Online services (organization-hosted subdomains) | 507 | 32.1% (163) | 46.0% (233) | 21.9% (111) | 67.9% (344) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 41.5% without hybrid ML-KEM (95% CI: 39.6% – 43.4%, ±1.9 pp) / 58.5% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 67.9% without hybrid ML-KEM (95% CI: 65.1% – 70.7%, ±2.8 pp) / 32.1% with hybrid ML-KEM.
- **Organization-level operational exposure:** 61.4% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 41 | 36.6% (15) | 41.5% (17) | 22.0% (9) | 63.4% (26) |
| Portals & E-Services | 107 | 23.4% (25) | 46.7% (50) | 29.9% (32) | 76.6% (82) |
| APIs & Applications | 51 | 39.2% (20) | 45.1% (23) | 15.7% (8) | 60.8% (31) |
| VPN & Remote Access | 110 | 20.9% (23) | 52.7% (58) | 26.4% (29) | 79.1% (87) |
| Webmail & Exchange | 198 | 40.4% (80) | 42.9% (85) | 16.7% (33) | 59.6% (118) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 19 | 57.9% (11) | 36.8% (7) | 5.3% (1) | 42.1% (8) |
| Large enterprise (Online services) | 23 | 34.8% (8) | 39.1% (9) | 26.1% (6) | 65.2% (15) |
| SME & mid-market (Homepages) | 667 | 58.8% (392) | 35.5% (237) | 5.7% (38) | 41.2% (275) |
| SME & mid-market (Online services) | 355 | 37.2% (132) | 45.4% (161) | 17.5% (62) | 62.8% (223) |
| Public, education & research (Homepages) | 103 | 57.3% (59) | 35.9% (37) | 6.8% (7) | 42.7% (44) |
| Public, education & research (Online services) | 129 | 17.8% (23) | 48.8% (63) | 33.3% (43) | 82.2% (106) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 64 | 56.3% (36) | 37.5% (24) | 6.3% (4) | 43.8% (28) |
| Public & municipal (Online services) | 101 | 10.9% (11) | 52.5% (53) | 36.6% (37) | 89.1% (90) |
| Healthcare & life science (Homepages) | 41 | 51.2% (21) | 41.5% (17) | 7.3% (3) | 48.8% (20) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Finance & insurance (Homepages) | 22 | 77.3% (17) | 18.2% (4) | 4.5% (1) | 22.7% (5) |
| Finance & insurance (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 623 | 58.6% (365) | 35.8% (223) | 5.6% (35) | 41.4% (258) |
| Tech, industry & other sectors (Online services) | 353 | 37.4% (132) | 46.5% (164) | 16.1% (57) | 62.6% (221) |
| Education & research (Homepages) | 39 | 59.0% (23) | 33.3% (13) | 7.7% (3) | 41.0% (16) |
| Education & research (Online services) | 28 | 42.9% (12) | 35.7% (10) | 21.4% (6) | 57.1% (16) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 809 sampled out of 1,167 HQ-verified organizations (809 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (2 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `710b47a9c3b23198a3221145`

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (292 of 789 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (39.1%, 198 of 507). Webmail does not drag the headline down: *Webmail & Exchange* is at 40.4% with hybrid ML-KEM (16.7% legacy TLS ≤ 1.2), whereas the remaining 309 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 26.9% with hybrid ML-KEM (25.2% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Norra Sverige Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se3-norra-sverige/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
