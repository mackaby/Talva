import {
  getRegionDisplayName,
  type PqcRegionRecord,
} from "@/content/pqc-index";
import {
  formatReleaseDate,
  isWeightedResult,
  PQC_PUBLISHER_CREDIT,
  pqcReleaseUrl,
  type PqcReleaseRecord,
} from "@/lib/pqc-release";
import { formatDecimalPct, type PqcLocale } from "@/lib/pqc-stats";
import { observedWithoutHybrid, reportCopy } from "./report-copy";

export function reportRows(region: PqcRegionRecord, locale: PqcLocale) {
  const ui = reportCopy[locale];
  const rows = [
    {
      label: ui.homepages,
      bucket: region.summary,
      weighted: isWeightedResult(region, false),
    },
  ];
  if (region.operationalSummary)
    rows.unshift({
      label: ui.services,
      bucket: region.operationalSummary,
      weighted: isWeightedResult(region, true),
    });
  return rows;
}

function xml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/** Self-contained, light-background press graphic. The visible address survives printing. */
export function reportChart(release: PqcReleaseRecord, locale: PqcLocale) {
  const { region } = release;
  const ui = reportCopy[locale];
  const url = xml(pqcReleaseUrl(release, locale));
  const rows = reportRows(region, locale);
  const height = 329 + rows.length * 126;
  const name = xml(getRegionDisplayName(region, locale));
  const sample =
    region.samplingMetadata.samplingMethod === "exploratory_snapshot"
      ? ui.exploratory
      : ui.probability;
  const bars = rows
    .map(({ bucket, label, weighted }, i) => {
      const pct = bucket.not_pqc_ready_pct;
      return `<g transform="translate(48 ${196 + i * 126})">
      <text font-size="26" font-weight="bold">${xml(label)}<tspan dx="18" font-size="22" font-weight="normal" fill="#45576d">${observedWithoutHybrid(bucket, locale)} ${ui.inSample}</tspan></text>
      <text x="904" text-anchor="end" font-size="34" font-weight="bold">${weighted ? `<tspan font-size="18" font-weight="normal">${ui.estimate} </tspan>` : ""}${formatDecimalPct(pct, locale)}</text>
      <rect y="20" width="904" height="28" fill="#e5edf6"/>
      <rect y="20" width="${((904 * pct) / 100).toFixed(2)}" height="28" fill="#2361b1"/>
    </g>`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="${height}" viewBox="0 0 1000 ${height}" font-family="Arial, sans-serif" fill="#111e32">
    <title>${name} — ${xml(ui.chart)}</title>
    <rect width="100%" height="100%" fill="white"/>
    <text x="48" y="52" font-size="21" fill="#45576d">${name} · ${formatReleaseDate(release.releaseDate, locale)} · ${xml(sample)}</text>
    <text x="48" y="116" font-size="42" font-weight="bold">${xml(ui.chart)}</text>
    ${bars}
    <path d="M48 ${height - 144}h904" stroke="#bccde2"/>
    <a href="${url}"><text x="48" y="${height - 100}" font-size="24" font-weight="bold">Talva Research · Post-Quantum Readiness Index</text>
    <text x="48" y="${height - 66}" font-size="16" fill="#45576d">${xml(PQC_PUBLISHER_CREDIT[locale])}</text>
    <text x="48" y="${height - 31}" font-size="20" fill="#2361b1">${url}</text></a>
  </svg>`;
}
