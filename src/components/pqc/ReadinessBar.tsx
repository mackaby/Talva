import {
  formatDecimalPct,
  REGIONAL_UI_COPY,
  type PqcLocale,
} from "@/lib/pqc-stats";

export function ReadinessLegend({ locale = "en" }: { locale?: PqcLocale }) {
  const copy = REGIONAL_UI_COPY[locale];
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-muted-foreground">
      <span className="inline-flex items-center gap-1.5">
        <span
          className="h-2 w-2 rounded-[2px] bg-[oklch(0.696_0.17_162.48)]"
          aria-hidden
        />
        {copy.legendHybrid}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span
          className="h-2 w-2 rounded-[2px] bg-[oklch(0.769_0.188_70.08)]"
          aria-hidden
        />
        {copy.legendClassical}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-[2px] bg-destructive" aria-hidden />
        {copy.legendLegacy}
      </span>
    </div>
  );
}

interface InlineStackedBarProps {
  locale?: PqcLocale;
  hybridPct: number;
  classicalPct: number;
  legacyPct: number;
  label: string;
  className?: string;
}

export function InlineStackedBar({
  locale,
  hybridPct,
  classicalPct,
  legacyPct,
  label,
  className = "h-2 w-full",
}: InlineStackedBarProps) {
  const copy = locale && REGIONAL_UI_COPY[locale];
  const h = Math.max(0, Math.min(100, hybridPct));
  const c = Math.max(0, Math.min(100 - h, classicalPct));
  const l = Math.max(0, Math.min(100 - h - c, legacyPct));

  return (
    <div
      className={`flex overflow-hidden rounded-[2px] bg-secondary ${className}`}
      role="img"
      aria-label={
        copy && locale
          ? `${label}: ${formatDecimalPct(h, locale)} ${copy.legendHybrid}, ${formatDecimalPct(c, locale)} ${copy.legendClassical}, ${formatDecimalPct(l, locale)} ${copy.legendLegacy}`
          : `${label}: ${h}% hybrid ML-KEM, ${c}% classical TLS 1.3, ${l}% legacy TLS`
      }
    >
      {h > 0 && (
        <span
          style={{ width: `${h}%` }}
          className="h-full bg-[oklch(0.696_0.17_162.48)]"
        />
      )}
      {c > 0 && (
        <span
          style={{ width: `${c}%` }}
          className="h-full bg-[oklch(0.769_0.188_70.08)]"
        />
      )}
      {l > 0 && (
        <span style={{ width: `${l}%` }} className="h-full bg-destructive" />
      )}
    </div>
  );
}
