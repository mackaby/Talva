import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Locate, Minus, Plus } from "lucide-react";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { select } from "d3-selection";
import {
  zoom,
  zoomIdentity,
  type ZoomBehavior,
  type ZoomTransform,
} from "d3-zoom";
import Supercluster from "supercluster";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import worldAtlas from "world-atlas/countries-110m.json";
import { Button } from "@/components/ui/button";
import type { PqcRegionRecord } from "@/content/pqc-index";
import { getPqcRegionGeography } from "@/content/pqc-region-geography";
import { getPqcLayerBucket, type PqcLayer } from "@/lib/pqc-explorer";

const WIDTH = 960;
const HEIGHT = 480;
const topology = worldAtlas as unknown as Topology<{
  countries: GeometryCollection;
}>;
const world = feature(topology, topology.objects.countries);
const projection = geoNaturalEarth1().fitExtent(
  [
    [12, 12],
    [WIDTH - 12, HEIGHT - 12],
  ],
  world,
);
const path = geoPath(projection);

interface PqcVectorMapProps {
  regions: PqcRegionRecord[];
  layer: PqcLayer;
  onLayerChange: (layer: PqcLayer) => void;
  selectedSlug: string | null;
  onSelect: (slug: string) => void;
}

function markerTone(readyPct: number): string {
  if (readyPct >= 60) return "fill-chart-2";
  if (readyPct >= 40) return "fill-primary";
  return "fill-chart-3";
}

