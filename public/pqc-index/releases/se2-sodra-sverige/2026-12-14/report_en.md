# Post-Quantum Readiness in Södra Sverige (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Södra Sverige (`SE2`, `se2-sodra-sverige`)
- **Release ID:** `se2-sodra-sverige/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T09:31:23Z`)
- **Methodology:** v3 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se2-sodra-sverige/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Södra Sverige on 14 December 2026. In the sample, 787 of 1,310 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 59.6%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 694 of 1,688 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **60.5%** with hybrid ML-KEM / **39.5%** without hybrid ML-KEM. Observed in sample: 1,009 with hybrid ML-KEM, 562 classical TLS 1.3 (32.9%), 117 legacy TLS ≤ 1.2 (6.6%) out of 1,688 reachable homepages (1,727 sampled; 39 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **40.4%** with hybrid ML-KEM / **59.6%** without hybrid ML-KEM. Observed in sample: 523 with hybrid ML-KEM, 560 classical TLS 1.3 (43.4%), 227 legacy TLS ≤ 1.2 (16.2%) across 1,310 reachable organization-hosted endpoints linked to 694 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +20.1 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 1,688 | 60.5% (1,009) | 32.9% (562) | 6.6% (117) | 39.5% (679) |
| Online services (organization-hosted subdomains) | 1,310 | 40.4% (523) | 43.4% (560) | 16.2% (227) | 59.6% (787) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 39.5% without hybrid ML-KEM (95% CI: 37.4% – 41.6%, ±2.1 pp) / 60.5% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 59.6% without hybrid ML-KEM (95% CI: 56.5% – 62.7%, ±3.1 pp) / 40.4% with hybrid ML-KEM.
- **Organization-level operational exposure:** 50.3% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 119 | 45.4% (54) | 32.8% (39) | 21.8% (26) | 54.6% (65) |
| Portals & E-Services | 361 | 43.8% (158) | 37.7% (136) | 18.6% (67) | 56.2% (203) |
| APIs & Applications | 196 | 50.0% (98) | 35.7% (70) | 14.3% (28) | 50.0% (98) |
| VPN & Remote Access | 239 | 21.3% (51) | 49.8% (119) | 28.9% (69) | 78.7% (188) |
| Webmail & Exchange | 395 | 41.0% (162) | 49.6% (196) | 9.4% (37) | 59.0% (233) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 70 | 71.4% (50) | 15.7% (11) | 12.9% (9) | 28.6% (20) |
| Large enterprise (Online services) | 89 | 48.3% (43) | 47.2% (42) | 4.5% (4) | 51.7% (46) |
| SME & mid-market (Homepages) | 1,468 | 58.9% (864) | 34.5% (507) | 6.6% (97) | 41.1% (604) |
| SME & mid-market (Online services) | 1,001 | 41.1% (411) | 42.9% (429) | 16.1% (161) | 58.9% (590) |
| Public, education & research (Homepages) | 150 | 63.3% (95) | 29.3% (44) | 7.3% (11) | 36.7% (55) |
| Public, education & research (Online services) | 220 | 31.4% (69) | 40.5% (89) | 28.2% (62) | 68.6% (151) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 88 | 60.2% (53) | 29.5% (26) | 10.2% (9) | 39.8% (35) |
| Public & municipal (Online services) | 175 | 26.9% (47) | 39.4% (69) | 33.7% (59) | 73.1% (128) |
| Healthcare & life science (Homepages) | 110 | 57.3% (63) | 37.3% (41) | 5.5% (6) | 42.7% (47) |
| Healthcare & life science (Online services) | 80 | 46.3% (37) | 47.5% (38) | 6.3% (5) | 53.8% (43) |
| Finance & insurance (Homepages) | 38 | 71.1% (27) | 26.3% (10) | 2.6% (1) | 28.9% (11) |
| Finance & insurance (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 1,390 | 59.3% (824) | 33.6% (467) | 7.1% (99) | 40.7% (566) |
| Tech, industry & other sectors (Online services) | 997 | 41.1% (410) | 43.1% (430) | 15.7% (157) | 58.9% (587) |
| Education & research (Homepages) | 62 | 67.7% (42) | 29.0% (18) | 3.2% (2) | 32.3% (20) |
| Education & research (Online services) | 45 | 48.9% (22) | 44.4% (20) | 6.7% (3) | 51.1% (23) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 1,727 sampled out of 4,692 HQ-verified organizations (1,727 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (1 withheld subgroup/service row in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `968e49bfc04809c7945cad2b`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (1,168 reachable endpoints) combined with same-domain links from public homepages (142 reachable endpoints).
- **Email infrastructure (public DNS MX across all sampled orgs, n = 1,727):** Microsoft 365: 70.8% (1,223) · Other Third-Party MX: 7.9% (136) · Google Workspace: 6.6% (114) · No MX: 5.6% (97) · Nordic/Managed Webhost: 5.1% (88) · Cloud Email Security Gateway: 2.3% (39) · Self-Hosted Domain MX: 1.7% (30).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (694 of 1,688 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (30.2%, 395 of 1,310). Comparison: *Webmail & Exchange* is at 41.0% with hybrid ML-KEM (9.4% legacy TLS ≤ 1.2), whereas the remaining 915 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 39.5% with hybrid ML-KEM (20.8% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Södra Sverige Post-Quantum Readiness Index — 2026-12-14.
- https://talva.dev/pqc-index/se2-sodra-sverige/2026-12-14/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
