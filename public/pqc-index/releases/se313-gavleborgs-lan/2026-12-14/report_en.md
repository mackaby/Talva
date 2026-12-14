# Post-Quantum Readiness in Gävleborgs län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Gävleborgs län (`SE313`, `se313-gavleborgs-lan`)
- **Release ID:** `se313-gavleborgs-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T09:31:19Z`)
- **Methodology:** v3 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se313-gavleborgs-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se313-gavleborgs-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se313-gavleborgs-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se313-gavleborgs-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se313-gavleborgs-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Gävleborgs län on 14 December 2026. In the sample, 58 of 84 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 69.4%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 38 of 97 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **60.2%** with hybrid ML-KEM / **39.8%** without hybrid ML-KEM. Observed in sample: 58 with hybrid ML-KEM, 29 classical TLS 1.3 (29.6%), 10 legacy TLS ≤ 1.2 (10.2%) out of 97 reachable homepages (99 sampled; 2 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **30.6%** with hybrid ML-KEM / **69.4%** without hybrid ML-KEM. Observed in sample: 26 with hybrid ML-KEM, 39 classical TLS 1.3 (47.0%), 19 legacy TLS ≤ 1.2 (22.4%) across 84 reachable organization-hosted endpoints linked to 38 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +29.6 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 97 | 60.2% (58) | 29.6% (29) | 10.2% (10) | 39.8% (39) |
| Online services (organization-hosted subdomains) | 84 | 30.6% (26) | 47.0% (39) | 22.4% (19) | 69.4% (58) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 39.8% without hybrid ML-KEM (95% CI: 34.4% – 45.2%, ±5.4 pp) / 60.2% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 69.4% without hybrid ML-KEM (95% CI: 64.1% – 74.7%, ±5.3 pp) / 30.6% with hybrid ML-KEM.
- **Organization-level operational exposure:** 45.1% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 22 | 27.3% (6) | 31.8% (7) | 40.9% (9) | 72.7% (16) |
| VPN & Remote Access | 17 | 29.4% (5) | 52.9% (9) | 17.6% (3) | 70.6% (12) |
| Webmail & Exchange | 32 | 34.4% (11) | 50.0% (16) | 15.6% (5) | 65.6% (21) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 79 | 55.7% (44) | 34.2% (27) | 10.1% (8) | 44.3% (35) |
| SME & mid-market (Online services) | 50 | 40.0% (20) | 42.0% (21) | 18.0% (9) | 60.0% (30) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Tech, industry & other sectors (Homepages) | 74 | 56.8% (42) | 35.1% (26) | 8.1% (6) | 43.2% (32) |
| Tech, industry & other sectors (Online services) | 52 | 34.6% (18) | 48.1% (25) | 17.3% (9) | 65.4% (34) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 99 sampled out of 144 HQ-verified organizations (99 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (8 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `550365a1dad445d9c221a8c1`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (73 reachable endpoints) combined with same-domain links from public homepages (11 reachable endpoints).
- **Email infrastructure (public DNS MX across all sampled orgs, n = 99):** Microsoft 365: 71.7% (71) · Google Workspace: 9.1% (9) · Self-Hosted Domain MX: 5.1% (5) · Nordic/Managed Webhost: 5.1% (5) · No MX: 4.0% (4) · Other Third-Party MX: 3.0% (3) · Cloud Email Security Gateway: 2.0% (2).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (38 of 97 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (38.1%, 32 of 84). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Gävleborgs län Post-Quantum Readiness Index — 2026-12-14.
- https://talva.dev/pqc-index/se313-gavleborgs-lan/2026-12-14/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
