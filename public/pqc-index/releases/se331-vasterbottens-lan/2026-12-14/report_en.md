# Post-Quantum Readiness in Västerbottens län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Västerbottens län (`SE331`, `se331-vasterbottens-lan`)
- **Release ID:** `se331-vasterbottens-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T09:31:23Z`)
- **Methodology:** v3 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se331-vasterbottens-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se331-vasterbottens-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se331-vasterbottens-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se331-vasterbottens-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se331-vasterbottens-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Västerbottens län on 14 December 2026. In the sample, 66 of 103 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 64.2%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 55 of 144 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **63.7%** with hybrid ML-KEM / **36.3%** without hybrid ML-KEM. Observed in sample: 92 with hybrid ML-KEM, 42 classical TLS 1.3 (29.3%), 10 legacy TLS ≤ 1.2 (7.0%) out of 144 reachable homepages (147 sampled; 3 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **35.8%** with hybrid ML-KEM / **64.2%** without hybrid ML-KEM. Observed in sample: 37 with hybrid ML-KEM, 51 classical TLS 1.3 (49.7%), 15 legacy TLS ≤ 1.2 (14.5%) across 103 reachable organization-hosted endpoints linked to 55 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +27.9 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 144 | 63.7% (92) | 29.3% (42) | 7.0% (10) | 36.3% (52) |
| Online services (organization-hosted subdomains) | 103 | 35.8% (37) | 49.7% (51) | 14.5% (15) | 64.2% (66) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 36.3% without hybrid ML-KEM (95% CI: 32.0% – 40.6%, ±4.3 pp) / 63.7% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 64.2% without hybrid ML-KEM (95% CI: 57.7% – 70.7%, ±6.5 pp) / 35.8% with hybrid ML-KEM.
- **Organization-level operational exposure:** 54.2% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 30 | 36.7% (11) | 53.3% (16) | 10.0% (3) | 63.3% (19) |
| VPN & Remote Access | 25 | 28.0% (7) | 48.0% (12) | 24.0% (6) | 72.0% (18) |
| Webmail & Exchange | 28 | 39.3% (11) | 46.4% (13) | 14.3% (4) | 60.7% (17) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 124 | 65.3% (81) | 27.4% (34) | 7.3% (9) | 34.7% (43) |
| SME & mid-market (Online services) | 69 | 49.3% (34) | 34.8% (24) | 15.9% (11) | 50.7% (35) |
| Public, education & research (Homepages) | 15 | 66.7% (10) | 33.3% (5) | 0.0% (0) | 33.3% (5) |
| Public, education & research (Online services) | 33 | 6.1% (2) | 81.8% (27) | 12.1% (4) | 93.9% (31) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Tech, industry & other sectors (Homepages) | 116 | 64.7% (75) | 28.4% (33) | 6.9% (8) | 35.3% (41) |
| Tech, industry & other sectors (Online services) | 62 | 51.6% (32) | 33.9% (21) | 14.5% (9) | 48.4% (30) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 147 sampled out of 212 HQ-verified organizations (147 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (7 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `29463969aeb5cc35667581fe`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (92 reachable endpoints) combined with same-domain links from public homepages (11 reachable endpoints).
- **Email infrastructure (public DNS MX across all sampled orgs, n = 147):** Microsoft 365: 70.7% (104) · Google Workspace: 12.9% (19) · Other Third-Party MX: 5.4% (8) · No MX: 4.1% (6) · Nordic/Managed Webhost: 3.4% (5) · Self-Hosted Domain MX: 2.7% (4) · Cloud Email Security Gateway: 0.7% (1).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (55 of 144 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Portals & E-Services* accounts for the largest share (29.1%, 30 of 103). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Västerbottens län Post-Quantum Readiness Index — 2026-12-14.
- https://talva.dev/pqc-index/se331-vasterbottens-lan/2026-12-14/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
