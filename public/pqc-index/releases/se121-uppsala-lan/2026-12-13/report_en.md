# Post-Quantum Readiness in Uppsala län (2026-12-13)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Uppsala län (`SE121`, `se121-uppsala-lan`)
- **Release ID:** `se121-uppsala-lan/2026-12-13`
- **Measurement date:** 13 December 2026 (`2026-12-13T20:40:34Z`)
- **Methodology:** v2 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se121-uppsala-lan/2026-12-13/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se121-uppsala-lan/2026-12-13/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se121-uppsala-lan/2026-12-13/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se121-uppsala-lan/2026-12-13/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se121-uppsala-lan/2026-12-13/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Uppsala län on 13 December 2026. In the sample, 54 of 97 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 55.8%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 59 of 198 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **52.5%** with hybrid ML-KEM / **47.5%** without hybrid ML-KEM. Observed in sample: 104 with hybrid ML-KEM, 81 classical TLS 1.3 (40.9%), 13 legacy TLS ≤ 1.2 (6.6%) out of 198 reachable homepages (207 sampled; 9 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **44.2%** with hybrid ML-KEM / **55.8%** without hybrid ML-KEM. Observed in sample: 43 with hybrid ML-KEM, 36 classical TLS 1.3 (37.1%), 18 legacy TLS ≤ 1.2 (18.7%) across 97 reachable organization-hosted endpoints linked to 59 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +8.3 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 198 | 52.5% (104) | 40.9% (81) | 6.6% (13) | 47.5% (94) |
| Online services (organization-hosted subdomains) | 97 | 44.2% (43) | 37.1% (36) | 18.7% (18) | 55.8% (54) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 47.5% without hybrid ML-KEM (95% CI: 43.7% – 51.3%, ±3.8 pp) / 52.5% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 55.8% without hybrid ML-KEM (95% CI: 48.3% – 63.3%, ±7.5 pp) / 44.2% with hybrid ML-KEM.
- **Organization-level operational exposure:** 50.9% of organizations with reachable operational services had at least one service without hybrid ML-KEM.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 16 | 25.0% (4) | 37.5% (6) | 37.5% (6) | 75.0% (12) |
| APIs & Applications | 18 | 50.0% (9) | 38.9% (7) | 11.1% (2) | 50.0% (9) |
| Webmail & Exchange | 48 | 56.3% (27) | 33.3% (16) | 10.4% (5) | 43.8% (21) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 168 | 50.6% (85) | 43.5% (73) | 6.0% (10) | 49.4% (83) |
| SME & mid-market (Online services) | 67 | 47.8% (32) | 41.8% (28) | 10.4% (7) | 52.2% (35) |
| Public, education & research (Homepages) | 26 | 69.2% (18) | 26.9% (7) | 3.8% (1) | 30.8% (8) |
| Public, education & research (Online services) | 25 | 44.0% (11) | 16.0% (4) | 40.0% (10) | 56.0% (14) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points). For larger subgroup sample sizes (e.g., VPN n = 407, portals n = 375, public sector n = 283, enterprise n = 121), see the Sweden national report (`se-sweden`, n = 4,068): https://talva.dev/pqc-index/se-sweden/2026-12-13/en.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Healthcare & life science (Homepages) | 16 | 31.3% (5) | 56.3% (9) | 12.5% (2) | 68.8% (11) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 153 | 51.6% (79) | 41.8% (64) | 6.5% (10) | 48.4% (74) |
| Tech, industry & other sectors (Online services) | 67 | 44.8% (30) | 43.3% (29) | 11.9% (8) | 55.2% (37) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15).*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 207 sampled out of 298 HQ-verified organizations (207 domains resolved).
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (7 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `ca1d4528f1083e4cf6f2e237`

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward self-hosted subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (59 of 198 with reachable homepages) — the layer specifically measures **organization-hosted subdomains**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (49.5%, 48 of 97). Inspect individual service-type rows separately.
- **Registry vintage & broad sector bucket:** `BigPicture Global Company Dataset (2023 Q4)` provides the company-domain/sector crosswalk and is cross-verified against current **Overture Maps Places (2026-11-18.0)** to confirm active HQ presence; companies founded after Q4 2023 are underrepresented. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Citation & Commercial Disclosure
- Source: Talva Research, Uppsala län Post-Quantum Readiness Index — 2026-12-13.
- https://talva.dev/pqc-index/se121-uppsala-lan/2026-12-13/en
- Talva is a platform for building AI-driven systems and applications with post-quantum security. Talva also runs a research programme exploring society’s readiness for emerging AI security challenges.
