import { useCallback, useState } from "react";
import type { PqcRegionRecord } from "@/content/pqc-index";
import type { PqcLayer } from "@/lib/pqc-explorer";
import { PqcIndexExplorer } from "@/components/pqc/PqcIndexExplorer";
import { PqcVectorMap } from "@/components/pqc/PqcVectorMap";
import { VisitorRegionCard } from "@/components/pqc/VisitorRegionCard";

export function PqcRegionalOverview({
  regions,
}: {
  regions: PqcRegionRecord[];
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
      />
      <PqcVectorMap
        regions={regions}
        layer={layer}
        onLayerChange={setLayer}
        selectedSlug={selectedSlug}
        onSelect={selectRegion}
      />
      <PqcIndexExplorer
        regions={regions}
        layer={layer}
        onLayerChange={setLayer}
      />
    </>
  );
}
