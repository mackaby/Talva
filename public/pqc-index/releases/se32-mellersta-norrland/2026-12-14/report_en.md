# Post-Quantum Readiness in Mellersta Norrland (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Mellersta Norrland (`SE32`, `se32-mellersta-norrland`)
- **Release ID:** `se32-mellersta-norrland/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T09:31:13Z`)
- **Methodology:** v3 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se32-mellersta-norrland/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se32-mellersta-norrland/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se32-mellersta-norrland/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se32-mellersta-norrland/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se32-mellersta-norrland/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Mellersta Norrland on 14 December 2026. In the sample, 107 of 157 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 68.2%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 70 of 163 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **57.0%** with hybrid ML-KEM / **43.0%** without hybrid ML-KEM. Observed in sample: 93 with hybrid ML-KEM, 62 classical TLS 1.3 (38.0%), 8 legacy TLS ≤ 1.2 (4.9%) out of 163 reachable homepages (169 sampled; 6 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **31.8%** with hybrid ML-KEM / **68.2%** without hybrid ML-KEM. Observed in sample: 50 with hybrid ML-KEM, 72 classical TLS 1.3 (45.8%), 35 legacy TLS ≤ 1.2 (22.3%) across 157 reachable organization-hosted endpoints linked to 70 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +25.2 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 163 | 57.0% (93) | 38.0% (62) | 4.9% (8) | 43.0% (70) |
| Online services (organization-hosted subdomains) | 157 | 31.8% (50) | 45.8% (72) | 22.3% (35) | 68.2% (107) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 43.0% without hybrid ML-KEM (95% CI: 38.8% – 47.2%, ±4.2 pp) / 57.0% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 68.2% without hybrid ML-KEM (95% CI: 62.7% – 73.7%, ±5.5 pp) / 31.8% with hybrid ML-KEM.
- **Organization-level operational exposure:** 57.1% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 20 | 30.0% (6) | 50.0% (10) | 20.0% (4) | 70.0% (14) |
| Portals & E-Services | 47 | 29.8% (14) | 44.7% (21) | 25.5% (12) | 70.2% (33) |
| APIs & Applications | 25 | 28.0% (7) | 48.0% (12) | 24.0% (6) | 72.0% (18) |
| VPN & Remote Access | 28 | 21.4% (6) | 53.6% (15) | 25.0% (7) | 78.6% (22) |
| Webmail & Exchange | 37 | 45.9% (17) | 37.8% (14) | 16.2% (6) | 54.1% (20) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 136 | 59.6% (81) | 36.0% (49) | 4.4% (6) | 40.4% (55) |
| SME & mid-market (Online services) | 107 | 40.2% (43) | 43.9% (47) | 15.9% (17) | 59.8% (64) |
| Public, education & research (Homepages) | 25 | 44.0% (11) | 48.0% (12) | 8.0% (2) | 56.0% (14) |
| Public, education & research (Online services) | 45 | 13.3% (6) | 46.7% (21) | 40.0% (18) | 86.7% (39) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Tech, industry & other sectors (Homepages) | 123 | 56.9% (70) | 38.2% (47) | 4.9% (6) | 43.1% (53) |
| Tech, industry & other sectors (Online services) | 100 | 37.0% (37) | 49.0% (49) | 14.0% (14) | 63.0% (63) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 169 sampled out of 244 HQ-verified organizations (169 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (5 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `71b5dcafa1cb29e70e992477`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (140 reachable endpoints) combined with same-domain links from public homepages (17 reachable endpoints).
- **Email infrastructure (public DNS MX across all sampled orgs, n = 169):** Microsoft 365: 62.7% (106) · Other Third-Party MX: 14.2% (24) · Google Workspace: 8.3% (14) · Nordic/Managed Webhost: 7.1% (12) · No MX: 4.1% (7) · Self-Hosted Domain MX: 3.0% (5) · Cloud Email Security Gateway: 0.6% (1).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (70 of 163 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Portals & E-Services* accounts for the largest share (29.9%, 47 of 157). Comparison: *Webmail & Exchange* is at 45.9% with hybrid ML-KEM (16.2% legacy TLS ≤ 1.2), whereas the remaining 120 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 27.5% with hybrid ML-KEM (24.2% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Mellersta Norrland Post-Quantum Readiness Index — 2026-12-14.
- https://talva.dev/pqc-index/se32-mellersta-norrland/2026-12-14/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
