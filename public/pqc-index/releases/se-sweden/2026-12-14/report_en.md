# Post-Quantum Readiness in Sweden (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

## Metadata & Sources
- **Region:** Sweden (`SE`, `se-sweden`)
- **Release ID:** `se-sweden/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:58Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se-sweden/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se-sweden/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se-sweden/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se-sweden/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se-sweden/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Sweden on 14 December 2026. In the sample, 2,345 of 3,826 online services did not use hybrid ML-KEM for post-quantum protection. The weighted estimate for the region is 55.6%.

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 2,220 of 9,048 organizations with reachable homepages), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **57.4%** with hybrid ML-KEM / **42.6%** without hybrid ML-KEM. Observed in sample: 5,075 with hybrid ML-KEM, 3,517 classical TLS 1.3 (37.8%), 456 legacy TLS ≤ 1.2 (4.8%) out of 9,048 reachable homepages (9,882 sampled; 834 unreachable).
- **Online services (organization-hosted subdomains)** (weighted estimate): **44.4%** with hybrid ML-KEM / **55.6%** without hybrid ML-KEM. Observed in sample: 1,481 with hybrid ML-KEM, 1,629 classical TLS 1.3 (40.5%), 716 legacy TLS ≤ 1.2 (15.2%) across 3,826 reachable organization-hosted endpoints linked to 2,220 sampled organizations.
- **Dual-layer gap (online services minus homepages):** +13.0 percentage points higher share without hybrid ML-KEM on organization-hosted services than on public homepages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 9,048 | 57.4% (5,075) | 37.8% (3,517) | 4.8% (456) | 42.6% (3,973) |
| Online services (organization-hosted subdomains) | 3,826 | 44.4% (1,481) | 40.5% (1,629) | 15.2% (716) | 55.6% (2,345) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 42.6% without hybrid ML-KEM (95% CI: 40.8% – 44.4%, ±1.8 pp) / 57.4% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 55.6% without hybrid ML-KEM (95% CI: 51.8% – 59.4%, ±3.8 pp) / 44.4% with hybrid ML-KEM.
- **Organization-level operational exposure:** 51.9% of organizations with reachable operational services had at least one service without hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

## Breakdown by Service Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points).*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Auth & Login (SSO / IdP) | 333 | 34.8% (116) | 37.2% (124) | 27.9% (93) | 65.2% (217) |
| Portals & E-Services | 1,048 | 40.6% (425) | 37.3% (391) | 22.1% (232) | 59.4% (623) |
| APIs & Applications | 578 | 47.8% (276) | 36.5% (211) | 15.7% (91) | 52.2% (302) |
| VPN & Remote Access | 660 | 21.7% (143) | 49.5% (327) | 28.8% (190) | 78.3% (517) |
| Webmail & Exchange | 1,207 | 43.2% (521) | 47.7% (576) | 9.1% (110) | 56.8% (686) |

## Breakdown by Organization Type (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points).*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Large enterprise (Homepages) | 108 | 68.5% (74) | 24.1% (26) | 7.4% (8) | 31.5% (34) |
| Large enterprise (Online services) | 139 | 41.7% (58) | 36.7% (51) | 21.6% (30) | 58.3% (81) |
| SME & mid-market (Homepages) | 7,838 | 55.9% (4,378) | 39.2% (3,071) | 5.0% (389) | 44.1% (3,460) |
| SME & mid-market (Online services) | 2,897 | 41.8% (1,211) | 42.9% (1,244) | 15.3% (442) | 58.2% (1,686) |
| Public, education & research (Homepages) | 1,102 | 56.5% (623) | 38.1% (420) | 5.4% (59) | 43.5% (479) |
| Public, education & research (Online services) | 790 | 26.8% (212) | 42.3% (334) | 30.9% (244) | 73.2% (578) |

## Breakdown by Sector (unweighted sample)

*Note: Subgroups below are unweighted sample counts without regional confidence intervals. Small subgroups (especially n = 15–35, where multiple endpoints can belong to the same organization) carry wide margins of error (easily ±15–20 percentage points).*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 807 | 55.5% (448) | 38.5% (311) | 5.9% (48) | 44.5% (359) |
| Public & municipal (Online services) | 666 | 23.7% (158) | 41.7% (278) | 34.5% (230) | 76.3% (508) |
| Healthcare & life science (Homepages) | 751 | 56.1% (421) | 39.8% (299) | 4.1% (31) | 43.9% (330) |
| Healthcare & life science (Online services) | 237 | 44.7% (106) | 40.9% (97) | 14.3% (34) | 55.3% (131) |
| Finance & insurance (Homepages) | 262 | 58.4% (153) | 35.9% (94) | 5.7% (15) | 41.6% (109) |
| Finance & insurance (Online services) | 90 | 45.6% (41) | 30.0% (27) | 24.4% (22) | 54.4% (49) |
| Tech, industry & other sectors (Homepages) | 6,997 | 56.0% (3,920) | 38.9% (2,724) | 5.0% (353) | 44.0% (3,077) |
| Tech, industry & other sectors (Online services) | 2,723 | 41.5% (1,129) | 43.2% (1,176) | 15.4% (418) | 58.5% (1,594) |
| Education & research (Homepages) | 231 | 57.6% (133) | 38.5% (89) | 3.9% (9) | 42.4% (98) |
| Education & research (Online services) | 110 | 42.7% (47) | 46.4% (51) | 10.9% (12) | 57.3% (63) |

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 9,882 drawn via disproportionate stratified probability sampling from 44,659 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (9,882 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (0 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `15316e9da575a91c4b059367`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (3,433 reachable endpoints) combined with same-domain links from public homepages (393 reachable endpoints). **MX-verified webmail filter:** 1,206 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 9,882):** Microsoft 365: 45.6% (4,508) · Nordic/Managed Webhost: 18.1% (1,785) · No MX: 12.5% (1,232) · Other Third-Party MX: 10.6% (1,048) · Google Workspace: 7.9% (783) · Self-Hosted Domain MX: 4.5% (445) · Cloud Email Security Gateway: 0.8% (81).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (2,220 of 9,048 with reachable homepages) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (31.5%, 1,207 of 3,826). Comparison: *Webmail & Exchange* is at 43.2% with hybrid ML-KEM (9.1% legacy TLS ≤ 1.2), whereas the remaining 2,619 endpoints **excluding webmail** (auth, portals, APIs, VPN) are at 36.7% with hybrid ML-KEM (23.1% legacy TLS ≤ 1.2). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Sweden Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se-sweden/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
