# Post-Quantum Readiness in Hallands län (2026-12-14)

> **Structured data export (Markdown) from Talva Research.** Commercial disclosure: Talva builds software and platforms with post-quantum security. Aggregate measurements only; individual organizations are never named.

**Correction (2026-12-14)** · We corrected the AI brief. Service discovery covers all sampled organizations. The organization-level estimate refers to organizations where none of the tested services used hybrid ML-KEM. The measurements are unchanged.

## Metadata & Sources
- **Region:** Hallands län (`SE231`, `se231-hallands-lan`)
- **Release ID:** `se231-hallands-lan/2026-12-14`
- **Measurement date:** 14 December 2026 (`2026-12-14T20:37:39Z`)
- **Methodology:** v4 (stratified_probability)
- **Report URL:** https://talva.dev/pqc-index/se231-hallands-lan/2026-12-14/en
- **Markdown edition:** https://talva.dev/pqc-index/releases/se231-hallands-lan/2026-12-14/report_en.md
- **Aggregate CSV:** https://talva.dev/pqc-index/releases/se231-hallands-lan/2026-12-14/aggregate.csv
- **Full methodology:** https://talva.dev/research/methodology
- **Press chart (PNG, title-free):** https://talva.dev/pqc-index/releases/se231-hallands-lan/2026-12-14/chart_en.png
- **Press chart (SVG, title-free):** https://talva.dev/pqc-index/releases/se231-hallands-lan/2026-12-14/chart_en.svg
- **Regulatory context:** Swedish NCSC / EU Post-Quantum Cryptography Roadmap (2026–2030)

## Headline Results (both with and without hybrid ML-KEM)

Talva Research tested connections in Hallands län on 14 December 2026. In the sample, 121 of 211 online services did not use hybrid ML-KEM for post-quantum protection. That is 57.3% of the sample. The weighted estimate for the region is 51.2% (95% CI 43.8%–58.6%).

**Scope note:** The online-services metric specifically measures **organization-hosted services on the organization's own domain** (discovered across 126 of 500 sampled organizations), not third-party SaaS domains (such as Microsoft 365 or Google Workspace).

- **Public homepages** (weighted estimate): **55.0%** with hybrid ML-KEM / **45.0%** without hybrid ML-KEM.
- **Online services (organization-hosted subdomains)** (weighted estimate): **48.8%** with hybrid ML-KEM / **51.2%** without hybrid ML-KEM.
- **Difference in shares without hybrid ML-KEM** (online services minus homepages): +6.2 percentage points. The difference could reflect sampling variation.

### Observed sample counts and percentages (unweighted)

Unreachable homepages (46) are excluded from these percentages.

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public homepages | 454 | 55.3% (251) | 37.0% (168) | 7.7% (35) | 44.7% (203) |
| Online services (organization-hosted subdomains) | 211 | 42.7% (90) | 42.2% (89) | 15.2% (32) | 57.3% (121) |

## Statistical Confidence (95% Confidence Intervals)
- **Homepages (weighted estimate):** 45.0% without hybrid ML-KEM (95% CI: 40.9% – 49.1%, ±4.1 pp) / 55.0% with hybrid ML-KEM.
- **Online services (cluster-robust weighted estimate):** 51.2% without hybrid ML-KEM (95% CI: 43.8% – 58.6%, ±7.4 pp) / 48.8% with hybrid ML-KEM.
- **Weighted organization estimate:** At 53.3% of organizations with at least one tested online service, none of the tested services used hybrid ML-KEM.
- **About weighting (disproportionate stratified design):** Established organizations (≥11 employees and public institutions) are oversampled within each county (up to 65% of the county sample, capped at ≤70% per stratum) to increase operational-endpoint precision, and exact Horvitz-Thompson / cluster-ratio weights (N_h / n_h) re-weight every stratum to its true regional share. As a result, weighted regional estimates can differ from unweighted raw counts even within a single county.

See the [national report for Sweden](https://talva.dev/pqc-index/se-sweden/2026-12-14/en).

## Breakdown by Service Type (unweighted sample)

*Subgroup rates describe the unweighted sample. Individual observations can materially change small-group rates. Several services may belong to the same organization.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portals & E-Services | 56 | 37.5% (21) | 48.2% (27) | 14.3% (8) | 62.5% (35) |
| APIs & Applications | 29 | 48.3% (14) | 37.9% (11) | 13.8% (4) | 51.7% (15) |
| VPN & Remote Access | 42 | 11.9% (5) | 57.1% (24) | 31.0% (13) | 88.1% (37) |
| Webmail & Exchange | 70 | 65.7% (46) | 30.0% (21) | 4.3% (3) | 34.3% (24) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15). They are included in totals, so visible rows may add up to less than the total.*

## Breakdown by Organization Type (unweighted sample)

*Subgroup rates describe the unweighted sample. Individual observations can materially change small-group rates. Several services may belong to the same organization.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| SME & mid-market (Homepages) | 400 | 56.2% (225) | 36.8% (147) | 7.0% (28) | 43.8% (175) |
| SME & mid-market (Online services) | 174 | 46.0% (80) | 42.0% (73) | 12.1% (21) | 54.0% (94) |
| Public, education & research (Homepages) | 47 | 48.9% (23) | 40.4% (19) | 10.6% (5) | 51.1% (24) |
| Public, education & research (Online services) | 34 | 26.5% (9) | 44.1% (15) | 29.4% (10) | 73.5% (25) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15). They are included in totals, so visible rows may add up to less than the total.*

## Breakdown by Sector (unweighted sample)

*Subgroup rates describe the unweighted sample. Individual observations can materially change small-group rates. Several services may belong to the same organization.*

