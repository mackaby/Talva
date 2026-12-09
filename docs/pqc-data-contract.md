# Static PQC release handoff

Talva's website consumes the Post-Quantum Readiness Index at generation time. The published site is static: it does not call the source service from a visitor's browser and does not require Supabase.

## Preferred delivery

Host one public HTTPS JSON document, for example:

```text
https://research.talva.dev/pqc-index/releases.json
```

The document uses the same shape as `src/content/pqc-index-data.json`:

```json
{
  "generatedAtUtc": "2026-12-09T12:00:00Z",
  "aggregateOnlyVerified": true,
  "regions": []
}
```

Each `regions` item contains the aggregate regional record used by the existing generator: slug, names, country, locales, measurement timestamp, sampling metadata, homepage and operational totals, breakdowns, and chart URLs. Chart URLs may be absolute HTTPS URLs. Do not include organization names, domains, registry IDs, endpoint rows, or other non-aggregate data.

A measurement's permanent ID is `<slug>/<YYYY-MM-DD>`, derived from `scannedAtUtc`. To publish a correction without changing the historical finding, add a `corrections` entry to the existing archived release in `src/content/pqc-releases.json` with `correctedAt` and localized `note` values. A new measurement receives a new dated URL.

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
