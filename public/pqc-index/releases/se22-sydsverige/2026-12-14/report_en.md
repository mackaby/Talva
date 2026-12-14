# Post-Quantum Readiness in Sydsverige (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Sydsverige (`SE22`, `se22-sydsverige`)
- **Release ID:** `se22-sydsverige/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T09:31:22Z`)
- **Methodology:** v3 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se22-sydsverige/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Sydsverige on 14 December 2026. In the sample, 225 of 381 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 58.9%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 215 of 535 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **59.2%** with hybrid ML-KEM / **40.8%** without hybrid ML-KEM. Observed in sample: 314 with hybrid ML-KEM, 189 classical TLS 1.3 (34.9%), 32 legacy TLS ≤ 1.2 (5.9%) out of 535 reachable homepages (551 sampled; 16 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **41.1%** with hybrid ML-KEM / **58.9%** without hybrid ML-KEM. Observed in sample: 156 with hybrid ML-KEM, 166 classical TLS 1.3 (43.0%), 59 legacy TLS ≤ 1.2 (15.9%) across 381 reachable organization-hosted endpoints linked to 215 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +18.1 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 535 | 59.2% (314) | 34.9% (189) | 5.9% (32) | 40.8% (221) |
| Online services (organization-hosted subdomains) | 381 | 41.1% (156) | 43.0% (166) | 15.9% (59) | 58.9% (225) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 40.8% without hybrid ML-KEM (95% CI: 37.2% – 44.4%, ±3.6 pp) / 59.2% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 58.9% without hybrid ML-KEM (95% CI: 53.5% – 64.3%, ±5.4 pp) / 41.1% with hybrid ML-KEM.
- **Organization-level operational exposure:** 51.6% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 44 | 54.5% (24) | 29.5% (13) | 15.9% (7) | 45.5% (20) |
| Portals & E-Services | 104 | 51.9% (54) | 29.8% (31) | 18.3% (19) | 48.1% (50) |
| APIs & Applications | 50 | 50.0% (25) | 38.0% (19) | 12.0% (6) | 50.0% (25) |
| VPN & Remote Access | 58 | 15.5% (9) | 60.3% (35) | 24.1% (14) | 84.5% (49) |
| Webmail & Exchange | 125 | 35.2% (44) | 54.4% (68) | 10.4% (13) | 64.8% (81) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 25 | 76.0% (19) | 12.0% (3) | 12.0% (3) | 24.0% (6) |
| Large enterprise (Online services) | 23 | 56.5% (13) | 43.5% (10) | 0.0% (0) | 43.5% (10) |
| SME & mid-market (Homepages) | 465 | 56.8% (264) | 37.4% (174) | 5.8% (27) | 43.2% (201) |
| SME & mid-market (Online services) | 302 | 38.4% (116) | 44.4% (134) | 17.2% (52) | 61.6% (186) |
| Public, education & research (Homepages) | 45 | 68.9% (31) | 26.7% (12) | 4.4% (2) | 31.1% (14) |
| Public, education & research (Online services) | 56 | 48.2% (27) | 39.3% (22) | 12.5% (7) | 51.8% (29) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 22 | 72.7% (16) | 22.7% (5) | 4.5% (1) | 27.3% (6) |
| Public & municipal (Online services) | 44 | 40.9% (18) | 43.2% (19) | 15.9% (7) | 59.1% (26) |
| Healthcare & life science (Homepages) | 45 | 64.4% (29) | 26.7% (12) | 8.9% (4) | 35.6% (16) |
| Healthcare & life science (Online services) | 34 | 52.9% (18) | 47.1% (16) | 0.0% (0) | 47.1% (16) |
| Tech, industry & other sectors (Homepages) | 433 | 56.4% (244) | 37.6% (163) | 6.0% (26) | 43.6% (189) |
| Tech, industry & other sectors (Online services) | 284 | 37.3% (106) | 44.7% (127) | 18.0% (51) | 62.7% (178) |
| Education & research (Homepages) | 23 | 65.2% (15) | 30.4% (7) | 4.3% (1) | 34.8% (8) |
| Education & research (Online services) | < 15 (withheld) | — | — | — | — |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 551 sampled out of 1,968 HQ-verified organizations (551 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (2 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `3116836f4bb9312b476f0c2b`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (336 reachable endpoints) combined with same-domain links from public homepages (45 reachable endpoints).
- **Email infrastructure (public DNS MX across all sampled orgs, n = 551):** Microsoft 365: 67.0% (369) · Other Third-Party MX: 8.7% (48) · Google Workspace: 8.5% (47) · No MX: 6.4% (35) · Nordic/Managed Webhost: 6.0% (33) · Self-Hosted Domain MX: 1.8% (10) · Cloud Email Security Gateway: 1.6% (9).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (215 of 535 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (32.8%, 125 of 381). Comparison: *Webmail & Exchange* is at 35.2% with hybrid ML-KEM (10.4% legacy TLS ≤ 1.2), whereas the remaining 256 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 43.8% with hybrid ML-KEM (18.0% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Sydsverige Post-Quantum Readiness Index — 2026-12-14.
- https://talva.dev/pqc-index/se22-sydsverige/2026-12-14/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