| Segment | Tested (n) | With hybrid ML-KEM | Classical TLS 1.3 | Legacy TLS ≤ 1.2 | Without hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Public & municipal (Homepages) | 39 | 51.3% (20) | 38.5% (15) | 10.3% (4) | 48.7% (19) |
| Public & municipal (Online services) | 28 | 28.6% (8) | 42.9% (12) | 28.6% (8) | 71.4% (20) |
| Healthcare & life science (Homepages) | 34 | 41.2% (14) | 50.0% (17) | 8.8% (3) | 58.8% (20) |
| Healthcare & life science (Online services) | < 15 (withheld) | — | — | — | — |
| Tech, industry & other sectors (Homepages) | 364 | 56.0% (204) | 36.5% (133) | 7.4% (27) | 44.0% (160) |
| Tech, industry & other sectors (Online services) | 161 | 48.4% (78) | 39.1% (63) | 12.4% (20) | 51.6% (83) |

*Subgroups with fewer than 15 reachable items are withheld for anonymity (including operational sub-rows in sector or tier tables below 15). They are included in totals, so visible rows may add up to less than the total.*

## Sampling, Methodology & Limitations
- **Sampling frame sources:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Frame size (N) vs. sampled organizations (n):** 500 drawn via disproportionate stratified probability sampling from 1,361 HQ-verified organizations in **Overture Maps Places (2026-11-18.0)** and BigPicture (500 domains resolved). Covers local B2B firms, healthcare, education, and public institutions (excluding national chains, retail/hospitality, clubs, and housing associations), oversampling established ≥11-employee and public strata (capped at ≤70% per stratum) and re-weighting with exact Horvitz-Thompson / cluster-ratio estimators.
- **Strict partial sampling & anonymity:** Each leaf county and stratum is capped at ≤70% of verified organizations and ≤500 per county (at least 30% are always excluded). Subgroups with < 15 reachable endpoints are withheld (5 withheld subgroup/service rows in this release). Individual company names and domains are never published.
- **Passive TLS measurement:** OpenSSL 4.1.0 probing `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` on TCP/443 (standard passive TLS handshake only — no invasive scanning, login attempts, or vulnerability probing).
- **Cohort fingerprint:** `b477bd955216704c45f2194f`
- **Operational subdomain discovery:** 92 bilingual Swedish and English service prefixes (VPN, Citrix, RDS, intranet, ADFS, portals, APIs, webmail) via wildcard-guarded DNS (185 reachable endpoints) combined with same-domain links from public homepages (26 reachable endpoints). **MX-verified webmail filter:** 65 stale/orphan `webmail.*`/`mail.*` endpoints on organizations whose active DNS MX points to Microsoft 365 or Google Workspace were excluded so only MX-consistent webmail servers are counted.
- **Email infrastructure (public DNS MX across all sampled orgs, n = 500):** Microsoft 365: 48.8% (244) · Nordic/Managed Webhost: 19.6% (98) · No MX: 10.8% (54) · Other Third-Party MX: 10.4% (52) · Google Workspace: 6.8% (34) · Self-Hosted Domain MX: 3.0% (15) · Cloud Email Security Gateway: 0.6% (3).

## Technical Interpretation & Caveats
- **How online services are discovered (selection toward domain-bound subdomains):** Online services are discovered passively via common service subdomains under each organization's own domain (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*`, etc.). Organizations relying purely on third-party SaaS domains (e.g., Microsoft 365 or Google Workspace without custom subdomains) are not captured in this layer. That explains why operational endpoints are observed for a subset of organizations (126 of 500 sampled) — the layer specifically measures **domain-bound services (self-hosted and managed-host subdomains under the organization's own domain)**.
- **Category composition of the operational headline:** The operational headline aggregates all discovered endpoints; in this region, *Webmail & Exchange* accounts for the largest share (33.2%, 70 of 211). Inspect individual service-type rows separately.
- **Data sources & broad sector bucket:** The sampling frame combines current **Overture Maps Places (2026-11-18.0)** (strictly single-county B2B, healthcare, education, and public organizations) with `BigPicture Global Company Dataset (2023 Q4)` for size-band stratification of established enterprises. *Tech, industry & other sectors* is a broad general-business bucket covering commercial organizations outside Public, Healthcare, Finance, and Higher Education.
- **“Without hybrid ML-KEM” does not mean unencrypted today:** Endpoints in *Classical TLS 1.3* remain secure against today's classical computers, but lack post-quantum protection against *Harvest Now, Decrypt Later*. Endpoints in *Legacy TLS ≤ 1.2* cannot negotiate hybrid ML-KEM at all without upgrading to TLS 1.3.
- **What the VPN figures measure:** Measurements cover HTTPS/SSL VPN gateways on TCP/443 (e.g., Cisco, Fortinet, Palo Alto, Citrix, Ivanti), where TLS carries the tunnel or login/session-key bootstrap. UDP-only IPSec/IKEv2 and WireGuard tunnels are outside this TLS measurement.
- **Why homepages typically lead online services:** Public homepages frequently sit behind major CDNs and managed web hosts that enabled hybrid ML-KEM automatically, whereas sign-in portals, webmail, and VPN gateways rely on self-managed or vendor-specific infrastructure that requires active migration.

## Source and publisher

Suggested source citation:

[Source: Talva Research, Hallands län Post-Quantum Readiness Index — 2026-12-14.](https://talva.dev/pqc-index/se231-hallands-lan/2026-12-14/en)

> **About Talva**
>
> Talva develops a platform for AI applications with support for post-quantum cryptography. Talva Research, the company’s research programme, publishes the Post-Quantum Readiness Index.
