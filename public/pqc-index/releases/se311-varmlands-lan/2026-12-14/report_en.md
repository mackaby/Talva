# Post-Quantum Readiness in Värmlands län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Värmlands län (`SE311`, `se311-varmlands-lan`)
- **Release ID:** `se311-varmlands-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T09:31:23Z`)
- **Methodology:** v3 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se311-varmlands-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se311-varmlands-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se311-varmlands-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se311-varmlands-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se311-varmlands-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Värmlands län on 14 December 2026. In the sample, 69 of 87 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 79.4%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 46 of 107 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **45.8%** with hybrid ML-KEM / **54.2%** without hybrid ML-KEM. Observed in sample: 49 with hybrid ML-KEM, 54 classical TLS 1.3 (50.5%), 4 legacy TLS ≤ 1.2 (3.7%) out of 107 reachable homepages (107 sampled; 0 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **20.6%** with hybrid ML-KEM / **79.4%** without hybrid ML-KEM. Observed in sample: 18 with hybrid ML-KEM, 49 classical TLS 1.3 (56.3%), 20 legacy TLS ≤ 1.2 (23.1%) across 87 reachable organization-hosted endpoints linked to 46 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +25.2 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 107 | 45.8% (49) | 50.5% (54) | 3.7% (4) | 54.2% (58) |
| Online services (organization-hosted subdomains) | 87 | 20.6% (18) | 56.3% (49) | 23.1% (20) | 79.4% (69) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 54.2% without hybrid ML-KEM (95% CI: 48.9% – 59.5%, ±5.3 pp) / 45.8% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 79.4% without hybrid ML-KEM (95% CI: 74.6% – 84.2%, ±4.8 pp) / 20.6% with hybrid ML-KEM.
- **Organization-level operational exposure:** 67.4% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 27 | 18.5% (5) | 55.6% (15) | 25.9% (7) | 81.5% (22) |
| VPN & Remote Access | 21 | 23.8% (5) | 57.1% (12) | 19.0% (4) | 76.2% (16) |
| Webmail & Exchange | 20 | 20.0% (4) | 55.0% (11) | 25.0% (5) | 80.0% (16) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 92 | 44.6% (41) | 51.1% (47) | 4.3% (4) | 55.4% (51) |
| SME & mid-market (Online services) | 58 | 27.6% (16) | 55.2% (32) | 17.2% (10) | 72.4% (42) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Tech, industry & other sectors (Homepages) | 88 | 47.7% (42) | 47.7% (42) | 4.5% (4) | 52.3% (46) |
| Tech, industry & other sectors (Online services) | 61 | 26.2% (16) | 57.4% (35) | 16.4% (10) | 73.8% (45) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 107 sampled out of 154 HQ-verified organizations (107 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (8 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `f200e76400b4c94cb73d0bfc`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (76 reachable endpoints) combined with same-domain links from public homepages (11 reachable endpoints).
- **Email infrastructure (public DNS MX across all sampled orgs, n = 107):** Microsoft 365: 72.0% (77) · Other Third-Party MX: 11.2% (12) · Google Workspace: 5.6% (6) · Nordic/Managed Webhost: 5.6% (6) · Self-Hosted Domain MX: 2.8% (3) · No MX: 1.9% (2) · Cloud Email Security Gateway: 0.9% (1).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (46 of 107 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Portals & E-Services* accounts for the largest share (31.0%, 27 of 87). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Värmlands län Post-Quantum Readiness Index — 2026-12-14.
- https://talva.dev/pqc-index/se311-varmlands-lan/2026-12-14/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
