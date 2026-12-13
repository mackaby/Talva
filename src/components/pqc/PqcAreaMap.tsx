import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { geoConicConformal, geoAlbersUsa, geoPath, type GeoProjection } from "d3-geo";
import { zoom, zoomIdentity, type ZoomBehavior } from "d3-zoom";
import { select } from "d3-selection";
import { feature } from "topojson-client";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import { ArrowRight, Minus, Plus, RotateCcw, Search } from "lucide-react";
import type { PqcRegionRecord } from "@/content/pqc-index";
import { usePqcGeoCatalog } from "@/lib/pqc-geo-catalog-client";
import type { PqcGeoCatalog } from "@/lib/pqc-geo-catalog-core";
import { pqcRegionGeography } from "@/content/pqc-region-geography";
import { getLatestPqcRelease, getPqcReleaseFinding } from "@/lib/pqc-release";
import { areaReportBlueStrength, nutsCountryToIso, reportsForArea, sortReportsByHierarchy, type AreaReports } from "@/lib/pqc-map-areas";
import type { RegionRequestPreset } from "@/components/pqc/RegionRequestPicker";

type View = "europe" | "us";
type Level = 0 | 1 | 2 | 3;
type UsLevel = "nation" | "regions" | "divisions" | "states" | "metros";

interface Area {
  code: string;
  name: string;
  countryCode: string;
  d: string;
  reports: AreaReports;
}

const W = 960;
const H = 620;
const NUTS_URL = "/pqc-index/geo/nuts-2016.topo.json";
const US_URL = "/pqc-index/geo/us-areas.topo.json";
const US_CBSA_URL = "/pqc-index/geo/us-cbsas.topo.json";

const LEVELS: { level: Level; label: string }[] = [
  { level: 0, label: "Countries" },
  { level: 1, label: "NUTS 1" },
  { level: 2, label: "NUTS 2" },
  { level: 3, label: "NUTS 3" },
];

const US_LEVELS: { level: UsLevel; label: string }[] = [
  { level: "nation", label: "Country" },
  { level: "regions", label: "Regions" },
  { level: "divisions", label: "Divisions" },
  { level: "states", label: "States" },
  { level: "metros", label: "Metros" },
];

type Topo = Parameters<typeof feature>[0];
const cache = new Map<string, Promise<Topo>>();
interface SearchEntry {
  view: View;
  level: Level | UsLevel;
  levelLabel: string;
  code: string;
  name: string;
  key: string;
}

let searchIndex: Promise<SearchEntry[]> | null = null;

function normalize(s: string) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function loadSearchIndex() {
  searchIndex ??= Promise.all([loadTopo(NUTS_URL), loadTopo(US_URL), loadTopo(US_CBSA_URL)]).then(([nuts, us, cbsa]) => {
    const out: SearchEntry[] = [];
    const add = (topo: unknown, objKey: string, view: View, level: Level | UsLevel, levelLabel: string) => {
      const objects = (topo as { objects: Record<string, unknown> }).objects;
      if (!objects[objKey]) return;
      const fc = feature(topo as never, objects[objKey] as never) as unknown as FeatureCollection<Geometry, Record<string, string>>;
      for (const f of fc.features) {
        const p = f.properties ?? {};
        const code = view === "europe" ? (p["NUTS_ID"] ?? "") : (p["code"] ?? "");
        if (!code) continue;
        const name = view === "europe" ? (p["NAME_LATN"] ?? code) : (p["name"] ?? code);
        out.push({ view, level, levelLabel, code, name, key: normalize(`${name} ${code}`) });
      }
    };
    for (const l of LEVELS) add(nuts, `nuts${l.level}`, "europe", l.level, l.label);
    for (const l of US_LEVELS) add(l.level === "metros" ? cbsa : us, l.level, "us", l.level, l.label);
    return out;
  });
  return searchIndex;
}

function loadTopo(url: string) {
  let p = cache.get(url);
  if (!p) {
    p = fetch(url).then((r) => r.json() as Promise<Topo>);
    cache.set(url, p);
  }
  return p;
}