export function PqcVectorMap({
  regions,
  layer,
  onLayerChange,
  selectedSlug,
  onSelect,
}: PqcVectorMapProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const zoomRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const [transform, setTransform] = useState<ZoomTransform>(zoomIdentity);
  const selectedRegion = selectedSlug
    ? regions.find((region) => region.slug === selectedSlug)
    : undefined;
  const selectedBucket = selectedRegion
    ? getPqcLayerBucket(selectedRegion, layer)
    : null;

  const mappedRegions = useMemo(
    () =>
      regions.flatMap((region) => {
        const geography = getPqcRegionGeography(region.slug);
        const bucket = getPqcLayerBucket(region, layer);
        return geography && bucket ? [{ region, geography, bucket }] : [];
      }),
    [regions, layer],
  );

  const clusterIndex = useMemo(() => {
    const points = mappedRegions.map(({ region, geography }) => ({
      type: "Feature" as const,
      properties: { slug: region.slug },
      geometry: {
        type: "Point" as const,
        coordinates: [geography.longitude, geography.latitude],
      },
    }));
    return new Supercluster<{ slug: string }>({
      radius: 44,
      maxZoom: 12,
      minPoints: 3,
    }).load(points);
  }, [mappedRegions]);

  const clusterZoom = Math.min(
    12,
    Math.max(2, Math.round(2 + Math.log2(transform.k) * 2)),
  );
  const clusters = useMemo(
    () => clusterIndex.getClusters([-180, -85, 180, 85], clusterZoom),
    [clusterIndex, clusterZoom],
  );

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const behavior = zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 8])
      .translateExtent([
        [0, 0],
        [WIDTH, HEIGHT],
      ])
      .on("zoom", (event) => setTransform(event.transform as ZoomTransform));
    zoomRef.current = behavior;
    select(svg).call(behavior);
    return () => {
      select(svg).on(".zoom", null);
      zoomRef.current = null;
    };
  }, []);

  const focusPoint = useCallback(
    (longitude: number, latitude: number, scale: number) => {
      const svg = svgRef.current;
      const behavior = zoomRef.current;
      const point = projection([longitude, latitude]);
      if (!svg || !behavior || !point) return;
      const next = zoomIdentity
        .translate(WIDTH / 2, HEIGHT / 2)
        .scale(Math.min(8, Math.max(1, scale)))
        .translate(-point[0], -point[1]);
      select(svg).call(behavior.transform, next);
    },
    [],
  );

  useEffect(() => {
    if (!selectedSlug) return;
    const geography = getPqcRegionGeography(selectedSlug);
    if (geography) focusPoint(geography.longitude, geography.latitude, 3);
  }, [selectedSlug, focusPoint]);

  const zoomBy = (factor: number) => {
    const svg = svgRef.current;
    if (svg && zoomRef.current)
      select(svg).call(zoomRef.current.scaleBy, factor);
  };

  const resetMap = () => {
    const svg = svgRef.current;
    if (svg && zoomRef.current)
      select(svg).call(zoomRef.current.transform, zoomIdentity);
  };

  const keyboardSelect = (
    event: React.KeyboardEvent<SVGGElement>,
    action: () => void,
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      action();
    }
  };

  return (
    <section
      className="mt-6 overflow-hidden rounded-xl border border-border/70 bg-card/20"
      aria-labelledby="region-map-heading"
    >
      <div className="flex flex-col gap-4 border-b border-border/60 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
            Geographic overview
          </p>
          <h2
            id="region-map-heading"
            className="mt-2 text-2xl font-semibold text-foreground"
          >
            Regional coverage map
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Select a marker for its latest result. Zoom or drag to explore;
            numbered markers combine nearby regions.
          </p>
        </div>
        <div
          className="inline-flex w-fit rounded-lg border border-border/70 bg-background p-1"
          role="group"
          aria-label="Map system type"
        >
          {(
            [
              ["homepages", "Public homepages"],
              ["operational", "Operational systems"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={layer === value}
              onClick={() => onLayerChange(value)}
              className={`rounded-md px-3 py-2 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm ${
                layer === value
                  ? "bg-secondary text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_270px]">
        <div className="relative min-w-0 overflow-hidden border-b border-border/60 bg-background/35 lg:border-b-0 lg:border-r">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            className="h-[280px] w-full cursor-grab touch-none select-none active:cursor-grabbing sm:h-[430px]"
            role="group"
            aria-labelledby="pqc-map-title pqc-map-description"
          >
            <title id="pqc-map-title">
              Published post-quantum readiness regions
            </title>
            <desc id="pqc-map-description">
              Interactive world map with clickable regional markers. Use the
              plus and minus buttons to zoom, or choose a region from the menu
              above.
            </desc>
            <g transform={transform.toString()} aria-hidden="true">
              {world.features.map((country, index) => (
                <path
                  key={String(country.id ?? index)}
                  d={path(country) ?? undefined}
                  className="fill-secondary/35 stroke-border/80"
                  strokeWidth={0.65}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>
            <g>
              {clusters.map((item) => {
                const longitude = item.geometry.coordinates[0];
                const latitude = item.geometry.coordinates[1];
                if (longitude === undefined || latitude === undefined)
                  return null;
                const point = projection([longitude, latitude]);
                if (!point) return null;
                const x = transform.applyX(point[0]);
                const y = transform.applyY(point[1]);
                if (x < -40 || x > WIDTH + 40 || y < -40 || y > HEIGHT + 40)
                  return null;
                const properties = item.properties;

                if ("cluster" in properties && properties.cluster) {
                  const clusterId = properties.cluster_id;
                  const count = properties.point_count;
                  const action = () =>
                    focusPoint(longitude, latitude, transform.k * 2);
                  return (
                    <g
                      key={`cluster-${clusterId}`}
                      transform={`translate(${x},${y})`}
                      role="button"
                      tabIndex={0}
                      aria-label={`Zoom into ${count} nearby regions`}
                      onClick={action}
                      onKeyDown={(event) => keyboardSelect(event, action)}
                      className="group cursor-pointer focus:outline-none"
                    >
                      <circle
                        r={Math.min(24, 14 + Math.log2(count) * 2)}
                        className="fill-card stroke-primary group-focus-visible:stroke-foreground"
                        strokeWidth={2}
                      />
                      <circle
                        r={Math.min(24, 14 + Math.log2(count) * 2) + 5}
                        className="fill-transparent stroke-primary/25"
                      />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="pointer-events-none fill-foreground font-mono text-[11px] font-semibold"
                      >
                        {count}
                      </text>
                    </g>
                  );
                }

                const slug = properties.slug;
                const mapped = mappedRegions.find(
                  ({ region }) => region.slug === slug,
                );
                if (!mapped) return null;
                const isSelected = selectedSlug === slug;
                const action = () => onSelect(slug);
                return (
                  <g
                    key={slug}
                    transform={`translate(${x},${y})`}
                    role="button"
                    tabIndex={0}
                    aria-label={`Show ${mapped.region.displayNameEn}, ${mapped.bucket.hybrid_pqc_pct.toFixed(1)} percent PQC-ready`}
                    aria-pressed={isSelected}
                    onClick={action}
                    onKeyDown={(event) => keyboardSelect(event, action)}
                    className="group cursor-pointer focus:outline-none"
                  >
                    <circle r={18} className="fill-transparent" />
                    <circle
                      r={isSelected ? 11 : 8}
                      className={`${markerTone(mapped.bucket.hybrid_pqc_pct)} stroke-background group-focus-visible:stroke-foreground`}
                      strokeWidth={isSelected ? 4 : 2}
                    />
                    <circle
                      r={isSelected ? 3.5 : 2.5}
                      className="pointer-events-none fill-background"
                    />
                  </g>
                );
              })}
            </g>
          </svg>

          <div className="absolute right-3 top-3 flex gap-1 rounded-lg border border-border/70 bg-card/90 p-1 shadow-sm">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => zoomBy(1.6)}
              aria-label="Zoom map in"
            >
              <Plus aria-hidden />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => zoomBy(1 / 1.6)}
              aria-label="Zoom map out"
            >
              <Minus aria-hidden />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={resetMap}
              aria-label="Reset map view"
            >
              <Locate aria-hidden />
            </Button>
          </div>

          <div className="pointer-events-none absolute bottom-3 left-3 flex flex-wrap gap-x-3 gap-y-1 rounded-md border border-border/50 bg-card/90 px-3 py-2 text-[10px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-chart-2" />
              60%+ ready
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-primary" />
              40–59.9%
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-chart-3" />
              Under 40%
            </span>
          </div>
        </div>

        <aside className="flex min-h-56 flex-col p-5" aria-live="polite">
          {selectedRegion && selectedBucket ? (
            <>
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Selected region
              </p>
              <h3 className="mt-2 text-lg font-semibold text-foreground">
                {selectedRegion.displayNameEn}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {selectedRegion.country} ·{" "}
                {selectedRegion.samplingMetadata.geoCode}
              </p>
              <p className="mt-6 font-mono text-4xl font-medium tabular-nums text-chart-2">
                {selectedBucket.hybrid_pqc_pct.toFixed(1)}%
              </p>
              <p className="mt-1 text-sm text-foreground">
                PQC-ready{" "}
                {layer === "homepages" ? "homepages" : "operational systems"}
              </p>
              <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-border/60 pt-4 text-xs">
                <div>
                  <dt className="text-muted-foreground">Reachable</dt>
                  <dd className="mt-1 font-mono text-foreground">
                    {selectedBucket.reachable.toLocaleString("en-US")}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Sampled</dt>
                  <dd className="mt-1 font-mono text-foreground">
                    {selectedBucket.sampled.toLocaleString("en-US")}
                  </dd>
                </div>
              </dl>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="mt-auto w-full"
              >
                <Link
                  to="/pqc-index/$region"
                  params={{ region: selectedRegion.slug }}
                >
                  Full report <ArrowUpRight aria-hidden />
                </Link>
              </Button>
            </>
          ) : (
            <div className="my-auto">
              <Locate className="h-5 w-5 text-primary" aria-hidden />
              <h3 className="mt-3 text-sm font-semibold text-foreground">
                Select a regional marker
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                See readiness, sample size and the full regional report. Use the
                numbered clusters to zoom into nearby points.
              </p>
            </div>
          )}
        </aside>
      </div>

      <div className="flex flex-col gap-1 border-t border-border/60 px-4 py-3 text-[10px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>
          Markers are representative dataset points, not geographic measurement
          boundaries.
        </span>
        <a
          href="https://www.naturalearthdata.com/about/terms-of-use/"
          target="_blank"
          rel="noreferrer"
          className="w-fit rounded hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Map data: Natural Earth · public domain
        </a>
      </div>
    </section>
  );
}
