# Post-Quantum Readiness in Västra Götalands län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Västra Götalands län (`SE232`, `se232-vastra-gotalands-lan`)
- **Release ID:** `se232-vastra-gotalands-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T09:31:23Z`)
- **Methodology:** v3 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se232-vastra-gotalands-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Västra Götalands län on 14 December 2026. In the sample, 253 of 427 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 59.2%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 213 of 495 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **63.2%** with hybrid ML-KEM / **36.8%** without hybrid ML-KEM. Observed in sample: 313 with hybrid ML-KEM, 149 classical TLS 1.3 (30.1%), 33 legacy TLS ≤ 1.2 (6.7%) out of 495 reachable homepages (500 sampled; 5 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **40.8%** with hybrid ML-KEM / **59.2%** without hybrid ML-KEM. Observed in sample: 174 with hybrid ML-KEM, 194 classical TLS 1.3 (45.4%), 59 legacy TLS ≤ 1.2 (13.8%) across 427 reachable organization-hosted endpoints linked to 213 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +22.4 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 495 | 63.2% (313) | 30.1% (149) | 6.7% (33) | 36.8% (182) |
| Online services (organization-hosted subdomains) | 427 | 40.8% (174) | 45.4% (194) | 13.8% (59) | 59.2% (253) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 36.8% without hybrid ML-KEM (95% CI: 33.2% – 40.4%, ±3.6 pp) / 63.2% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 59.2% without hybrid ML-KEM (95% CI: 53.9% – 64.5%, ±5.3 pp) / 40.8% with hybrid ML-KEM.
- **Organization-level operational exposure:** 48.4% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 35 | 48.6% (17) | 28.6% (10) | 22.9% (8) | 51.4% (18) |
| Portals & E-Services | 122 | 47.5% (58) | 42.6% (52) | 9.8% (12) | 52.5% (64) |
| APIs & Applications | 73 | 53.4% (39) | 28.8% (21) | 17.8% (13) | 46.6% (34) |
| VPN & Remote Access | 72 | 13.9% (10) | 54.2% (39) | 31.9% (23) | 86.1% (62) |
| Webmail & Exchange | 125 | 40.0% (50) | 57.6% (72) | 2.4% (3) | 60.0% (75) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 23 | 65.2% (15) | 26.1% (6) | 8.7% (2) | 34.8% (8) |
| Large enterprise (Online services) | 36 | 36.1% (13) | 58.3% (21) | 5.6% (2) | 63.9% (23) |
| SME & mid-market (Homepages) | 427 | 63.0% (269) | 30.2% (129) | 6.8% (29) | 37.0% (158) |
| SME & mid-market (Online services) | 324 | 41.7% (135) | 44.8% (145) | 13.6% (44) | 58.3% (189) |
| Public, education & research (Homepages) | 45 | 64.4% (29) | 31.1% (14) | 4.4% (2) | 35.6% (16) |
| Public, education & research (Online services) | 67 | 38.8% (26) | 41.8% (28) | 19.4% (13) | 61.2% (41) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 542, portals n = 843, APIs n = 500, auth n = 279), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-14/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 27 | 63.0% (17) | 33.3% (9) | 3.7% (1) | 37.0% (10) |
| Public & municipal (Online services) | 49 | 32.7% (16) | 44.9% (22) | 22.4% (11) | 67.3% (33) |
| Healthcare & life science (Homepages) | 32 | 59.4% (19) | 40.6% (13) | 0.0% (0) | 40.6% (13) |
| Healthcare & life science (Online services) | 28 | 50.0% (14) | 42.9% (12) | 7.1% (2) | 50.0% (14) |
| Tech, industry & other sectors (Homepages) | 405 | 63.7% (258) | 28.6% (116) | 7.7% (31) | 36.3% (147) |
| Tech, industry & other sectors (Online services) | 327 | 40.4% (132) | 46.5% (152) | 13.1% (43) | 59.6% (195) |
| Education & research (Homepages) | 18 | 66.7% (12) | 27.8% (5) | 5.6% (1) | 33.3% (6) |
| Education & research (Online services) | 18 | 55.6% (10) | 33.3% (6) | 11.1% (2) | 44.4% (8) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 sampled out of 1,748 HQ-verified organizations (500 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (1 withheld subgroup/service row in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `6fa6c64679207b8a2991e68d`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (384 reachable endpoints) combined with same-domain links from public homepages (43 reachable endpoints).
- **Email infrastructure (public DNS MX across all sampled orgs, n = 500):** Microsoft 365: 71.6% (358) · Google Workspace: 7.8% (39) · No MX: 6.0% (30) · Other Third-Party MX: 5.6% (28) · Nordic/Managed Webhost: 3.6% (18) · Cloud Email Security Gateway: 3.6% (18) · Self-Hosted Domain MX: 1.8% (9).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (213 of 495 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (29.3%, 125 of 427). Comparison: *Webmail & Exchange* is at 40.0% with hybrid ML-KEM (2.4% legacy TLS ≤ 1.2), whereas the remaining 302 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 41.1% with hybrid ML-KEM (18.5% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Västra Götalands län Post-Quantum Readiness Index — 2026-12-14.
- https://talva.dev/pqc-index/se232-vastra-gotalands-lan/2026-12-14/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
