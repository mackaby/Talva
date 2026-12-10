import { useCallback, useState } from "react";
import type { PqcRegionRecord } from "@/content/pqc-index";
import type { PqcLayer } from "@/lib/pqc-explorer";
import { PqcIndexExplorer } from "@/components/pqc/PqcIndexExplorer";
import { PqcAreaMap } from "@/components/pqc/PqcAreaMap";
import type { RegionRequestPreset } from "@/components/pqc/RegionRequestPicker";
import { VisitorRegionCard } from "@/components/pqc/VisitorRegionCard";

export function PqcRegionalOverview({
  regions,
  onRequest,
}: {
  regions: PqcRegionRecord[];
  onRequest: (preset: RegionRequestPreset) => void;
}) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [layer, setLayer] = useState<PqcLayer>("homepages");
  const selectRegion = useCallback((slug: string) => setSelectedSlug(slug), []);

  return (
    <>
      <VisitorRegionCard
        regions={regions}
        layer={layer}
        selectedSlug={selectedSlug}
        onSelect={selectRegion}
        onRequest={() => onRequest({ countryCode: "SE", geoCode: "SE110", nonce: Date.now() })}
      />
      <PqcAreaMap regions={regions} onRequest={onRequest} />
      <PqcIndexExplorer
        regions={regions}
        layer={layer}
        onLayerChange={setLayer}
        onRequest={() => onRequest({ countryCode: "SE", geoCode: "SE110", nonce: Date.now() })}
      />
    </>
  );
}
