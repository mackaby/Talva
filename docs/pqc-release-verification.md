# PQC dated-release verification

Verified on 2026-12-09 in the development preview.

## Passed

- Austin permanent release: `/pqc-index/us-texas/2026-12-07` opens without signing in.
- Austin finding is consistent across the headline, opening, citation, chart caption, CSV, metadata, and share card: 17 of 43 sampled operational endpoints did not negotiate TLS 1.3 with hybrid ML-KEM key exchange (39.5%, rounded to 40%). The exploratory scope is explicit and no confidence interval is attached.
- Skåne & Öresund permanent release preserves 149 of 249 sampled operational endpoints (59.8%, rounded to 60%) and its operational-estimate confidence interval. Swedish and English versions have separate crawlable URLs and `hreflang` links.
- Regional latest URLs link to their permanent dated release and release archive.
- A citation can be copied; aggregate CSV, SVG/PNG charts, and the 1200×630 share PNG download successfully.
- The finding, sampling context, tables, citation, and download links appear in the initial HTML and remain readable with JavaScript disabled.
- Dated releases have self-referencing canonicals, unique finding/date metadata, Dataset JSON-LD with publisher, geography, measurement date, and direct CSV download, plus sitemap and `llms.txt` entries.
- Desktop and 390px mobile browser checks passed without page errors or horizontal page overflow.
- The complete automated suite passed: 44 active tests, with the intentionally hidden webinar-banner test skipped. Regeneration produced twelve unique releases without duplicates.

## AI extraction

The workspace default AI assistant successfully extracted the Austin release's finding, measurement date (`2026-12-07`), numerator (`17`), denominator (`43`), exploratory operational-endpoint scope, Talva Research source, and permanent URL from the release's initial HTML. Automated assertions on those values passed.

This was an extraction test using the new release HTML. A URL-only live test was not possible before publication: the dated URL on `talva.dev` returned 404, and the authenticated preview is not publicly readable by an external assistant.

## Depends on publication and indexing

- Repeat the AI extraction by supplying only the public dated URL after publishing.
- Once the release is indexed, run a natural-language query without supplying the URL. Record whether AI search discovers the report, cites the dated release rather than only the regional latest URL, and preserves the exact finding, date, sample, and exploratory scope.
- Search-engine discovery and AI citations cannot be confirmed before the dated pages are published and crawled.
