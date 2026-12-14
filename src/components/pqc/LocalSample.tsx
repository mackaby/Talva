import { useState, useEffect, useRef } from "react";
import {
  getRegionDisplayName,
  type PqcRegionRecord,
  type PqcBucket,
} from "@/content/pqc-index";
import {
  OP_CATEGORY_LABELS,
  observedShares,
  formatDecimalPct,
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
import { InlineStackedBar, ReadinessLegend } from "./ReadinessBar";

const labels = {
  en: {
    title: "The local sample",
    sector: "Industry",
    tier: "Organization type",
    service: "Service type",
    sampled: "Sampled",
    reachable: "Tested",
    with: "With protection",
    hpWith: "Homepages with protection",
    hpWithout: "Homepages without protection",
    without: "Without protection",
    total: "Total (sampled organizations)",
    totalServices: "Total (online services)",
    scope: (n: number, name: string, sites: number, curated: boolean) =>
      `Talva Research sampled ${n} ${curated ? "domains" : "organizations"} for ${name}. We reached ${sites} public homepages`,
    additional: (n: number, orgs: number, curated: boolean) =>
      ` and tested ${n} online services linked to ${orgs} ${curated ? "domains" : "organizations"}`,
    missing: (n: number) =>
      `Of the sampled homepages, ${n} ${n === 1 ? "was" : "were"} unreachable.`,
    guide:
      "Homepages and online services are counted separately. One organization can have several services.",
    caution:
      "Small groups can vary widely. These counts describe the sample only.",
  },
  sv: {
    title: "Det lokala urvalet",
    sector: "Bransch",
    tier: "Organisationstyp",
    service: "Tjänstetyp",
    sampled: "I urvalet",
    reachable: "Testade",
    with: "Med skydd",
    hpWith: "Hemsidor med skydd",
    hpWithout: "Hemsidor utan skydd",
    without: "Utan skydd",
    total: "Totalt (organisationer i urvalet)",
    totalServices: "Totalt (digitala tjänster)",
    scope: (n: number, name: string, sites: number, curated: boolean) =>
      `Talva Research valde ut ${n} ${curated ? "domäner" : "organisationer"} i ${name}. Vi nådde ${sites} hemsidor`,
    additional: (n: number, orgs: number, curated: boolean) =>
      ` och testade ${n} digitala tjänster kopplade till ${orgs} ${curated ? "domäner" : "organisationer"}`,
    missing: (n: number) =>
      `Vi kunde inte nå ${n} ${n === 1 ? "hemsida" : "hemsidor"} i urvalet.`,
    guide:
      "Hemsidor och digitala tjänster räknas separat. En organisation kan erbjuda flera tjänster.",
    caution:
      "I små grupper kan ett enskilt resultat påverka andelen mycket. Siffrorna gäller bara urvalet.",
  },
  de: {
    title: "Die lokale Stichprobe",
    sector: "Branche",
    tier: "Organisationstyp",
    service: "Dienstart",
    sampled: "Ausgewählt",
    reachable: "Getestet",
    with: "Mit Schutz",
    hpWith: "Startseiten mit Schutz",
    hpWithout: "Startseiten ohne Schutz",
    without: "Ohne Schutz",
    total: "Gesamt (Organisationen)",
    totalServices: "Gesamt (Onlinedienste)",
    scope: (n: number, name: string, sites: number, curated: boolean) =>
      `Talva Research wählte ${n} ${curated ? "Domains" : "Organisationen"} für ${name} aus. Wir erreichten ${sites} öffentliche Startseiten`,
    additional: (n: number, orgs: number, curated: boolean) =>
      ` und testeten ${n} Onlinedienste von ${orgs} ${curated ? "Domains" : "Organisationen"}`,
    missing: (n: number) =>
      `${n} ${n === 1 ? "Startseite war" : "Startseiten waren"} nicht erreichbar.`,
    guide:
      "Startseiten und Onlinedienste werden getrennt gezählt. Eine Organisation kann mehrere Dienste anbieten.",
    caution:
      "In kleinen Gruppen können einzelne Ergebnisse den Anteil stark beeinflussen. Die Zahlen gelten nur für die Stichprobe.",
  },
};

const anchors = {
  sector: "sectors-heading",
  tier: "tiers-heading",
  service: "op-categories-heading",
};
type Group = keyof typeof anchors;

type SampleRow = {
  name: string;
  bucket: PqcBucket;
  services?: PqcBucket | null;
};

function WithoutHybrid({
  bucket,
  locale,
}: {
  bucket: PqcBucket | null | undefined;
  locale: PqcLocale;
}) {
  if (!bucket?.reachable) return <>—</>;
  return (
    <>
      <span className="font-semibold">
        {formatDecimalPct(observedShares(bucket).withoutPct, locale)}
      </span>
      <span className="block text-xs text-muted-foreground">
        {observedWithoutHybrid(bucket, locale)}
      </span>
    </>
  );
}

function SampleTable({
  rows,
  group,
  locale,
  hasServices,
}: {
  rows: SampleRow[];
  group: Group;
  locale: PqcLocale;
  hasServices: boolean;
}) {
  const ui = labels[locale];
  const serviceView = group === "service";
  const compare = hasServices && !serviceView;
  const columns = [
    serviceView ? ui.reachable : ui.sampled,
    serviceView ? ui.with : ui.hpWith,
    serviceView ? ui.without : ui.hpWithout,
  ];
  if (compare) columns.push(REGIONAL_UI_COPY[locale].colOpsNotReady);
  return (
    <table
      aria-labelledby={anchors[group]}
      className="mt-4 w-full text-left text-sm tabular-nums"
    >
      <thead className="max-md:sr-only">
        <tr className="text-xs text-muted-foreground">
          <th scope="col" className="pb-3 font-normal">
            {ui[group]}
          </th>
          {columns.map((col) => (
            <th
              key={col}
              scope="col"
              className="max-w-32 pb-3 pl-3 text-right font-normal"
            >
              {col}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="border-y border-border divide-y divide-border max-md:block">
        {rows.map(({ name, bucket, services }) => (
          <tr
            key={name}
            className="last:text-primary max-md:grid max-md:grid-cols-2 max-md:gap-x-3 max-md:gap-y-2 max-md:py-3"
          >
            <th
              scope="row"
              className="font-medium md:py-3 max-md:col-span-full"
            >
              {name}
            </th>
            <td className="md:pl-3 md:text-right max-md:col-span-full max-md:flex max-md:justify-between">
              <span className="text-muted-foreground md:hidden">
                {columns[0]}
              </span>
              {serviceView ? bucket.reachable : bucket.sampled}
            </td>
            <td className="text-right md:w-44 md:pl-4 max-md:col-span-full">
              <div className="mb-1.5 flex justify-between gap-2 md:justify-end">
                <span className="text-muted-foreground md:hidden">
                  {columns[1]}
                </span>
                <span>
                  {bucket.reachable ? (
                    <>
                      <span className="font-semibold">
                        {formatDecimalPct(
                          observedShares(bucket).hybridPct,
                          locale,
                        )}
                      </span>{" "}
                      <span className="text-xs text-muted-foreground">
                        ({bucket.hybrid_pqc} {reportCopy[locale].of}{" "}
                        {bucket.reachable})
                      </span>
                    </>
                  ) : (
                    "—"
                  )}
                </span>
              </div>
              <InlineStackedBar
                label={name}
                locale={locale}
                {...observedShares(bucket)}
              />
              {bucket.reachable > 0 && (
                <div className="mt-1 flex flex-wrap justify-end gap-x-1 whitespace-nowrap text-[11px] text-muted-foreground">
                  <span>
                    TLS 1.3{" "}
                    {formatDecimalPct(
                      observedShares(bucket).classicalPct,
                      locale,
                    )}
                  </span>
                  <span>·</span>
                  <span>
                    ≤1.2{" "}
                    {formatDecimalPct(observedShares(bucket).legacyPct, locale)}
                  </span>
                </div>
              )}
            </td>
            <td
              className={
                compare
                  ? "md:pl-3 md:text-right"
                  : "max-md:col-span-full md:pl-3 text-right"
              }
            >
              <span
                className={
                  compare
                    ? "mb-1 block text-xs text-muted-foreground md:hidden"
                    : "float-left text-muted-foreground md:hidden"
                }
              >
                {columns[2]}
              </span>
              <WithoutHybrid bucket={bucket} locale={locale} />
            </td>
            {compare && (
              <td className="text-right md:pl-3">
                <span className="mb-1 block text-xs text-muted-foreground md:hidden">
                  {columns[3]}
                </span>
                <WithoutHybrid bucket={services} locale={locale} />
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function LocalSample({
  region,
  locale,
}: {
  region: PqcRegionRecord;
  locale: PqcLocale;
}) {
  const ui = labels[locale];
  const copy = reportCopy[locale];
  const titles = REGIONAL_UI_COPY[locale];
  const curated = usesCuratedDomains(region);
  const op = region.operationalSummary;
  const groups: {
    key: Group;
    title: string;
    rows: SampleRow[];
    note?: string | undefined;
  }[] = [];
  // Service type leads: it is the default tab and sits leftmost in the tab bar.
  if (op)
    groups.push({
      key: "service",
      title: titles.opCategoriesTitle,
      rows: region.operationalCategories.map((row) => ({
        name: OP_CATEGORY_LABELS[locale][row.category] ?? row.category,
        bucket: row,
      })),
      note: ui.caution,
    });
  if (region.sectors.length)
    groups.push({
      key: "sector",
      title: titles.sectorsTitle,
      rows: region.sectors.map((row) => ({
        name: sectorLabel(region, row.sector, locale),
        bucket: row,
        services: row.operational,
      })),
      note: region.sectors.some(
        (row) => row.sector === "Higher Education & Research",
      )
        ? usesBigPicture(region)
          ? copy.education
          : copy.curatedEducation
        : undefined,
    });
  if (region.tiers.length)
    groups.push({
      key: "tier",
      title: titles.tierSectionTitle,
      rows: region.tiers.map((row) => ({
        name: tierLabel(region, row.tier, locale),
        bucket: row,
        services: row.operational,
      })),
      note: curated ? copy.curatedGroups : titles.tierSectionDesc,
    });
  const [active, setActive] = useState(groups[0]?.key);
  const controls = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function reveal() {
      const id = window.location.hash.slice(1);
      const group = (Object.keys(anchors) as Group[]).find(
        (key) => anchors[key] === id,
      );
      if (group && document.getElementById(id)) {
        setActive(group);
        controls.current?.scrollIntoView();
      }
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  if (!active) return null;
  return (
    <section
      aria-labelledby="sample-heading"
      className="mt-6 border-t border-border pt-5"
    >
      <h2 id="sample-heading" className="sr-only">
        {ui.title}
      </h2>
      <div
        ref={controls}
        role="group"
        aria-labelledby="sample-heading"
        className="flex scroll-mt-6 flex-wrap gap-x-2 border-b border-border text-[13px] min-[360px]:gap-x-4 min-[360px]:text-sm sm:gap-x-7 print:hidden [@media(scripting:none)]:hidden"
      >
        {groups.map(({ key }) => (
          <button
            type="button"
            key={key}
            aria-pressed={key === active}
            aria-controls={key + "-results"}
            onClick={() => setActive(key)}
            className="border-b-2 border-transparent py-2.5 font-medium text-muted-foreground hover:text-foreground aria-pressed:border-primary aria-pressed:text-primary"
          >
            {ui[key]}
          </button>
        ))}
      </div>
      <div id="sample-results">
        {groups.map(({ key, title, rows, note }) => {
          const hidden = region.samplingMetadata.suppressedBreakdowns;
          const withheld =
            key === "service"
              ? hidden?.operationalCategories
              : (key === "tier" ? hidden?.tiers : hidden?.sectors) ||
                (op && rows.some((row) => row.services === null));
          const min = region.samplingMetadata.minSubgroupCellN ?? 15;
          const total = {
            name: key === "service" ? ui.totalServices : ui.total,
            bucket: key === "service" && op ? op : region.summary,
            services: op,
          };
          return (
            <div
              key={key}
              id={key + "-results"}
              data-breakdown={key}
              data-active={key === active}
              className="pt-5 [@media_screen_and_(scripting:enabled)]:data-[active=false]:hidden"
            >
              <h3 id={anchors[key]} className="mb-3 text-lg font-semibold">
                {title}
              </h3>
              <ReadinessLegend locale={locale} />
              <SampleTable
                rows={[...rows, total]}
                group={key}
                locale={locale}
                hasServices={!!op}
              />
              {!!withheld && (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {locale === "sv"
                    ? `Delgrupper med färre än ${min} nåbara enheter redovisas inte separat av anonymitetsskäl. De ingår i totalsiffran. Därför kan summan av raderna vara lägre än totalen.`
                    : locale === "de"
                      ? `Gruppen mit weniger als ${min} erreichbaren Einheiten bleiben zum Schutz der Anonymität ausgeblendet. Sie sind in der Gesamtsumme enthalten. Die sichtbaren Zeilen können daher eine kleinere Summe ergeben.`
                      : `Groups with fewer than ${min} reachable items are hidden for privacy. They are included in the total, so the visible rows can add up to less than the total.`}
                </p>
              )}
              {note && (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {note}
                </p>
              )}
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {ui.scope(
          region.samplingMetadata.sampledN,
          getRegionDisplayName(region, locale),
          region.summary.reachable,
          curated,
        )}
        {op && ui.additional(op.reachable, op.orgs_with_operational, curated)}.{" "}
        {region.summary.unreachable > 0 &&
          ui.missing(region.summary.unreachable)}{" "}
        {op && ui.guide}
      </p>
    </section>
  );
}
