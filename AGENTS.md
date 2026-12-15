# Agent notes

- Optional tracking uses src/lib/consent.ts per-purpose permissions; Meta Pixel is loaded only after advertising permission, sends manual PageView events on navigation, and immediately revokes on withdrawal. Keep the global CookieConsent controls in the root shell so errors and research pages retain privacy choices.
- `ASK_FIRST_PAUSED_UNTIL` in src/lib/consent.ts (mirrored in consent-defaults.txt) is an owner-requested temporary no-ask tracking test that expires by date; explicit refusals and Global Privacy Control still win. Never extend it without the owner asking.
- Keep the versioned consent notice and privacy page aligned with the actual recipients and events; browser-held evidence records the notice and choices without supplying tracking permission.

- The site runs on TanStack Start with server rendering, so crawlers and AI fetchers get full page text and per-page metadata in the first HTML response.
- Site facts, apps, topics and glossary live in `src/content/`. Published guides live in `src/content/guides/` as plain Markdown with validated YAML front matter. The filename provides the slug. Guides default to `/blog/<slug>`. A pillar or platform reference can specify its section and use a dedicated route.
- Each guide declares `status: published`, title, description, publication and updated dates, reading time, one cluster, and author IDs. Use contributor IDs from `src/content/contributors.ts` for authors and reviewers. Credit reviewers after review. Keep drafts and planning under the ignored `.lovable/project-files/` folder. Publish only approved guides in the public guide directory.
- Every article belongs to exactly one cluster: an app slug (app landing page = cluster hub) or a topic slug.
- Use `appUseCases` for primary app navigation and cards; retain example records in `apps` for existing URLs and article links so taxonomy changes do not break content clusters.
- Start the guide body at heading level two. Put the direct answer first, keep citations next to the claims they support, and use reference links or footnotes where useful. Use Markdown tables for comparisons and keep published section headings stable where others link to them. Raw HTML is disabled.
- Keep each guide's product connection, remaining company responsibilities and app links in its `## Where Talva fits` section. If a guide has FAQs, use `## Frequently asked questions` and level-three question headings. Answers in that section supply the FAQ structured data.
- Related guides must come from the current article's cluster. An article can list applicable next steps in its optional `next` field using published guide slugs.
- Per-page head tags come from `pageHead()` in `src/lib/seo.ts`; sitewide Organization/WebSite JSON-LD lives in `src/routes/__root.tsx`.
- `public/sitemap.xml` and `public/llms.txt` are hand-maintained except for their marked PQC release blocks; `src/test/content-structure.test.ts` fails when an app, topic or article page is missing from the sitemap, or an app or article page is missing from llms.txt.
- PQC measurements are static aggregate JSON downloaded at generation time from the owner's hosted service or a local export. `sync:pqc` preserves dated release snapshots and assets; never add a runtime source-API dependency or non-aggregate organization data.

## Frontend design

- Keep the service-type report tab whenever an operational summary exists, even when small category cells are withheld, so published totals remain accessible.

- Sort both the map's published-report list and selected-area panel with `sortReportsByHierarchy` so wider coverage precedes exact reports and descendants stay grouped.

- SignupProvider owns separate beta and webinar modes. Beta mounts Talva's hosted embed script in a full-width container per dialog open and clears its script/iframe on close; only webinar uses the payload/delivery helpers in src/lib/signup.ts, so webinar interest cannot silently become a beta application.

- For visual design work, use the installed `impeccable` skill for hierarchy and responsive refinement, `design-taste-frontend` for composition and product-specific visuals, and `emil-design-eng` for interaction and motion. Apply the relevant guidance through Talva's existing components, type and colour tokens, and verified product facts.
- Verify the changed surface in a browser at desktop and mobile widths. Check keyboard focus and reduced motion when changing interactions.
- PQC map blue strength comes from `areaReportBlueStrength` in `src/lib/pqc-map-areas.ts`: exact reports are full blue and wider reports fade by geographic level, not readiness, so inherited measurements cannot look local. State overlays only fill above state level to avoid obscuring metro tones.
- The PQC Index map uses static vector boundaries in `public/pqc-index/geo/`: Eurostat NUTS 2016 levels 0–3, US country/region/division/state in `us-areas.topo.json`, and the 387 official metropolitan areas in the states and Washington, DC in `us-cbsas.topo.json`, rebuilt with `bun run build:pqc-geo`. Micropolitan areas and the 6 Puerto Rico metros stay out of the published topology to keep the map readable. Official Census CBSA geometry lives in `scripts/data/us-cbsa-2025.geo.json`; OMB county membership in `src/content/pqc-us-cbsas.json` resolves state ancestry without approximate hand-picked metros. Counties are not a selectable map layer. Report-to-area links live in `src/lib/pqc-map-areas.ts`, so add an entry there for every new published region.

- PQC requests use RegionRequestPicker as a controlled dialog; both map and explorer actions open it without hash navigation. Preserve map location and requester name in Talva intake notes so country-level sampling fallbacks do not discard the actual request.
- `src/content/pqc-geo-catalog.json` (owner-supplied, schema v3) is the single source of truth for which map polygons are requestable: look polygons up with `findGeoUnitByMapCode`, and fall back with `findNearestSupportedUnit` while naming the substitute unit in the button, never silently swapping codes. Browser code loads it lazily via `src/lib/pqc-geo-catalog-client.ts` (minified copy at `public/pqc-index/geo-catalog.json`, rebuilt with `node scripts/build-pqc-geo-catalog.mjs`) so it stays out of the JS bundle; only server code and tests import `src/content/pqc-geo-catalog.ts`.
- The report's "What this means" summary comes from `regionSummary` in `src/components/pqc/report-copy.ts`: facts are computed once and each locale only supplies phrasing in `summaryPhrases`, so a new report language adds one entry there. Group comparisons skip withheld cells and the catch-all industry bucket.

- ResearchCitation offers one copy action combining the research reference, dated report URL, and localized TALVA_ABOUT; keep technical findings outside this box and secondary resources collapsed to avoid competing citation paths.
