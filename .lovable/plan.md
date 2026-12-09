# Permanent PQC research releases

## What changes

- Turn each current regional measurement into a dated, permanent release such as `/pqc-index/skane-oresund/2026-12-07`, while keeping existing regional URLs as the latest view.
- Share one research report template between latest and dated pages. Lead with the exact local result, measurement date, sample type, numerator/denominator, tested protocol, and an exploratory label where applicable.
- Add permanent citations, chart captions with scope, release archives, correction support, direct aggregate CSV downloads, existing SVG/PNG chart downloads, reuse terms, methodology, and an accurate Talva Research publisher note.
- Generate unique localized metadata, self-referencing canonicals, crawlable language links, Dataset structured data, sitemap entries, and share images from the same release data.
- Extend the regional sync/generation process so future measurements retain prior releases and produce the same research assets automatically. Accept a public, versioned aggregate JSON bundle and stable chart assets from the owner's hosted service at generation time; the published website remains static and has no runtime API or Supabase dependency.

## Verification

- Test exact Skåne & Öresund and Central Texas/Austin findings, dates, samples, exploratory scope, permanent links, CSV contents, and archive behavior.
- Open both dated releases without signing in; check initial HTML, citations, downloads, language links, metadata, desktop/mobile rendering, and browser errors.
- Record which AI-search checks can be tested now and which require publication and indexing.

## Technical notes

- Add a typed release archive derived from the existing aggregate-only regional dataset; no scanning or organization-level data is introduced.
- Add nested dated routes and a shared report component rather than duplicating research logic.
- Keep the named research/press contact pending the user's answer; all other work proceeds now.
