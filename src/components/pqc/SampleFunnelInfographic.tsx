import { observedWithoutPct } from "./report-copy";
import { ArrowRight, Building2, Globe, Server, Shuffle } from "lucide-react";
import {
  getRegionDisplayName,
  type PqcRegionRecord,
} from "@/content/pqc-index";
import { formatDecimalPct, type PqcLocale } from "@/lib/pqc-stats";

function fmtInt(n: number, locale: PqcLocale): string {
  const tag = locale === "sv" ? "sv-SE" : locale === "de" ? "de-DE" : "en-US";
  return new Intl.NumberFormat(tag).format(n);
}

const copy = {
  en: {
    heading: "How we selected the sample",
    subheading: (name: string) =>
      `The figures below describe the sample in ${name}. An organization can have several online services.`,
    stepLabel: (n: number) => `Step ${n}`,
    step1Title: "Verified organizations",
    step1Desc:
      "Organizations headquartered in the area from Overture Maps Places (Nov 2026) and BigPicture, excluding consumer retail/hospitality and national chains.",
    step2Title: "Random sample",
    step2TitleAgg: "Combined sample",
    step2Badge: (pct: number) => `${pct}% of eligible organizations`,
    step2Desc:
      "The sample covers at most 500 organizations and no more than 70% of those eligible.",
    step2DescAgg:
      "Each area contributes at most 500 organizations and no more than 70% of those eligible.",
    step3Title: "Public homepages tested",
    step3Badge: (reachPctStr: string, unreach: number) =>
      unreach > 0
        ? `${reachPctStr} responded · ${unreach} unreachable`
        : "100% responded",
    step3Desc: (withHybrid: number, reachable: number) =>
      `${withHybrid} of ${reachable} used hybrid ML-KEM`,
    step4Title: "Online services tested",
    step4Badge: (orgs: number, sampled: number, orgSharePct: number) =>
      `from ${orgs} of ${sampled} organizations (${orgSharePct}%)`,
    step4Desc:
      "These can include login pages, portals and webmail on the organization’s own domain.",
    mlkem: "ML-KEM",
    without: "without",
  },
  sv: {
    heading: "Så gjorde vi urvalet",
    subheading: (name: string) =>
      `Siffrorna nedan gäller urvalet i ${name}. En organisation kan ha flera digitala tjänster.`,
    stepLabel: (n: number) => `Steg ${n}`,
    step1Title: "Verifierade organisationer",
    step1Desc:
      "Organisationer med verifierat lokalt huvudkontor i området enligt Overture Maps Places (nov 2026) och BigPicture, utan rikskedjor eller konsumenthandel/restauranger.",
    step2Title: "Slumpmässigt urval",
    step2TitleAgg: "Samlat urval",
    step2Badge: (pct: number) => `${pct} % av organisationerna`,
    step2Desc:
      "Vi valde ut högst 500 organisationer och som mest 70 % av dem som uppfyllde kraven.",
    step2DescAgg:
      "Från varje område ingår högst 500 organisationer och som mest 70 % av dem som uppfyllde kraven.",
    step3Title: "Testade hemsidor",
    step3Badge: (reachPctStr: string, unreach: number) =>
      unreach > 0
        ? `${reachPctStr} svarade · ${unreach} gick inte att nå`
        : "100 % svarade",
    step3Desc: (withHybrid: number, reachable: number) =>
      `${withHybrid} av ${reachable} använde hybrid ML-KEM`,
    step4Title: "Testade digitala tjänster",
    step4Badge: (orgs: number, sampled: number, orgSharePct: number) =>
      `hos ${orgs} av ${sampled} organisationer (${orgSharePct} %)`,
    step4Desc:
      "Det kan till exempel vara inloggningssidor, portaler och webbmejl på organisationens egen domän.",
    mlkem: "ML-KEM",
    without: "utan",
  },
  de: {
    heading: "So wurde die Stichprobe ausgewählt",
    subheading: (name: string) =>
      `Die folgenden Zahlen beziehen sich auf die Stichprobe für ${name}. Eine Organisation kann mehrere Onlinedienste anbieten.`,
    stepLabel: (n: number) => `Schritt ${n}`,
    step1Title: "Verifizierte Organisationen",
    step1Desc:
      "Organisationen mit verifiziertem Hauptsitz in der Region laut Overture Maps Places (Nov. 2026) und BigPicture, ohne überregionale Ketten oder Gastronomie/Einzelhandel.",
    step2Title: "Zufallsstichprobe",
    step2TitleAgg: "Gemeinsame Stichprobe",
    step2Badge: (pct: number) => `${pct} % der Organisationen`,
    step2Desc:
      "Die Stichprobe umfasst höchstens 500 Organisationen und maximal 70 % aller infrage kommenden Organisationen.",
    step2DescAgg:
      "Pro Teilregion wurden höchstens 500 Organisationen und maximal 70 % der infrage kommenden Organisationen ausgewählt.",
    step3Title: "Getestete Startseiten",
    step3Badge: (reachPctStr: string, unreach: number) =>
      unreach > 0
        ? `${reachPctStr} erreichbar · ${unreach} nicht erreichbar`
        : "100 % erreichbar",
    step3Desc: (withHybrid: number, reachable: number) =>
      `${withHybrid} von ${reachable} nutzten hybrides ML-KEM`,
    step4Title: "Getestete Onlinedienste",
    step4Badge: (orgs: number, sampled: number, orgSharePct: number) =>
      `bei ${orgs} von ${sampled} Organisationen (${orgSharePct} %)`,
    step4Desc:
      "Dazu können Anmeldeseiten, Portale und Webmail unter der eigenen Domain der Organisation gehören.",
    mlkem: "ML-KEM",
    without: "ohne",
  },
} as const;

