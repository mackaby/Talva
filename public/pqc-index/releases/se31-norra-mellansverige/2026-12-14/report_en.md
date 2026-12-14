# Post-Quantum Readiness in Norra Mellansverige (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Norra Mellansverige (`SE31`, `se31-norra-mellansverige`)
- **Release ID:** `se31-norra-mellansverige/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T09:31:25Z`)
- **Methodology:** v3 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se31-norra-mellansverige/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Norra Mellansverige on 14 December 2026. In the sample, 209 of 314 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 66.7%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 149 of 348 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **57.3%** with hybrid ML-KEM / **42.7%** without hybrid ML-KEM. Observed in sample: 199 with hybrid ML-KEM, 128 classical TLS 1.3 (36.7%), 21 legacy TLS ≤ 1.2 (6.0%) out of 348 reachable homepages (351 sampled; 3 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **33.3%** with hybrid ML-KEM / **66.7%** without hybrid ML-KEM. Observed in sample: 105 with hybrid ML-KEM, 142 classical TLS 1.3 (45.4%), 67 legacy TLS ≤ 1.2 (21.3%) across 314 reachable organization-hosted endpoints linked to 149 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +24.0 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 348 | 57.3% (199) | 36.7% (128) | 6.0% (21) | 42.7% (149) |
| Online services (organization-hosted subdomains) | 314 | 33.3% (105) | 45.4% (142) | 21.3% (67) | 66.7% (209) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 42.7% without hybrid ML-KEM (95% CI: 39.9% – 45.5%, ±2.8 pp) / 57.3% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 66.7% without hybrid ML-KEM (95% CI: 63.3% – 70.1%, ±3.4 pp) / 33.3% with hybrid ML-KEM.
- **Organization-level operational exposure:** 50.4% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 26 | 30.8% (8) | 42.3% (11) | 26.9% (7) | 69.2% (18) |
| Portals & E-Services | 90 | 34.4% (31) | 34.4% (31) | 31.1% (28) | 65.6% (59) |
| APIs & Applications | 34 | 41.2% (14) | 47.1% (16) | 11.8% (4) | 58.8% (20) |
| VPN & Remote Access | 64 | 18.8% (12) | 64.1% (41) | 17.2% (11) | 81.3% (52) |
| Webmail & Exchange | 100 | 40.0% (40) | 43.0% (43) | 17.0% (17) | 60.0% (60) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 291 | 55.0% (160) | 38.5% (112) | 6.5% (19) | 45.0% (131) |
| SME & mid-market (Online services) | 200 | 36.5% (73) | 46.0% (92) | 17.5% (35) | 63.5% (127) |
| Public, education & research (Homepages) | 48 | 66.7% (32) | 29.2% (14) | 4.2% (2) | 33.3% (16) |
| Public, education & research (Online services) | 98 | 28.6% (28) | 39.8% (39) | 31.6% (31) | 71.4% (70) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 33 | 66.7% (22) | 30.3% (10) | 3.0% (1) | 33.3% (11) |
| Public & municipal (Online services) | 78 | 17.9% (14) | 46.2% (36) | 35.9% (28) | 82.1% (64) |
| Healthcare & life science (Homepages) | 19 | 63.2% (12) | 31.6% (6) | 5.3% (1) | 36.8% (7) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 273 | 55.7% (152) | 38.8% (106) | 5.5% (15) | 44.3% (121) |
| Tech, industry & other sectors (Online services) | 206 | 33.5% (69) | 49.0% (101) | 17.5% (36) | 66.5% (137) |
| Education & research (Homepages) | 15 | 66.7% (10) | 26.7% (4) | 6.7% (1) | 33.3% (5) |
| Education & research (Online services) | 20 | 70.0% (14) | 15.0% (3) | 15.0% (3) | 30.0% (6) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 351 sampled out of 506 HQ-verified organizations (351 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (3 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `ecb1ce6f3603a8375eecd95a`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (274 reachable endpoints) combined with same-domain links from public homepages (40 reachable endpoints).
- **Email infrastructure (public DNS MX across all sampled orgs, n = 351):** Microsoft 365: 74.1% (260) · Other Third-Party MX: 8.3% (29) · Google Workspace: 6.0% (21) · Nordic/Managed Webhost: 4.8% (17) · Self-Hosted Domain MX: 3.1% (11) · No MX: 2.6% (9) · Cloud Email Security Gateway: 1.1% (4).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (149 of 348 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (31.8%, 100 of 314). Comparison: *Webmail & Exchange* is at 40.0% with hybrid ML-KEM (17.0% legacy TLS ≤ 1.2), whereas the remaining 214 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 30.4% with hybrid ML-KEM (23.4% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Norra Mellansverige Post-Quantum Readiness Index — 2026-12-14.
- https://talva.dev/pqc-index/se31-norra-mellansverige/2026-12-14/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
