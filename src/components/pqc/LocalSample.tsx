import { useState } from "react";
import {
  getRegionDisplayName,
  type PqcRegionRecord,
} from "@/content/pqc-index";
import {
  OP_CATEGORY_LABELS,
  REGIONAL_UI_COPY,
  type PqcLocale,
} from "@/lib/pqc-stats";
import {
  reportCopy,
  sectorLabel,
  tierLabel,
  usesCuratedDomains,
  usesBigPicture,
  observedWithoutHybrid,
} from "./report-copy";

const labels = {
  en: {
    title: "The local sample",
    sector: "Industry",
    tier: "Organization type",
    service: "Service type",
    sampled: "Sampled",
    sites: "Homepages",
    services: "Services",
    reachable: "Tested",
    with: "With hybrid",
    without: "Without hybrid",
    total: "Total",
    scope: (n: number, name: string, sites: number, curated: boolean) =>
      `Talva Research sampled ${n} ${curated ? "domains" : "records"} for ${name}. We reached ${sites} public homepages`,
    additional: (n: number, orgs: number, curated: boolean) =>
      ` and tested ${n} online services linked to ${orgs} ${curated ? "domains" : "records"}`,
    missing: (n: number) =>
      `Of the sampled homepages, ${n} ${n === 1 ? "was" : "were"} unreachable.`,
    guide:
      "Each fraction shows systems without hybrid ML-KEM out of those reached. One entry can have several services.",
    caution:
      "Small groups can vary widely. These counts describe the sample only.",
  },
  sv: {
    title: "Det lokala urvalet",
    sector: "Bransch",
    tier: "Organisationstyp",
    service: "Tjänstetyp",
    sampled: "I urvalet",
    sites: "Startsidor",
    services: "Tjänster",
    reachable: "Testade",
    with: "Med hybrid",
    without: "Utan hybrid",
    total: "Totalt",
    scope: (n: number, name: string, sites: number, curated: boolean) =>
      `Talva Research valde ut ${n} ${curated ? "domäner" : "poster"} för ${name}. Vi nådde ${sites} publika startsidor`,
    additional: (n: number, orgs: number, curated: boolean) =>
      ` och testade ${n} onlinetjänster kopplade till ${orgs} ${curated ? "domäner" : "poster"}`,
    missing: (n: number) =>
      `Vi kunde inte nå ${n} ${n === 1 ? "startsida" : "startsidor"} i urvalet.`,
    guide:
      "Andelarna visar hur många av de nåbara systemen som saknade hybridnyckelutbyte med ML-KEM. En post kan omfatta flera tjänster.",
    caution:
      "Små grupper kan ge stora skillnader. Siffrorna gäller bara urvalet.",
  },
  de: {
    title: "Die lokale Stichprobe",
    sector: "Branche",
    tier: "Organisationstyp",
    service: "Dienstart",
    sampled: "Ausgewählt",
    sites: "Startseiten",
    services: "Dienste",
    reachable: "Getestet",
    with: "Mit Hybrid",
    without: "Ohne Hybrid",
    total: "Gesamt",
    scope: (n: number, name: string, sites: number, curated: boolean) =>
      `Talva Research wählte ${n} ${curated ? "Domains" : "Einträge"} für ${name} aus. Wir erreichten ${sites} öffentliche Startseiten`,
    additional: (n: number, orgs: number, curated: boolean) =>
      ` und testeten ${n} Onlinedienste von ${orgs} ${curated ? "Domains" : "Einträgen"}`,
    missing: (n: number) =>
      `${n} ${n === 1 ? "Startseite war" : "Startseiten waren"} nicht erreichbar.`,
    guide:
      "Die Zahlen zeigen, wie viele der erreichbaren Systeme kein hybrides ML-KEM nutzten. Ein Eintrag kann mehrere Dienste umfassen.",
    caution:
      "Kleine Gruppen können große Unterschiede zeigen. Die Zahlen gelten nur für die Stichprobe.",
  },
};

type Group = "sector" | "tier" | "service";

