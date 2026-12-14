# Post-Quantum Readiness in Dalarnas län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Dalarnas län (`SE312`, `se312-dalarnas-lan`)
- **Release ID:** `se312-dalarnas-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T09:31:25Z`)
- **Methodology:** v3 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se312-dalarnas-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Dalarnas län on 14 December 2026. In the sample, 82 of 143 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 57.4%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 65 of 144 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **63.9%** with hybrid ML-KEM / **36.1%** without hybrid ML-KEM. Observed in sample: 92 with hybrid ML-KEM, 45 classical TLS 1.3 (31.3%), 7 legacy TLS ≤ 1.2 (4.9%) out of 144 reachable homepages (145 sampled; 1 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **42.6%** with hybrid ML-KEM / **57.4%** without hybrid ML-KEM. Observed in sample: 61 with hybrid ML-KEM, 54 classical TLS 1.3 (37.8%), 28 legacy TLS ≤ 1.2 (19.6%) across 143 reachable organization-hosted endpoints linked to 65 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +21.3 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 144 | 63.9% (92) | 31.3% (45) | 4.9% (7) | 36.1% (52) |
| Online services (organization-hosted subdomains) | 143 | 42.6% (61) | 37.8% (54) | 19.6% (28) | 57.4% (82) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 36.1% without hybrid ML-KEM (95% CI: 31.8% – 40.4%, ±4.3 pp) / 63.9% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 57.4% without hybrid ML-KEM (95% CI: 51.4% – 63.4%, ±6.0 pp) / 42.6% with hybrid ML-KEM.
- **Organization-level operational exposure:** 41.5% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 41 | 48.8% (20) | 22.0% (9) | 29.3% (12) | 51.2% (21) |
| APIs & Applications | 18 | 55.6% (10) | 33.3% (6) | 11.1% (2) | 44.4% (8) |
| VPN & Remote Access | 26 | 7.7% (2) | 76.9% (20) | 15.4% (4) | 92.3% (24) |
| Webmail & Exchange | 48 | 52.1% (25) | 33.3% (16) | 14.6% (7) | 47.9% (23) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 120 | 62.5% (75) | 31.7% (38) | 5.8% (7) | 37.5% (45) |
| SME & mid-market (Online services) | 92 | 40.2% (37) | 42.4% (39) | 17.4% (16) | 59.8% (55) |
| Public, education & research (Homepages) | 21 | 71.4% (15) | 28.6% (6) | 0.0% (0) | 28.6% (6) |
| Public, education & research (Online services) | 46 | 47.8% (22) | 28.3% (13) | 23.9% (11) | 52.2% (24) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Tech, industry & other sectors (Homepages) | 111 | 61.3% (68) | 34.2% (38) | 4.5% (5) | 38.7% (43) |
| Tech, industry & other sectors (Online services) | 93 | 37.6% (35) | 44.1% (41) | 18.3% (17) | 62.4% (58) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 145 sampled out of 208 HQ-verified organizations (145 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (6 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `1f90c5e5ffc7354256d5d937`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (125 reachable endpoints) combined with same-domain links from public homepages (18 reachable endpoints).
- **Email infrastructure (public DNS MX across all sampled orgs, n = 145):** Microsoft 365: 77.2% (112) · Other Third-Party MX: 9.7% (14) · Google Workspace: 4.1% (6) · Nordic/Managed Webhost: 4.1% (6) · No MX: 2.1% (3) · Self-Hosted Domain MX: 2.1% (3) · Cloud Email Security Gateway: 0.7% (1).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (65 of 144 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (33.6%, 48 of 143). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Dalarnas län Post-Quantum Readiness Index — 2026-12-14.
- https://talva.dev/pqc-index/se312-dalarnas-lan/2026-12-14/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