function notReady(region: PqcRegionRecord) {
  return getPqcReleaseFinding(getLatestPqcRelease(region)).notReadyPct;
}

// Blue is reserved for published reports; every border uses one visible neutral line.
const AREA_BORDER = "color-mix(in oklab, var(--muted-foreground) 45%, transparent)";

// Requestable areas get a faint lift over the card colour; unmeasured ones stay muted.
const REQUESTABLE_FILL = "color-mix(in oklab, var(--foreground) 9%, var(--card))";
const UNSUPPORTED_FILL = "color-mix(in oklab, var(--background) 55%, var(--card))";

function fillFor(area: Area, catalog: PqcGeoCatalog | null) {
  const strength = areaReportBlueStrength(area.code, area.reports);
  if (strength) return `color-mix(in oklab, var(--primary) ${Math.round(strength * 100)}%, var(--card))`;
  if (!catalog) return "var(--card)";
  return catalog.findGeoUnitByMapCode(area.code) ? REQUESTABLE_FILL : UNSUPPORTED_FILL;
}

export function PqcAreaMap({
  regions,
  onRequest,
}: {
  regions: PqcRegionRecord[];
  onRequest: (preset: RegionRequestPreset) => void;
}) {
  const catalog = usePqcGeoCatalog();
  const [view, setView] = useState<View>("europe");
  const [level, setLevel] = useState<Level>(2);
  const [usLevel, setUsLevel] = useState<UsLevel>("states");
  const [areas, setAreas] = useState<Area[] | null>(null);
  const [overlay, setOverlay] = useState<Area[]>([]);
  const [selected, setSelected] = useState<Area | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const gRef = useRef<SVGGElement>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<SearchEntry[] | null>(null);
  const [pending, setPending] = useState<string | null>(null);
  const results = useMemo(() => {
    const q = normalize(query.trim());
    if (!index || q.length < 2) return [];
    return index
      .filter((e) => e.key.includes(q))
      .sort((a, b) => Number(!normalize(a.name).startsWith(q)) - Number(!normalize(b.name).startsWith(q)) || a.name.length - b.name.length)
      .slice(0, 8);
  }, [index, query]);
  const pick = (e: SearchEntry) => {
    setQuery("");
    setPending(e.code);
    setView(e.view);
    if (e.view === "europe") setLevel(e.level as Level);
    else setUsLevel(e.level as UsLevel);
  };
  const zoomRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);

  useEffect(() => {
    let alive = true;
    setAreas(null);
    setSelected(null);
    const url = view === "europe" ? NUTS_URL : US_URL;
    const levelUrl =
      view === "us" && usLevel === "metros" ? US_CBSA_URL : url;
    void Promise.all([loadTopo(url), loadTopo(levelUrl)]).then(([base, topo]) => {
      if (!alive) return;
      const baseObjects = (base as unknown as { objects: Record<string, unknown> }).objects;
      const objects = (topo as unknown as { objects: Record<string, unknown> }).objects;
      const key = view === "europe" ? `nuts${level}` : usLevel;
      const fc = feature(topo, objects[key] as never) as unknown as FeatureCollection<Geometry, Record<string, string>>;
      let projection: GeoProjection;
      if (view === "europe") {
        projection = geoConicConformal().rotate([-10, 0]).center([0, 52]).parallels([35, 65]).scale(W * 0.95).translate([W / 2, H / 2]);
      } else {
        // Fit to all states so the framing stays identical across levels.
        const all = feature(base, baseObjects["states"] as never) as unknown as FeatureCollection<Geometry, Record<string, string>>;
        projection = geoAlbersUsa().fitSize([W, H], all as never) as unknown as GeoProjection;
      }
      const path = geoPath(projection);
      const next: Area[] = [];
      for (const f of fc.features as Feature<Geometry, Record<string, string>>[]) {
        const props = f.properties ?? {};
        let code: string, name: string, countryCode: string;
        if (view === "europe") {
          code = props["NUTS_ID"] ?? "";
          name = props["NAME_LATN"] ?? code;
          countryCode = nutsCountryToIso(props["CNTR_CODE"] ?? "");
        } else {
          code = props["code"] ?? "";
          if (!code) continue;
          name = props["name"] ?? code;
          countryCode = "US";
        }
        const d = path(f);
        if (!d) continue;
        next.push({ code, name, countryCode, d, reports: reportsForArea(code, regions) });
      }
      // Above state level, keep state lines and reported states visible, as Europe shows its reported areas.
      const extra: Area[] = [];
      if (view === "us" && usLevel !== "states") {
        const all = feature(base, baseObjects["states"] as never) as unknown as FeatureCollection<Geometry, Record<string, string>>;
        for (const f of all.features as Feature<Geometry, Record<string, string>>[]) {
          const code = f.properties?.["code"] ?? "";
          const d = path(f);
          if (!code || !d) continue;
          extra.push({ code, name: f.properties?.["name"] ?? code, countryCode: "US", d, reports: reportsForArea(code, regions) });
        }
      }
      setOverlay(extra);
      setAreas(next);
    });
    return () => {
      alive = false;
    };
  }, [view, level, usLevel, regions]);

  useEffect(() => {
    if (!pending || !areas) return;
    const area = areas.find((a) => a.code === pending);
    if (!area) return;
    setPending(null);
    setSelected(area);
    const el = gRef.current?.querySelector<SVGPathElement>(`path[data-code="${CSS.escape(area.code)}"]`);
    const svg = svgRef.current;
    if (!el || !svg || !zoomRef.current) return;
    const b = el.getBBox();
    const k = Math.max(1, Math.min(12, 0.6 / Math.max(b.width / W, b.height / H)));
    const t = zoomIdentity.translate(W / 2, H / 2).scale(k).translate(-(b.x + b.width / 2), -(b.y + b.height / 2));
    select(svg).call(zoomRef.current.transform, t);
  }, [areas, pending]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const z = zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 12])
      .translateExtent([[-W * 0.2, -H * 0.2], [W * 1.2, H * 1.2]])
            .on("zoom", (e) => {
        gRef.current?.setAttribute("transform", e.transform.toString());
      });
    zoomRef.current = z;
    select(svg).call(z);
    return () => {
      select(svg).on(".zoom", null);
    };
  }, []);

  useEffect(() => {
    if (svgRef.current && zoomRef.current) select(svgRef.current).call(zoomRef.current.transform, zoomIdentity);
  }, [view]);

  const zoomBy = (k: number) => {
    if (svgRef.current && zoomRef.current) select(svgRef.current).call(zoomRef.current.scaleBy, k);
  };
  const reset = () => {
    if (svgRef.current && zoomRef.current) select(svgRef.current).call(zoomRef.current.transform, zoomIdentity);
  };

  const published = useMemo(
    () => sortReportsByHierarchy(regions),
    [regions],
  );
  const shown = useMemo(
    () =>
      published.filter(
        (r) =>
          (r.geography?.countryCodes.includes("US") ??
            pqcRegionGeography[r.slug]?.countryCodes.includes("US") ??
            r.continent === "north-america") === (view === "us"),
      ),
    [published, view],
  );
  const hoverArea = hover ? areas?.find((a) => a.code === hover) : undefined;

  return (
    <section aria-labelledby="pqc-map-heading" className="mt-10 rounded-2xl border border-border/70 bg-card/30">
      <div className="flex flex-col gap-3 border-b border-border/60 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <h2 id="pqc-map-heading" className="text-lg font-semibold text-foreground">Find a regional report</h2>
          <p className="text-sm text-muted-foreground">Click any area to open its report, or request one if it hasn't been measured yet.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <div role="group" aria-label="Map area" className="flex rounded-md border border-border p-0.5">
            {(["europe", "us"] as const).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                onClick={() => setView(v)}
                className={`rounded px-3 py-1.5 text-sm ${view === v ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {v === "europe" ? "Europe" : "United States"}
              </button>
            ))}
          </div>
          <div role="group" aria-label={view === "europe" ? "NUTS level" : "US area level"} className="flex flex-wrap rounded-md border border-border p-0.5">
            {view === "europe"
              ? LEVELS.map((l) => (
                  <button
                    key={l.level}
                    type="button"
                    aria-pressed={level === l.level}
                    onClick={() => setLevel(l.level)}
                    className={`rounded px-2.5 py-1.5 text-xs sm:text-sm ${level === l.level ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    {l.label}
                  </button>
                ))
              : US_LEVELS.map((l) => (
                  <button
                    key={l.level}
                    type="button"
                    aria-pressed={usLevel === l.level}
                    onClick={() => setUsLevel(l.level)}
                    className={`rounded px-2.5 py-1.5 text-xs sm:text-sm ${usLevel === l.level ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    {l.label}
                  </button>
                ))}
          </div>
        </div>
      </div>

      <div className="relative border-b border-border/60 px-4 py-3 sm:px-5">
        <label htmlFor="pqc-map-search" className="sr-only">Search for a location</label>
        <div className="flex items-center gap-2 rounded-md border border-border bg-background/60 px-3">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <input
            id="pqc-map-search"
            type="search"
            autoComplete="off"
            value={query}
            onFocus={() => { if (!index) void loadSearchIndex().then(setIndex); }}
            onChange={(e) => { setQuery(e.target.value); if (!index) void loadSearchIndex().then(setIndex); }}
            onKeyDown={(e) => { const first = results[0]; if (e.key === "Enter" && first) { e.preventDefault(); pick(first); } }}
            placeholder="Search a country, region, state or city, e.g. Skåne or San Francisco"
            className="min-w-0 flex-1 bg-transparent py-2 text-sm text-foreground outline-hidden placeholder:text-muted-foreground"
          />
        </div>
        {query.trim().length >= 2 && (
          <ul aria-label="Matching locations" className="absolute left-4 right-4 z-20 mt-1 max-h-80 overflow-auto rounded-md border border-border bg-card shadow-lg sm:left-5 sm:right-5">
            {!index ? (
              <li className="px-3 py-2 text-sm text-muted-foreground">Loading locations…</li>
            ) : results.length === 0 ? (
              <li className="px-3 py-2 text-sm text-muted-foreground">No matching location</li>
            ) : (
              results.map((r) => (
                <li key={`${r.view}-${r.level}-${r.code}`}>
                  <button type="button" onClick={() => pick(r)} className="grid w-full grid-cols-[minmax(0,1fr)_auto] gap-3 px-3 py-2 text-left text-sm hover:bg-secondary focus-visible:bg-secondary">
                    <span className="truncate text-foreground">{r.name}</span>
                    <span className="text-xs text-muted-foreground">{r.view === "europe" ? "Europe" : "US"} · {r.levelLabel}</span>
                  </button>
                </li>
              ))
            )}
          </ul>
        )}
      </div>


      <div className="grid lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="relative min-w-0 border-border/60 lg:border-r">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${W} ${H}`}
            className="block h-auto w-full cursor-grab touch-none bg-background/40 active:cursor-grabbing"
            role="img"
            aria-label={
              view === "europe"
                ? `Map of Europe by NUTS level ${level}`
                : `Map of the United States by ${US_LEVELS.find((l) => l.level === usLevel)?.label ?? "area"}`
            }
          >
            <g ref={gRef}>
              {areas?.map((a) => (
                <path
                  key={a.code}
                  d={a.d}
                  data-code={a.code}
                  data-testid={`pqc-area-${a.code}`}
                  fill={fillFor(a, catalog)}
                  stroke={selected?.code === a.code ? "var(--foreground)" : AREA_BORDER}
                  strokeWidth={selected?.code === a.code ? 1.5 : 0.5}
                  vectorEffect="non-scaling-stroke"
                  className="cursor-pointer transition-[fill] hover:brightness-150"
                  onMouseEnter={() => setHover(a.code)}
                  onMouseLeave={() => setHover((h) => (h === a.code ? null : h))}
                  onClick={() => setSelected(a)}
                />
              ))}
              {overlay.map((a) => {
                const has = ["nation", "regions", "divisions"].includes(usLevel) && a.reports.exact.length > 0;
                return (
                  <path
                    key={`o-${a.code}`}
                    d={a.d}
                    fill={has ? fillFor(a, catalog) : "none"}
                    stroke="var(--border)"
                    strokeOpacity={0.45}
                    strokeWidth={0.4}
                    vectorEffect="non-scaling-stroke"
                    pointerEvents="none"
                  />
                );
              })}
              {overlay.length > 0 &&
                areas?.map((a) => (
                  <path
                    key={`b-${a.code}`}
                    d={a.d}
                    fill="none"
                    stroke={selected?.code === a.code ? "var(--foreground)" : "var(--muted-foreground)"}
                    strokeOpacity={selected?.code === a.code ? 1 : 0.7}
                    strokeWidth={selected?.code === a.code ? 1.5 : 1}
                    vectorEffect="non-scaling-stroke"
                    pointerEvents="none"
                  />
                ))}
            </g>
          </svg>
          {!areas && <p className="absolute inset-0 grid place-items-center text-sm text-muted-foreground">Loading map…</p>}
          {hoverArea && (
            <p className="pointer-events-none absolute left-3 top-3 rounded-md border border-border bg-background/90 px-2.5 py-1 text-xs text-foreground">
              {hoverArea.name} <span className="font-mono text-muted-foreground">{hoverArea.code}</span>
            </p>
          )}
          <div className="absolute bottom-14 right-3 flex flex-col gap-1">
            <button type="button" aria-label="Zoom in" onClick={() => zoomBy(1.6)} className="rounded-md border border-border bg-background/90 p-1.5 text-foreground"><Plus className="h-4 w-4" /></button>
            <button type="button" aria-label="Zoom out" onClick={() => zoomBy(1 / 1.6)} className="rounded-md border border-border bg-background/90 p-1.5 text-foreground"><Minus className="h-4 w-4" /></button>
            <button type="button" aria-label="Reset map" onClick={reset} className="rounded-md border border-border bg-background/90 p-1.5 text-foreground"><RotateCcw className="h-4 w-4" /></button>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-border/60 px-4 py-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-primary" />Report at this level</span>
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm" style={{ background: "color-mix(in oklab, var(--primary) 70%, var(--card))" }} />Wider report (fainter = more levels above)</span>
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm" style={{ background: "color-mix(in oklab, var(--primary) 22%, var(--card))" }} />Report for an area inside</span>
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm border border-border" style={{ background: REQUESTABLE_FILL }} />Can be requested</span>
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm border border-border" style={{ background: UNSUPPORTED_FILL }} />Not measured at this level</span>
            <span className="ml-auto">{view === "europe" ? "Boundaries © EuroGeographics (Eurostat GISCO, NUTS 2016)" : "Boundaries: US Census"}</span>
          </div>
        </div>

        <aside className="p-4 sm:p-5" aria-live="polite">
          {selected ? (
            <AreaPanel area={selected} catalog={catalog} onRequest={onRequest} onClose={() => setSelected(null)} />
          ) : (
            <>
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Published reports</h3>
              <ul className="mt-3 divide-y divide-border/60">
                {shown.map((r) => (
                  <li key={r.slug}>
                    <Link to="/pqc-index/$region" params={{ region: r.slug }} className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2.5">
                      <span className="min-w-0 truncate text-sm text-foreground group-hover:text-primary">{r.displayNameEn}</span>
                      <span className="font-mono text-xs tabular-nums text-muted-foreground">{(100 - notReady(r)).toFixed(0)}% ready</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </aside>
      </div>
    </section>
  );
}

function AreaPanel({
  area,
  catalog,
  onRequest,
  onClose,
}: {
  area: Area;
  catalog: PqcGeoCatalog | null;
  onRequest: (preset: RegionRequestPreset) => void;
  onClose: () => void;
}) {
  const { exact, covering, inside } = area.reports;
  const exactUnit = catalog?.findGeoUnitByMapCode(area.code);
  const requestUnit = exactUnit ?? catalog?.findNearestSupportedUnit(area.code, area.countryCode);
  const request = () => {
    if (!requestUnit) return;
    onRequest({
      countryCode: requestUnit.countryCode,
      geoCode: requestUnit.geoCode,
      ...(exactUnit ? {} : { areaLabel: `${area.name} (${area.code})` }),
      nonce: Date.now(),
    });
  };
  const mailto = `mailto:research@talva.dev?subject=${encodeURIComponent(`PQC report request: ${area.name} (${area.code})`)}`;

  return (
    <div>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-mono text-xs text-muted-foreground">{area.code}</p>
          <h3 className="text-lg font-semibold text-foreground">{area.name}</h3>
        </div>
        <button type="button" onClick={onClose} className="text-xs text-muted-foreground hover:text-foreground">All reports</button>
      </div>

      {sortReportsByHierarchy([...covering, ...exact]).map((r) => (
        <ReportLink key={r.slug} region={r} note={exact.includes(r) ? "Report for this area" : `Covered by ${r.displayNameEn}`} />
      ))}
      {inside.length > 0 && (
        <div className="mt-4">
          <p className="text-xs text-muted-foreground">Reports for areas inside {area.name}</p>
          {sortReportsByHierarchy(inside).map((r) => <ReportLink key={r.slug} region={r} />)}
        </div>
      )}

      {exact.length === 0 && (
        <div className="mt-5 rounded-lg border border-dashed border-border p-4">
          {exactUnit ? (
            <>
              <p className="text-sm text-foreground">No dedicated report for {exactUnit.label} yet — it can be requested.</p>
              <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
                <dt className="text-muted-foreground">Code</dt><dd className="font-mono text-foreground">{exactUnit.geoCode}</dd>
                <dt className="text-muted-foreground">Frame N</dt><dd className="text-foreground">{exactUnit.frameSizeN.toLocaleString("en")}</dd>
                <dt className="text-muted-foreground">Sample n</dt><dd className="text-foreground">{exactUnit.plannedSampleN.toLocaleString("en")}</dd>
                {exactUnit.expectedMoe95Pp != null && (<><dt className="text-muted-foreground">95% CI</dt><dd className="text-foreground">±{exactUnit.expectedMoe95Pp} pp</dd></>)}
              </dl>
            </>
          ) : !catalog ? (
            <p className="text-sm text-muted-foreground">Checking which areas we measure…</p>
          ) : requestUnit ? (
            <p className="text-sm text-foreground">We don’t measure {area.name} at this level yet — we support {requestUnit.label} ({requestUnit.geoCode}).</p>
          ) : (
            <p className="text-sm text-foreground">We don’t measure {area.name} yet.</p>
          )}
          {requestUnit && !requestUnit.publishedSlug && (
            <button type="button" onClick={request} className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-left text-sm font-medium text-primary-foreground">
              Request {requestUnit.label} ({requestUnit.geoCode}) <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          )}
          {catalog && !exactUnit && (
            <p className="mt-2 text-xs text-muted-foreground">
              Need {area.name} specifically? <a href={mailto} className="text-primary hover:underline">Email us about {area.name}</a>.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function ReportLink({ region, note }: { region: PqcRegionRecord; note?: string }) {
  const f = getPqcReleaseFinding(getLatestPqcRelease(region));
  return (
    <Link to="/pqc-index/$region" params={{ region: region.slug }} className="mt-3 block rounded-lg border border-primary/40 bg-primary/5 p-3 hover:bg-primary/10">
      {note && <span className="block text-xs text-primary">{note}</span>}
      <span className="mt-0.5 block font-medium text-foreground">{region.displayNameEn}</span>
      <span className="block text-sm text-muted-foreground">
        {f.notReadyPct.toFixed(1)}% not ready · {f.notReadyCount}/{f.sampleSize} · {getLatestPqcRelease(region).releaseDate}
      </span>
      <span className="mt-1 inline-flex items-center gap-1 text-sm text-primary">Open report <ArrowRight className="h-3.5 w-3.5" /></span>
    </Link>
  );
}
