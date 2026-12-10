import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { geoConicConformal, geoAlbersUsa, geoMercator, geoPath, type GeoProjection } from "d3-geo";
import { zoom, zoomIdentity, type ZoomBehavior } from "d3-zoom";
import { select } from "d3-selection";
import { feature } from "topojson-client";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import { ArrowRight, Minus, Plus, RotateCcw } from "lucide-react";
import type { PqcRegionRecord } from "@/content/pqc-index";
import { findGeoUnitByCode } from "@/content/pqc-geo-catalog";
import { pqcRegionGeography } from "@/content/pqc-region-geography";
import { getLatestPqcRelease, getPqcReleaseFinding } from "@/lib/pqc-release";
import { areaReportBlueStrength, nutsCountryToIso, reportsForArea, type AreaReports } from "@/lib/pqc-map-areas";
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
  { level: "metros", label: "Metro & micro areas" },
];

type Topo = Parameters<typeof feature>[0];
const cache = new Map<string, Promise<Topo>>();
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

function fillFor(area: Area) {
  const strength = areaReportBlueStrength(area.code, area.reports);
  return strength ? `color-mix(in oklab, var(--primary) ${Math.round(strength * 100)}%, var(--card))` : "var(--card)";
}

export function PqcAreaMap({
  regions,
  onRequest,
}: {
  regions: PqcRegionRecord[];
  onRequest: (preset: RegionRequestPreset) => void;
}) {
  const [view, setView] = useState<View>("europe");
  const [level, setLevel] = useState<Level>(2);
  const [usLevel, setUsLevel] = useState<UsLevel>("states");
  const [areas, setAreas] = useState<Area[] | null>(null);
  const [overlay, setOverlay] = useState<Area[]>([]);
  const [selected, setSelected] = useState<Area | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const gRef = useRef<SVGGElement>(null);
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
      // Albers USA omits Puerto Rico. Give its official CBSAs their own inset.
      const puertoRico = fc.features.filter((f) => f.properties?.["name"]?.includes(", PR "));
      const prPath = puertoRico.length ? geoPath(geoMercator().fitExtent(
        [[W - 215, H - 95], [W - 30, H - 35]],
        { type: "FeatureCollection", features: puertoRico },
      )) : null;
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
        const d = prPath && name.includes(", PR ") ? prPath(f) : path(f);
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
    () => [...regions].sort((a, b) => a.displayNameEn.localeCompare(b.displayNameEn)),
    [regions],
  );
  const shown = useMemo(
    () => published.filter((r) => (pqcRegionGeography[r.slug]?.countryCodes.includes("US") ?? false) === (view === "us")),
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

      {view === "us" && usLevel === "metros" && (
        <p className="border-b border-border/60 px-4 py-3 text-sm text-muted-foreground sm:px-5">
          All 935 official metropolitan and micropolitan areas, including Puerto Rico.
          These cover cities and smaller towns with their surrounding communities, not all land — rural gaps are expected.
        </p>
      )}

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
                  fill={fillFor(a)}
                  stroke={selected?.code === a.code ? "var(--foreground)" : "var(--border)"}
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
                    fill={has ? fillFor(a) : "none"}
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
              {view === "us" && usLevel === "metros" && (
                <text x={W - 215} y={H - 15} fill="var(--muted-foreground)" fontSize={12}>Puerto Rico</text>
              )}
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
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm border border-border bg-card" />No report yet</span>
            <span className="ml-auto">{view === "europe" ? "Boundaries © EuroGeographics (Eurostat GISCO, NUTS 2016)" : "Boundaries: US Census; metro/micro areas: OMB July 2023, Census 2025"}</span>
          </div>
        </div>

        <aside className="p-4 sm:p-5" aria-live="polite">
          {selected ? (
            <AreaPanel area={selected} onRequest={onRequest} onClose={() => setSelected(null)} />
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
  onRequest,
  onClose,
}: {
  area: Area;
  onRequest: (preset: RegionRequestPreset) => void;
  onClose: () => void;
}) {
  const { exact, covering, inside } = area.reports;
  const catalogUnit = findGeoUnitByCode(area.code);
  const request = () => {
    onRequest({
      countryCode: area.countryCode,
      geoCode: catalogUnit ? catalogUnit.geoCode : area.countryCode,
      nonce: Date.now(),
    });
    document.getElementById("request-region-heading")?.scrollIntoView({ behavior: "smooth", block: "start" });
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

      {[...exact, ...covering].map((r) => (
        <ReportLink key={r.slug} region={r} note={exact.includes(r) ? "Report for this area" : "Covered by a wider report"} />
      ))}
      {inside.length > 0 && (
        <div className="mt-4">
          <p className="text-xs text-muted-foreground">Reports for areas inside {area.name}</p>
          {inside.map((r) => <ReportLink key={r.slug} region={r} />)}
        </div>
      )}

      {exact.length === 0 && (
        <div className="mt-5 rounded-lg border border-dashed border-border p-4">
          <p className="text-sm text-foreground">No report for {area.name} yet.</p>
          {catalogUnit || area.countryCode ? (
            <button type="button" onClick={request} className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground">
              Request this region <ArrowRight className="h-4 w-4" />
            </button>
          ) : null}
          {!catalogUnit && (
            <p className="mt-2 text-xs text-muted-foreground">
              Not in our sampling catalogue yet — the form opens with {area.countryCode}, or{" "}
              <a href={mailto} className="text-primary hover:underline">email us about {area.name}</a>.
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