function MiniSplitBar({
  hybridPct,
  withoutPct,
  locale,
}: {
  hybridPct: number;
  withoutPct: number;
  locale: PqcLocale;
}) {
  const ui = copy[locale];
  const clampedHybrid = Math.max(0, Math.min(100, hybridPct));
  const clampedWithout = Math.max(0, Math.min(100, withoutPct));
  return (
    <div className="mt-2.5">
      <div
        aria-hidden="true"
        className="flex h-2 w-full overflow-hidden rounded-full bg-secondary"
      >
        <div
          className="h-full bg-foreground/75"
          style={{ width: `${clampedHybrid}%` }}
        />
        <div
          className="h-full bg-primary"
          style={{ width: `${clampedWithout}%` }}
        />
      </div>
      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 font-mono text-[11px] tabular-nums text-muted-foreground">
        <span className="whitespace-nowrap">
          {formatDecimalPct(hybridPct, locale)} {ui.mlkem}
        </span>
        <span className="whitespace-nowrap font-semibold text-primary">
          {formatDecimalPct(withoutPct, locale)} {ui.without}
        </span>
      </div>
    </div>
  );
}

export function SampleFunnelInfographic({
  region,
  locale,
}: {
  region: PqcRegionRecord;
  locale: PqcLocale;
}) {
  const ui = copy[locale];
  const hp = region.summary;
  const op = region.operationalSummary;
  const sm = region.samplingMetadata;
  const name = getRegionDisplayName(region, locale);

  const frameN = sm.frameSizeN > 0 ? sm.frameSizeN : sm.sampledN;
  const sampledN = sm.sampledN;
  const isAggregatedRollup =
    region.geoLevel === "country" ||
    region.geoLevel === "nuts1" ||
    region.geoLevel === "nuts2" ||
    sampledN > 500;
  const sampledSharePct = Math.max(
    1,
    Math.min(70, Math.round((100 * sampledN) / Math.max(1, frameN))),
  );
  const reachPct =
    Math.round((1000 * hp.reachable) / Math.max(1, hp.sampled)) / 10;
  const reachPctStr = formatDecimalPct(reachPct, locale);
  const orgOpsCount = op?.orgs_with_operational ?? 0;
  const orgOpsSharePct = Math.round(
    (100 * orgOpsCount) / Math.max(1, sampledN),
  );

  return (
    <figure
      aria-labelledby="sample-funnel-heading"
      className="mt-7 border-t border-border pt-6"
    >
      <figcaption className="mb-4">
        <h3
          id="sample-funnel-heading"
          className="font-display text-base font-semibold text-foreground sm:text-lg"
        >
          {ui.heading}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          {ui.subheading(name)}
        </p>
      </figcaption>

      <ol
        role="list"
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {/* Step 1: Verified regional frame */}
        <li className="relative flex flex-col gap-3 rounded-lg border border-border/80 bg-background/60 p-4">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Building2
                  size={14}
                  className="text-primary"
                  aria-hidden="true"
                />
                {ui.stepLabel(1)}
              </span>
              <ArrowRight
                size={14}
                className="hidden text-muted-foreground/60 lg:block"
                aria-hidden="true"
              />
            </div>
            <p className="mt-2 font-display text-2xl font-semibold tabular-nums text-foreground sm:text-3xl">
              {fmtInt(frameN, locale)}
            </p>
            <p className="mt-0.5 text-sm font-medium text-foreground">
              {ui.step1Title}
            </p>
          </div>
          <div className="mt-3">
            <div
              aria-hidden="true"
              className="h-2 w-full rounded-full bg-secondary"
            />
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {ui.step1Desc}
            </p>
          </div>
        </li>

        {/* Step 2: Strict partial random sample */}
        <li className="relative flex flex-col gap-3 rounded-lg border border-border/80 bg-background/60 p-4">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Shuffle
                  size={14}
                  className="text-primary"
                  aria-hidden="true"
                />
                {ui.stepLabel(2)}
              </span>
              <ArrowRight
                size={14}
                className="hidden text-muted-foreground/60 lg:block"
                aria-hidden="true"
              />
            </div>
            <p className="mt-2 font-display text-2xl font-semibold tabular-nums text-foreground sm:text-3xl">
              {fmtInt(sampledN, locale)}
            </p>
            <p className="mt-0.5 text-sm font-medium text-foreground">
              {isAggregatedRollup ? ui.step2TitleAgg : ui.step2Title}
            </p>
            <p className="mt-1 font-mono text-[11px] tabular-nums text-primary">
              {ui.step2Badge(sampledSharePct)}
            </p>
          </div>
          <div className="mt-3">
            <div
              aria-hidden="true"
              className="flex h-2 w-full overflow-hidden rounded-full bg-secondary"
            >
              <div
                className="h-full bg-primary/70"
                style={{ width: `${Math.max(6, sampledSharePct)}%` }}
              />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {isAggregatedRollup ? ui.step2DescAgg : ui.step2Desc}
            </p>
          </div>
        </li>

        {/* Step 3: Public homepages reached */}
        <li className="relative flex flex-col gap-3 rounded-lg border border-border/80 bg-background/60 p-4">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Globe size={14} className="text-primary" aria-hidden="true" />
                {ui.stepLabel(3)}
              </span>
              {op && (
                <ArrowRight
                  size={14}
                  className="hidden text-muted-foreground/60 lg:block"
                  aria-hidden="true"
                />
              )}
            </div>
            <p className="mt-2 font-display text-2xl font-semibold tabular-nums text-foreground sm:text-3xl">
              {fmtInt(hp.reachable, locale)}
            </p>
            <p className="mt-0.5 text-sm font-medium text-foreground">
              {ui.step3Title}
            </p>
            <p className="mt-1 font-mono text-[11px] tabular-nums text-muted-foreground">
              {ui.step3Badge(reachPctStr, hp.unreachable)}
            </p>
          </div>
          <div>
            <MiniSplitBar
              hybridPct={hp.reachable ? 100 - observedWithoutPct(hp) : 0}
              withoutPct={observedWithoutPct(hp)}
              locale={locale}
            />
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {ui.step3Desc(hp.hybrid_pqc, hp.reachable)}
            </p>
          </div>
        </li>

        {/* Step 4: Self-hosted operational services */}
        {op && (
          <li className="relative flex flex-col gap-3 rounded-lg border border-primary/40 bg-primary/5 p-4">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-mono uppercase tracking-wider text-primary">
                <span className="inline-flex items-center gap-1.5">
                  <Server size={14} aria-hidden="true" />
                  {ui.stepLabel(4)}
                </span>
              </div>
              <p className="mt-2 font-display text-2xl font-semibold tabular-nums text-foreground sm:text-3xl">
                {fmtInt(op.reachable, locale)}
              </p>
              <p className="mt-0.5 text-sm font-medium text-foreground">
                {ui.step4Title}
              </p>
              <p className="mt-1 font-mono text-[11px] tabular-nums text-primary">
                {ui.step4Badge(orgOpsCount, sampledN, orgOpsSharePct)}
              </p>
            </div>
            <div>
              <MiniSplitBar
                hybridPct={op.reachable ? 100 - observedWithoutPct(op) : 0}
                withoutPct={observedWithoutPct(op)}
                locale={locale}
              />
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {ui.step4Desc}
              </p>
            </div>
          </li>
        )}
      </ol>
    </figure>
  );
}
