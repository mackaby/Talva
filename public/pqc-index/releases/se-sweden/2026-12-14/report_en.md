# Post-Quantum Readiness in Sweden (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Sweden (`SE`, `se-sweden`)
- **Release ID:** `se-sweden/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T09:31:37Z`)
- **Methodology:** v3 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se-sweden/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se-sweden/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se-sweden/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se-sweden/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se-sweden/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Sweden on 14 December 2026. In the sample, 1,877 of 3,109 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 55.1%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 1,618 of 3,970 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **63.2%** with hybrid ML-KEM / **36.8%** without hybrid ML-KEM. Observed in sample: 2,375 with hybrid ML-KEM, 1,349 classical TLS 1.3 (30.6%), 246 legacy TLS ≤ 1.2 (6.2%) out of 3,970 reachable homepages (4,068 sampled; 98 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **44.9%** with hybrid ML-KEM / **55.1%** without hybrid ML-KEM. Observed in sample: 1,232 with hybrid ML-KEM, 1,314 classical TLS 1.3 (38.6%), 563 legacy TLS ≤ 1.2 (16.4%) across 3,109 reachable organization-hosted endpoints linked to 1,618 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +18.3 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 3,970 | 63.2% (2,375) | 30.6% (1,349) | 6.2% (246) | 36.8% (1,595) |
| Online services (organization-hosted subdomains) | 3,109 | 44.9% (1,232) | 38.6% (1,314) | 16.4% (563) | 55.1% (1,877) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 36.8% without hybrid ML-KEM (95% CI: 34.8% – 38.8%, ±2.0 pp) / 63.2% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 55.1% without hybrid ML-KEM (95% CI: 52.1% – 58.1%, ±3.0 pp) / 44.9% with hybrid ML-KEM.
- **Organization-level operational exposure:** 45.5% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points).*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 279 | 43.7% (122) | 33.3% (93) | 22.9% (64) | 56.3% (157) |
| Portals & E-Services | 843 | 44.7% (377) | 35.8% (302) | 19.5% (164) | 55.3% (466) |
| APIs & Applications | 500 | 48.8% (244) | 35.6% (178) | 15.6% (78) | 51.2% (256) |
| VPN & Remote Access | 542 | 20.8% (113) | 50.4% (273) | 28.8% (156) | 79.2% (429) |
| Webmail & Exchange | 945 | 39.8% (376) | 49.5% (468) | 10.7% (101) | 60.2% (569) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points).*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 143 | 65.7% (94) | 23.8% (34) | 10.5% (15) | 34.3% (49) |
| Large enterprise (Online services) | 196 | 42.3% (83) | 44.4% (87) | 13.3% (26) | 57.7% (113) |
| SME & mid-market (Homepages) | 3,425 | 59.4% (2,033) | 34.5% (1,181) | 6.2% (211) | 40.6% (1,392) |
| SME & mid-market (Online services) | 2,298 | 42.3% (971) | 41.6% (957) | 16.1% (370) | 57.7% (1,327) |
| Public, education & research (Homepages) | 402 | 61.7% (248) | 33.3% (134) | 5.0% (20) | 38.3% (154) |
| Public, education & research (Online services) | 615 | 28.9% (178) | 43.9% (270) | 27.2% (167) | 71.1% (437) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points).*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 228 | 61.8% (141) | 31.6% (72) | 6.6% (15) | 38.2% (87) |
| Public & municipal (Online services) | 483 | 24.4% (118) | 43.9% (212) | 31.7% (153) | 75.6% (365) |
| Healthcare & life science (Homepages) | 251 | 57.8% (145) | 37.5% (94) | 4.8% (12) | 42.2% (106) |
| Healthcare & life science (Online services) | 160 | 51.3% (82) | 36.3% (58) | 12.5% (20) | 48.8% (78) |
| Finance & insurance (Homepages) | 97 | 74.2% (72) | 19.6% (19) | 6.2% (6) | 25.8% (25) |
| Finance & insurance (Online services) | 73 | 41.1% (30) | 28.8% (21) | 30.1% (22) | 58.9% (43) |
| Tech, industry & other sectors (Homepages) | 3,220 | 59.3% (1,910) | 34.2% (1,102) | 6.5% (208) | 40.7% (1,310) |
| Tech, industry & other sectors (Online services) | 2,261 | 41.7% (942) | 42.7% (965) | 15.7% (354) | 58.3% (1,319) |
| Education & research (Homepages) | 174 | 61.5% (107) | 35.6% (62) | 2.9% (5) | 38.5% (67) |
| Education & research (Online services) | 132 | 45.5% (60) | 43.9% (58) | 10.6% (14) | 54.5% (72) |

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 4,068 sampled out of 13,581 HQ-verified organizations (4,068 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (0 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `6f0edc8cddb03faf82e8e4c8`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (2,788 reachable endpoints) combined with same-domain links from public homepages (321 reachable endpoints).
- **Email infrastructure (public DNS MX across all sampled orgs, n = 4,068):** Microsoft 365: 69.7% (2,836) · Google Workspace: 8.9% (363) · Other Third-Party MX: 7.7% (314) · Nordic/Managed Webhost: 5.3% (214) · No MX: 4.7% (193) · Self-Hosted Domain MX: 2.0% (81) · Cloud Email Security Gateway: 1.6% (67).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (1,618 of 3,970 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (30.4%, 945 of 3,109). Comparison: *Webmail & Exchange* is at 39.8% with hybrid ML-KEM (10.7% legacy TLS ≤ 1.2), whereas the remaining 2,164 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 39.6% with hybrid ML-KEM (21.3% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Sweden Post-Quantum Readiness Index — 2026-12-14.
- https://talva.dev/pqc-index/se-sweden/2026-12-14/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
