# Post-Quantum Readiness in Norra Sverige (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Norra Sverige (`SE3`, `se3-norra-sverige`)
- **Release ID:** `se3-norra-sverige/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T09:31:31Z`)
- **Methodology:** v3 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se3-norra-sverige/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Norra Sverige on 14 December 2026. In the sample, 441 of 668 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 66.1%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 329 of 793 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **58.9%** with hybrid ML-KEM / **41.1%** without hybrid ML-KEM. Observed in sample: 467 with hybrid ML-KEM, 284 classical TLS 1.3 (35.8%), 42 legacy TLS ≤ 1.2 (5.3%) out of 793 reachable homepages (809 sampled; 16 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **33.9%** with hybrid ML-KEM / **66.1%** without hybrid ML-KEM. Observed in sample: 227 with hybrid ML-KEM, 303 classical TLS 1.3 (45.4%), 138 legacy TLS ≤ 1.2 (20.7%) across 668 reachable organization-hosted endpoints linked to 329 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +25.0 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 793 | 58.9% (467) | 35.8% (284) | 5.3% (42) | 41.1% (326) |
| Online services (organization-hosted subdomains) | 668 | 33.9% (227) | 45.4% (303) | 20.7% (138) | 66.1% (441) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 41.1% without hybrid ML-KEM (95% CI: 39.2% – 43.0%, ±1.9 pp) / 58.9% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 66.1% without hybrid ML-KEM (95% CI: 63.6% – 68.6%, ±2.5 pp) / 33.9% with hybrid ML-KEM.
- **Organization-level operational exposure:** 53.1% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 62 | 29.0% (18) | 46.8% (29) | 24.2% (15) | 71.0% (44) |
| Portals & E-Services | 191 | 36.6% (70) | 37.7% (72) | 25.7% (49) | 63.4% (121) |
| APIs & Applications | 80 | 40.0% (32) | 45.0% (36) | 15.0% (12) | 60.0% (48) |
| VPN & Remote Access | 139 | 22.3% (31) | 56.1% (78) | 21.6% (30) | 77.7% (108) |
| Webmail & Exchange | 196 | 38.8% (76) | 44.9% (88) | 16.3% (32) | 61.2% (120) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 19 | 57.9% (11) | 36.8% (7) | 5.3% (1) | 42.1% (8) |
| Large enterprise (Online services) | 26 | 26.9% (7) | 61.5% (16) | 11.5% (3) | 73.1% (19) |
| SME & mid-market (Homepages) | 670 | 58.8% (394) | 35.8% (240) | 5.4% (36) | 41.2% (276) |
| SME & mid-market (Online services) | 449 | 39.4% (177) | 43.2% (194) | 17.4% (78) | 60.6% (272) |
| Public, education & research (Homepages) | 104 | 59.6% (62) | 35.6% (37) | 4.8% (5) | 40.4% (42) |
| Public, education & research (Online services) | 193 | 22.3% (43) | 48.2% (93) | 29.5% (57) | 77.7% (150) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 63 | 55.6% (35) | 39.7% (25) | 4.8% (3) | 44.4% (28) |
| Public & municipal (Online services) | 151 | 15.9% (24) | 51.0% (77) | 33.1% (50) | 84.1% (127) |
| Healthcare & life science (Homepages) | 47 | 59.6% (28) | 31.9% (15) | 8.5% (4) | 40.4% (19) |
| Healthcare & life science (Online services) | 24 | 66.7% (16) | 16.7% (4) | 16.7% (4) | 33.3% (8) |
| Finance & insurance (Homepages) | 18 | 66.7% (12) | 16.7% (3) | 16.7% (3) | 33.3% (6) |
| Finance & insurance (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 624 | 58.5% (365) | 36.7% (229) | 4.8% (30) | 41.5% (259) |
| Tech, industry & other sectors (Online services) | 439 | 37.4% (164) | 46.2% (203) | 16.4% (72) | 62.6% (275) |
| Education & research (Homepages) | 41 | 65.9% (27) | 29.3% (12) | 4.9% (2) | 34.1% (14) |
| Education & research (Online services) | 42 | 45.2% (19) | 38.1% (16) | 16.7% (7) | 54.8% (23) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 809 sampled out of 1,167 HQ-verified organizations (809 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (1 withheld subgroup/service row in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `163b65f66ade2c1d19f581bf`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (590 reachable endpoints) combined with same-domain links from public homepages (78 reachable endpoints).
- **Email infrastructure (public DNS MX across all sampled orgs, n = 809):** Microsoft 365: 71.4% (578) · Other Third-Party MX: 8.8% (71) · Google Workspace: 7.8% (63) · Nordic/Managed Webhost: 5.1% (41) · No MX: 3.7% (30) · Self-Hosted Domain MX: 2.5% (20) · Cloud Email Security Gateway: 0.7% (6).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (329 of 793 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (29.3%, 196 of 668). Comparison: *Webmail & Exchange* is at 38.8% with hybrid ML-KEM (16.3% legacy TLS ≤ 1.2), whereas the remaining 472 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 32.0% with hybrid ML-KEM (22.5% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Norra Sverige Post-Quantum Readiness Index — 2026-12-14.
- https://talva.dev/pqc-index/se3-norra-sverige/2026-12-14/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