export function LocalSample({
  region,
  locale,
}: {
  region: PqcRegionRecord;
  locale: PqcLocale;
}) {
  const ui = labels[locale];
  const copy = reportCopy[locale];
  const curated = usesCuratedDomains(region);
  const op = region.operationalSummary;
  const groups: Group[] = [];
  if (region.sectors.length) groups.push("sector");
  if (region.tiers.length) groups.push("tier");
  if (op && region.operationalCategories.length) groups.push("service");
  const [active, setActive] = useState(groups[0]);
  if (!active) return null;

  const sampleSize = region.samplingMetadata.sampledN;
  const segments = active === "tier" ? region.tiers : region.sectors;
  const note =
    active === "tier"
      ? curated
        ? copy.curatedGroups
        : REGIONAL_UI_COPY[locale].tierSectionDesc
      : active === "sector" &&
          region.sectors.some(
            (row) => row.sector === "Higher Education & Research",
          )
        ? usesBigPicture(region)
          ? copy.education
          : copy.curatedEducation
        : null;
  const serviceView = active === "service";
  const columns = serviceView
    ? [ui.reachable, ui.with, ui.without]
    : [ui.sampled, ui.sites, ...(op ? [ui.services] : [])];
  const rows: { name: string; counts: (number | string)[] }[] = serviceView
    ? region.operationalCategories.map((row) => ({
        name: OP_CATEGORY_LABELS[locale][row.category] ?? row.category,
        counts: [row.reachable, row.hybrid_pqc, row.reachable - row.hybrid_pqc],
      }))
    : segments.map((row) => ({
        name:
          "tier" in row
            ? tierLabel(region, row.tier, locale)
            : sectorLabel(region, row.sector, locale),
        counts: [
          row.sampled,
          observedWithoutHybrid(row, locale),
          ...(op ? [observedWithoutHybrid(row.operational, locale)] : []),
        ],
      }));
  rows.push({
    name: ui.total,
    counts:
      serviceView && op
        ? [op.reachable, op.hybrid_pqc, op.reachable - op.hybrid_pqc]
        : [
            region.summary.sampled,
            observedWithoutHybrid(region.summary, locale),
            ...(op ? [observedWithoutHybrid(op, locale)] : []),
          ],
  });
  return (
    <section aria-labelledby="sample-heading" className="my-10">
      <h2 id="sample-heading" className="text-2xl font-semibold">
        {ui.title}
      </h2>
      <p className="mt-3 max-w-[70ch] text-lg leading-relaxed text-muted-foreground">
        {ui.scope(
          sampleSize,
          getRegionDisplayName(region, locale),
          region.summary.reachable,
          curated,
        )}
        {op && ui.additional(op.reachable, op.orgs_with_operational, curated)}.{" "}
        {region.summary.unreachable > 0 &&
          ui.missing(region.summary.unreachable)}
      </p>
      {groups.length > 1 && (
        <div
          role="group"
          aria-labelledby="sample-heading"
          className="mt-5 flex flex-wrap gap-x-5 gap-y-1 border-b border-border"
        >
          {groups.map((key) => (
            <button
              type="button"
              key={key}
              aria-pressed={key === active}
              aria-controls="sample-results"
              onClick={() => setActive(key)}
              className="border-b-2 border-transparent py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary aria-pressed:border-primary aria-pressed:text-primary"
            >
              {ui[key]}
            </button>
          ))}
        </div>
      )}
      <div id="sample-results">
        <p
          id="sample-guide"
          className="my-4 text-sm leading-relaxed text-muted-foreground"
        >
          {serviceView ? ui.caution : ui.guide}
        </p>
        <table
          className="w-full text-left text-sm tabular-nums"
          aria-describedby="sample-guide"
        >
          <caption className="sr-only">
            {ui.title} · {ui[active]}
          </caption>
          <thead className="max-sm:sr-only">
            <tr className="text-muted-foreground">
              <th scope="col" className="pb-3 font-normal">
                {ui[active]}
              </th>
              {columns.map((col) => (
                <th
                  key={col}
                  scope="col"
                  className="max-w-36 pb-3 pl-3 text-right font-normal"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="border-y border-border/70 divide-y divide-border/70 max-sm:block">
            {rows.map((row) => (
              <tr
                key={row.name}
                style={{
                  gridTemplateColumns: op ? "1.15fr 1fr 1fr" : "1fr 1fr",
                }}
                className="last:font-semibold last:text-primary max-sm:grid max-sm:items-end max-sm:gap-2 max-sm:py-3"
              >
                <th scope="row" className="col-span-full font-medium sm:py-3">
                  {row.name}
                </th>
                {row.counts.map((count, i) => (
                  <td
                    key={columns[i]}
                    data-label={columns[i]}
                    className="text-right first-of-type:max-sm:text-left max-sm:before:block max-sm:before:mb-1 max-sm:before:text-xs max-sm:before:text-muted-foreground max-sm:before:content-[attr(data-label)] max-sm:[overflow-wrap:anywhere] sm:py-3 sm:pl-3"
                  >
                    {count}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {note && (
          <p className="mt-4 max-w-[75ch] text-sm leading-relaxed text-muted-foreground">
            {note}
          </p>
        )}
      </div>
    </section>
  );
}
