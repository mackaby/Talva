# Static PQC release handoff

Talva's website consumes the Post-Quantum Readiness Index at generation time. The published site is static: it does not call the source service from a visitor's browser and does not require Supabase.

## Preferred delivery

Host one public HTTPS JSON document, for example:

```text
https://research.talva.dev/pqc-index/releases.json
```

The document uses the same regional measurement shape as `src/content/pqc-index-data.json`. For monthly reporting, put every available dated measurement in `releases`; the importer selects the newest measurement per region for the interactive index:

```json
{
  "schemaVersion": 1,
  "generatedAtUtc": "2027-01-09T12:00:00Z",
  "aggregateOnlyVerified": true,
  "releases": [
    { "slug": "austin", "scannedAtUtc": "2026-12-07T16:00:00Z" },
    { "slug": "austin", "scannedAtUtc": "2027-01-07T16:00:00Z" }
  ]
}
```

The abbreviated records above illustrate the history structure only. Each real `releases` item must contain the complete aggregate regional record: slug, names, country, locales, measurement timestamp, sampling metadata, homepage and operational totals, breakdowns, and chart URLs. Chart URLs may be absolute HTTPS URLs. Do not include organization names, domains, registry IDs, endpoint rows, or other non-aggregate data.

The older `regions`-only format remains supported. If both fields are present, `regions` supplies the current regional records and `releases` supplies the history. With `releases` alone, one overwriting JSON document is enough: retain prior monthly records in its array and append each new measurement.

A measurement's permanent ID is `<slug>/<YYYY-MM-DD>`, derived from `scannedAtUtc`. Each release page compares its headline result with the preceding dated measurement and preserves every archive entry. To publish a correction without changing the historical finding, add a `corrections` entry to the existing archived release in `src/content/pqc-releases.json` with `correctedAt` and localized `note` values. A new measurement receives a new dated URL.

## Generate the static site data

```bash
TALVA_PQC_SOURCE_URL=https://research.talva.dev/pqc-index/releases.json bun run sync:pqc
```

The command downloads the JSON and charts, preserves earlier dated releases, and generates:

- `src/content/pqc-releases.json`
- dated SVG/PNG charts under `public/pqc-index/releases/<slug>/<date>/`
- `aggregate.csv` from that exact release snapshot
- a 1200×630 `share.png` containing the finding, sample, scope, date, and source
- dated sitemap and `llms.txt` entries

The existing directory-based importer remains available for local research exports. No runtime credentials are needed for a public aggregate bundle. If the endpoint later requires authentication, keep that credential in the generation environment, never in `VITE_*` variables or browser code.

## Local report data

Supply one aggregate per geography and measurement date. The December 2026 reports already contain the fields below. The website calculates the local example from the sector with the most reachable services among sectors that also have reachable homepages. A tie uses source order. The choice is independent of the percentage observed.

| Report element | Research inputs | What readers can verify |
| --- | --- | --- |
| Location and date | `slug`, localized names, `scannedAtUtc`, `samplingMetadata.geoCode` | Which area and date the report covers |
| Sample | `samplingMethod`, `frameSources`, `frameSizeN`, `sampledN`, `domainsResolved` under `samplingMetadata` | How entries were selected and how many entered the sample |
| Comparison | `summary` for homepages and `operationalSummary` for services, including `orgs_with_operational` | How many reachable systems were tested and how many sample entries contributed services |
| Industry and organization type | `sectors[]` and `tiers[]`, each with a category key, homepage counts and an `operational` bucket when available | How many records were sampled and how many systems in each group used hybrid ML-KEM |
| Service type | `operationalCategories[]` with a category key and service counts | How many services of each kind used hybrid ML-KEM |
| Repeated observations | Earlier releases, the same geography and classification rules, sampling method, measurement layer and `cohortFingerprint` | Whether two observations are comparable |

For each bucket supply `sampled`, `reachable`, `unreachable`, `hybrid_pqc`, `classical_tls13`, `legacy_tls` and the percentage fields defined by `PqcBucket` in `src/content/pqc-index.ts`. Preserve missing measurements as missing. A missing group cannot establish that zero systems used hybrid ML-KEM.

### Reconciliation before publication

- The current export has one homepage per sample entry. Homepage `sampled` must match `samplingMetadata.sampledN`. Reachable plus unreachable equals sampled.
- Hybrid, classical TLS 1.3 and legacy TLS counts sum to reachable. The fraction without hybrid is `(reachable - hybrid_pqc) / reachable`. Exclude unreachable systems and leave the fraction undefined if none responded.
- Sum each breakdown independently. Industry and organization type each reproduce the homepage and service totals. Service types reproduce only service totals. Never add industry to organization type or combine homepage and service counts to estimate institutions.
- Run `npm test -- src/test/pqc-release.test.ts src/test/research.test.tsx` before publishing. Investigate discrepancies in the research export. Do not edit historical observations to force agreement.

### What the current classifications support

The 7 December 2026 Skåne & Öresund sample uses BigPicture records. The source group called `Higher Education & Research` can include schools, libraries, education providers and research organizations. Its 87 sampled records produced 78 reachable homepages, 9 unreachable homepages and 46 reachable online services. The dataset gives no university subtotal. The source also uses `Tech & Industry` for unmatched industries. The curated domain samples use sector assignments for the two organization groups, so the `enterprise` key alone cannot substantiate a claim about employee numbers.

### Additional data for stronger local claims

Ask the research team for these aggregate additions before making more specific claims. They are recommendations for a future export, outside the current website input schema.

- **Institution counts.** Define the unit, geographic boundary and reference date. Deduplicate legal entities or institutions upstream, document how campuses and shared domains are handled and supply distinct sampled and tested institution counts per group. Provide separately verified university, school, library, training and research subtotals with an explicit unclassified remainder. Identify the register, version and inclusion rules.
- **Sector and size comparisons.** Supply the classification codebook and version, explicit unknown counts, employee band definitions and a description of which values are measured or inferred. Include the sampling frame size, sampled and resolved counts, selection method and weights for each stratum. The local aggregate export already carries several of these under `sampling_metadata.strata`.
- **Regional estimates and change.** Provide coverage, uncertainty accounting for multiple systems per institution, repeat observations, any membership or definition changes and the corrections record. A curated sample alone does not establish a population rate.

Keep identity matching and record-level evidence in the research environment. Send only disclosure-reviewed aggregates to the website.
