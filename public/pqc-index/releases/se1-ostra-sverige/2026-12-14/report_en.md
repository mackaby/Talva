# Post-Quantum Readiness in Östra Sverige (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Östra Sverige (`SE1`, `se1-ostra-sverige`)
- **Release ID:** `se1-ostra-sverige/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T09:31:37Z`)
- **Methodology:** v3 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se1-ostra-sverige/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Östra Sverige on 14 December 2026. In the sample, 649 of 1,131 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 50.8%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 595 of 1,489 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **65.6%** with hybrid ML-KEM / **34.4%** without hybrid ML-KEM. Observed in sample: 899 with hybrid ML-KEM, 503 classical TLS 1.3 (28.4%), 87 legacy TLS ≤ 1.2 (6.1%) out of 1,489 reachable homepages (1,532 sampled; 43 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **49.2%** with hybrid ML-KEM / **50.8%** without hybrid ML-KEM. Observed in sample: 482 with hybrid ML-KEM, 451 classical TLS 1.3 (34.9%), 198 legacy TLS ≤ 1.2 (15.9%) across 1,131 reachable organization-hosted endpoints linked to 595 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +16.4 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 1,489 | 65.6% (899) | 28.4% (503) | 6.1% (87) | 34.4% (590) |
| Online services (organization-hosted subdomains) | 1,131 | 49.2% (482) | 34.9% (451) | 15.9% (198) | 50.8% (649) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 34.4% without hybrid ML-KEM (95% CI: 31.2% – 37.6%, ±3.2 pp) / 65.6% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 50.8% without hybrid ML-KEM (95% CI: 46.1% – 55.5%, ±4.7 pp) / 49.2% with hybrid ML-KEM.
- **Organization-level operational exposure:** 41.4% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 98 | 51.0% (50) | 25.5% (25) | 23.5% (23) | 49.0% (48) |
| Portals & E-Services | 291 | 51.2% (149) | 32.3% (94) | 16.5% (48) | 48.8% (142) |
| APIs & Applications | 224 | 50.9% (114) | 32.1% (72) | 17.0% (38) | 49.1% (110) |
| VPN & Remote Access | 164 | 18.9% (31) | 46.3% (76) | 34.8% (57) | 81.1% (133) |
| Webmail & Exchange | 354 | 39.0% (138) | 52.0% (184) | 9.0% (32) | 61.0% (216) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 54 | 61.1% (33) | 29.6% (16) | 9.3% (5) | 38.9% (21) |
| Large enterprise (Online services) | 81 | 40.7% (33) | 35.8% (29) | 23.5% (19) | 59.3% (48) |
| SME & mid-market (Homepages) | 1,287 | 60.2% (775) | 33.7% (434) | 6.1% (78) | 39.8% (512) |
| SME & mid-market (Online services) | 848 | 45.2% (383) | 39.4% (334) | 15.4% (131) | 54.8% (465) |
| Public, education & research (Homepages) | 148 | 61.5% (91) | 35.8% (53) | 2.7% (4) | 38.5% (57) |
| Public, education & research (Online services) | 202 | 32.7% (66) | 43.6% (88) | 23.8% (48) | 67.3% (136) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 77 | 68.8% (53) | 27.3% (21) | 3.9% (3) | 31.2% (24) |
| Public & municipal (Online services) | 157 | 29.9% (47) | 42.0% (66) | 28.0% (44) | 70.1% (110) |
| Healthcare & life science (Homepages) | 94 | 57.4% (54) | 40.4% (38) | 2.1% (2) | 42.6% (40) |
| Healthcare & life science (Online services) | 56 | 51.8% (29) | 28.6% (16) | 19.6% (11) | 48.2% (27) |
| Finance & insurance (Homepages) | 41 | 80.5% (33) | 14.6% (6) | 4.9% (2) | 19.5% (8) |
| Finance & insurance (Online services) | 48 | 39.6% (19) | 31.3% (15) | 29.2% (14) | 60.4% (29) |
| Tech, industry & other sectors (Homepages) | 1,206 | 59.8% (721) | 33.7% (406) | 6.6% (79) | 40.2% (485) |
| Tech, industry & other sectors (Online services) | 825 | 44.6% (368) | 40.2% (332) | 15.2% (125) | 55.4% (457) |
| Education & research (Homepages) | 71 | 53.5% (38) | 45.1% (32) | 1.4% (1) | 46.5% (33) |
| Education & research (Online services) | 45 | 42.2% (19) | 48.9% (22) | 8.9% (4) | 57.8% (26) |

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 1,532 sampled out of 7,722 HQ-verified organizations (1,532 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (0 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `a4f599ededbdc22ccbef3e11`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (1,030 reachable endpoints) combined with same-domain links from public homepages (101 reachable endpoints).
- **Email infrastructure (public DNS MX across all sampled orgs, n = 1,532):** Microsoft 365: 67.6% (1,035) · Google Workspace: 12.1% (186) · Other Third-Party MX: 7.0% (107) · Nordic/Managed Webhost: 5.5% (85) · No MX: 4.3% (66) · Self-Hosted Domain MX: 2.0% (31) · Cloud Email Security Gateway: 1.4% (22).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (595 of 1,489 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (31.3%, 354 of 1,131). Comparison: *Webmail & Exchange* is at 39.0% with hybrid ML-KEM (9.0% legacy TLS ≤ 1.2), whereas the remaining 777 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 44.3% with hybrid ML-KEM (21.4% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Östra Sverige Post-Quantum Readiness Index — 2026-12-14.
- https://talva.dev/pqc-index/se1-ostra-sverige/2026-12-14/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
