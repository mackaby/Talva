import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, LocateFixed, MapPin } from "lucide-react";
import type { PqcRegionRecord } from "@/content/pqc-index";
import { getPqcLayerBucket, type PqcLayer } from "@/lib/pqc-explorer";
import { getPqcVisitorRegion } from "@/lib/pqc-visitor.functions";
import type { PqcVisitorRegionResult } from "@/lib/pqc-visitor";

interface VisitorRegionCardProps {
  regions: PqcRegionRecord[];
  layer: PqcLayer;
  selectedSlug: string | null;
  onSelect: (slug: string) => void;
  onRequest: () => void;
}

export function VisitorRegionCard({
  regions,
  layer,
  selectedSlug,
  onSelect,
  onRequest,
}: VisitorRegionCardProps) {
  const [result, setResult] = useState<PqcVisitorRegionResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [manuallySelected, setManuallySelected] = useState(false);
  const manualSelection = useRef(false);

  useEffect(() => {
    let active = true;
    void getPqcVisitorRegion()
      .then((location) => {
        if (!active) return;
        setResult(location);
        if (location.regionSlug && !manualSelection.current)
          onSelect(location.regionSlug);
      })
      .catch(() => {
        if (active) {
          setResult({
            status: "unavailable",
            place: null,
            countryCode: null,
            regionSlug: null,
            matchBasis: null,
          });
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [onSelect]);

  const matchedRegion = result?.regionSlug
    ? regions.find((region) => region.slug === result.regionSlug)
    : undefined;
  const selectedRegion = selectedSlug
    ? regions.find((region) => region.slug === selectedSlug)
    : matchedRegion;
  const bucket = selectedRegion
    ? getPqcLayerBucket(selectedRegion, layer)
    : null;
  const visitorPlace = result?.place ?? null;

  const selectRegion = (slug: string) => {
    manualSelection.current = true;
    setManuallySelected(true);
    onSelect(slug);
  };

  return (
    <section
      className="mt-8 overflow-hidden rounded-xl border border-primary/30 bg-primary/5"
      aria-labelledby="visitor-region-heading"
    >
      <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(230px,0.85fr)_minmax(220px,0.65fr)]">
        <div className="p-5 sm:p-6">
          <div className="flex items-center gap-2 text-primary">
            <LocateFixed className="h-4 w-4" aria-hidden />
            <p className="font-mono text-[11px] uppercase tracking-[0.16em]">
              Your regional snapshot
            </p>
          </div>
          <h2
            id="visitor-region-heading"
            className="mt-3 text-xl font-semibold text-foreground"
          >
            {loading
              ? "Finding your nearest published report…"
              : selectedRegion
                ? selectedRegion.displayNameEn
                : visitorPlace
                  ? `No published report for ${visitorPlace} yet`
                  : "Choose a region to explore"}
          </h2>
          <p
            className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground"
            aria-live="polite"
          >
            {loading
              ? "We use approximate network location, never GPS or a precise device location."
              : manuallySelected
                ? "Manually selected. Use the menu to compare any published region."
                : selectedRegion && result?.matchBasis === "region"
                  ? `Matched to your approximate location${visitorPlace ? `: ${visitorPlace}` : ""}.`
                  : selectedRegion && result?.matchBasis === "nearest"
                    ? `Closest published dataset${visitorPlace ? ` to ${visitorPlace}` : ""}.`
                    : selectedRegion
                      ? `Published coverage is available${visitorPlace ? ` for ${visitorPlace}` : " for your location"}.`
                      : visitorPlace
                        ? "Choose another published region below, or request coverage for your area."
                        : "Your network location could not be determined. Choose any published region instead."}
          </p>
          {!selectedRegion && !loading && (
            <button
              type="button"
              onClick={onRequest}
              className="mt-4 inline-flex items-center gap-1.5 rounded text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Request your region{" "}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </button>
          )}
        </div>

        <div className="border-t border-border/60 p-5 sm:p-6 lg:border-l lg:border-t-0">
          {selectedRegion && bucket ? (
            <>
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {layer === "homepages"
                  ? "Public homepages"
                  : "Operational systems"}
              </p>
              <p className="mt-2 font-mono text-4xl font-medium tabular-nums text-chart-2">
                {bucket.hybrid_pqc_pct.toFixed(1)}%
              </p>
              <p className="mt-1 text-sm text-foreground">PQC-ready</p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {bucket.hybrid_pqc.toLocaleString("en-US")} of{" "}
                {bucket.reachable.toLocaleString("en-US")} reachable systems
              </p>
              <Link
                to="/pqc-index/$region"
                params={{ region: selectedRegion.slug }}
                className="mt-4 inline-flex items-center gap-1.5 rounded text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Open regional report{" "}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </>
          ) : (
            <div className="flex h-full min-h-28 items-center gap-3 text-sm text-muted-foreground">
              <MapPin className="h-5 w-5 shrink-0 text-primary" aria-hidden />
              <p>Regional readiness and sample size will appear here.</p>
            </div>
          )}
        </div>

        <div className="border-t border-border/60 p-5 sm:p-6 lg:border-l lg:border-t-0">
          <label
            htmlFor="visitor-region-select"
            className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
          >
            Explore another region
          </label>
          <select
            id="visitor-region-select"
            value={selectedRegion?.slug ?? ""}
            onChange={(event) => selectRegion(event.target.value)}
            className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-ring"
          >
            <option value="" disabled>
              Select a published region
            </option>
            {regions
              .slice()
              .sort((a, b) => a.displayNameEn.localeCompare(b.displayNameEn))
              .map((region) => (
                <option key={region.slug} value={region.slug}>
                  {region.displayNameEn}
                </option>
              ))}
          </select>
          <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
            Approximate network location only. No GPS or precise device location
            is used.
          </p>
        </div>
      </div>
    </section>
  );
}
