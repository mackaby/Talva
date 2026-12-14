# Post-Quantum Readiness in Småland med öarna (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Småland med öarna (`SE21`, `se21-smaland-med-oarna`)
- **Release ID:** `se21-smaland-med-oarna/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T09:31:23Z`)
- **Methodology:** v3 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se21-smaland-med-oarna/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Småland med öarna on 14 December 2026. In the sample, 224 of 368 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 60.7%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 196 of 493 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **58.5%** with hybrid ML-KEM / **41.5%** without hybrid ML-KEM. Observed in sample: 288 with hybrid ML-KEM, 171 classical TLS 1.3 (34.6%), 34 legacy TLS ≤ 1.2 (6.9%) out of 493 reachable homepages (507 sampled; 14 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **39.3%** with hybrid ML-KEM / **60.7%** without hybrid ML-KEM. Observed in sample: 144 with hybrid ML-KEM, 139 classical TLS 1.3 (37.7%), 85 legacy TLS ≤ 1.2 (23.0%) across 368 reachable organization-hosted endpoints linked to 196 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +19.2 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 493 | 58.5% (288) | 34.6% (171) | 6.9% (34) | 41.5% (205) |
| Online services (organization-hosted subdomains) | 368 | 39.3% (144) | 37.7% (139) | 23.0% (85) | 60.7% (224) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 41.5% without hybrid ML-KEM (95% CI: 39.1% – 43.9%, ±2.4 pp) / 58.5% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 60.7% without hybrid ML-KEM (95% CI: 57.4% – 64.0%, ±3.3 pp) / 39.3% with hybrid ML-KEM.
- **Organization-level operational exposure:** 49.4% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 30 | 36.7% (11) | 33.3% (10) | 30.0% (9) | 63.3% (19) |
| Portals & E-Services | 100 | 33.0% (33) | 36.0% (36) | 31.0% (31) | 67.0% (67) |
| APIs & Applications | 50 | 46.0% (23) | 44.0% (22) | 10.0% (5) | 54.0% (27) |
| VPN & Remote Access | 81 | 34.6% (28) | 35.8% (29) | 29.6% (24) | 65.4% (53) |
| Webmail & Exchange | 107 | 45.8% (49) | 39.3% (42) | 15.0% (16) | 54.2% (58) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 15 | 73.3% (11) | 13.3% (2) | 13.3% (2) | 26.7% (4) |
| Large enterprise (Online services) | 20 | 65.0% (13) | 35.0% (7) | 0.0% (0) | 35.0% (7) |
| SME & mid-market (Homepages) | 431 | 58.0% (250) | 36.0% (155) | 6.0% (26) | 42.0% (181) |
| SME & mid-market (Online services) | 270 | 43.7% (118) | 38.1% (103) | 18.1% (49) | 56.3% (152) |
| Public, education & research (Homepages) | 47 | 57.4% (27) | 29.8% (14) | 12.8% (6) | 42.6% (20) |
| Public, education & research (Online services) | 78 | 16.7% (13) | 37.2% (29) | 46.2% (36) | 83.3% (65) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 31 | 51.6% (16) | 29.0% (9) | 19.4% (6) | 48.4% (15) |
| Public & municipal (Online services) | 70 | 15.7% (11) | 32.9% (23) | 51.4% (36) | 84.3% (59) |
| Healthcare & life science (Homepages) | 24 | 54.2% (13) | 41.7% (10) | 4.2% (1) | 45.8% (11) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 415 | 58.3% (242) | 35.2% (146) | 6.5% (27) | 41.7% (173) |
| Tech, industry & other sectors (Online services) | 281 | 45.2% (127) | 38.1% (107) | 16.7% (47) | 54.8% (154) |
| Education & research (Homepages) | 16 | 68.8% (11) | 31.3% (5) | 0.0% (0) | 31.3% (5) |
| Education & research (Online services) | < 15 (withheld) | — | — | — | — |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 507 sampled out of 733 HQ-verified organizations (507 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (3 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `e1faa6b43af040de3f840561`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (330 reachable endpoints) combined with same-domain links from public homepages (38 reachable endpoints).
- **Email infrastructure (public DNS MX across all sampled orgs, n = 507):** Microsoft 365: 74.6% (378) · Other Third-Party MX: 8.3% (42) · No MX: 4.9% (25) · Nordic/Managed Webhost: 4.5% (23) · Google Workspace: 4.1% (21) · Cloud Email Security Gateway: 2.0% (10) · Self-Hosted Domain MX: 1.6% (8).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (196 of 493 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (29.1%, 107 of 368). Comparison: *Webmail & Exchange* is at 45.8% with hybrid ML-KEM (15.0% legacy TLS ≤ 1.2), whereas the remaining 261 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 36.4% with hybrid ML-KEM (26.4% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Småland med öarna Post-Quantum Readiness Index — 2026-12-14.
- https://talva.dev/pqc-index/se21-smaland-med-oarna/2026-12-14/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
