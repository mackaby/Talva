# Post-Quantum Readiness in Örebro län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Örebro län (`SE124`, `se124-orebro-lan`)
- **Release ID:** `se124-orebro-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T09:31:17Z`)
- **Methodology:** v3 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se124-orebro-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se124-orebro-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se124-orebro-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se124-orebro-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se124-orebro-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Örebro län on 14 December 2026. In the sample, 99 of 146 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 67.9%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 82 of 187 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **56.7%** with hybrid ML-KEM / **43.3%** without hybrid ML-KEM. Observed in sample: 106 with hybrid ML-KEM, 73 classical TLS 1.3 (39.1%), 8 legacy TLS ≤ 1.2 (4.3%) out of 187 reachable homepages (194 sampled; 7 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **32.1%** with hybrid ML-KEM / **67.9%** without hybrid ML-KEM. Observed in sample: 47 with hybrid ML-KEM, 80 classical TLS 1.3 (54.8%), 19 legacy TLS ≤ 1.2 (13.1%) across 146 reachable organization-hosted endpoints linked to 82 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +24.6 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 187 | 56.7% (106) | 39.1% (73) | 4.3% (8) | 43.3% (81) |
| Online services (organization-hosted subdomains) | 146 | 32.1% (47) | 54.8% (80) | 13.1% (19) | 67.9% (99) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 43.3% without hybrid ML-KEM (95% CI: 39.3% – 47.3%, ±4.0 pp) / 56.7% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 67.9% without hybrid ML-KEM (95% CI: 62.7% – 73.1%, ±5.2 pp) / 32.1% with hybrid ML-KEM.
- **Organization-level operational exposure:** 64.7% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 34 | 38.2% (13) | 50.0% (17) | 11.8% (4) | 61.8% (21) |
| APIs & Applications | 15 | 26.7% (4) | 60.0% (9) | 13.3% (2) | 73.3% (11) |
| VPN & Remote Access | 26 | 15.4% (4) | 61.5% (16) | 23.1% (6) | 84.6% (22) |
| Webmail & Exchange | 66 | 39.4% (26) | 51.5% (34) | 9.1% (6) | 60.6% (40) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 166 | 57.2% (95) | 38.0% (63) | 4.8% (8) | 42.8% (71) |
| SME & mid-market (Online services) | 119 | 35.3% (42) | 53.8% (64) | 10.9% (13) | 64.7% (77) |
| Public, education & research (Homepages) | 17 | 52.9% (9) | 47.1% (8) | 0.0% (0) | 47.1% (8) |
| Public, education & research (Online services) | 25 | 20.0% (5) | 56.0% (14) | 24.0% (6) | 80.0% (20) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Tech, industry & other sectors (Homepages) | 157 | 58.0% (91) | 37.6% (59) | 4.5% (7) | 42.0% (66) |
| Tech, industry & other sectors (Online services) | 114 | 35.1% (40) | 54.4% (62) | 10.5% (12) | 64.9% (74) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 194 sampled out of 279 HQ-verified organizations (194 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (6 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `6cadc2cefe24c97117b6b42a`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (136 reachable endpoints) combined with same-domain links from public homepages (10 reachable endpoints).
- **Email infrastructure (public DNS MX across all sampled orgs, n = 194):** Microsoft 365: 77.3% (150) · Nordic/Managed Webhost: 6.7% (13) · Other Third-Party MX: 6.7% (13) · Google Workspace: 4.6% (9) · No MX: 2.6% (5) · Cloud Email Security Gateway: 1.0% (2) · Self-Hosted Domain MX: 1.0% (2).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (82 of 187 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (45.2%, 66 of 146). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Örebro län Post-Quantum Readiness Index — 2026-12-14.
- https://talva.dev/pqc-index/se124-orebro-lan/2026-12-14/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
