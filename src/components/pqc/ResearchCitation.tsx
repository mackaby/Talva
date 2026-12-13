import { useState } from "react";
import { reportCopy } from "./report-copy";
import { Check, Copy, Download } from "lucide-react";
import {
  getPqcReleaseFinding,
  TALVA_ABOUT,
  pqcReferenceFiles,
  pqcReleaseUrl,
  pqcReleasePath,
  type PqcReleaseRecord,
} from "@/lib/pqc-release";
import { REGIONAL_UI_COPY, type PqcLocale } from "@/lib/pqc-stats";

const labels = {
  en: {
    heading: "About Talva",
    about: "Copy reference + About Talva",
    failure: "Copy unavailable. Select the text and copy it manually.",
    charts: "Charts",
    method: "Sample details",
    resources: "Downloads and research details",
  },
  sv: {
    heading: "Om Talva",
    about: "Kopiera källa och Om Talva",
    failure: "Markera och kopiera texten manuellt.",
    charts: "Diagram",
    method: "Urval",
    resources: "Nedladdningar och undersökningsdetaljer",
  },
  de: {
    heading: "Über Talva",
    about: "Quelle und Über Talva kopieren",
    failure: "Bitte den Text markieren und manuell kopieren.",
    charts: "Grafiken",
    method: "Stichprobe",
    resources: "Downloads und Studiendetails",
  },
};

// Newsroom editors get a linked attribution. Plain-text tools keep the full URL.
async function copyWithAttribution(
  text: string,
  url: string,
  plain: string,
  linkLabel = "Talva Research",
) {
  if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
    const link = document.createElement("a");
    link.href = url;
    link.textContent = linkLabel;
    const line = document.createElement("p");
    const start = text.indexOf(link.textContent);
    if (start >= 0) {
      line.append(
        text.slice(0, start),
        link,
        text.slice(start + link.textContent.length),
      );
      try {
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/plain": new Blob([plain], { type: "text/plain" }),
            "text/html": new Blob([line.outerHTML], { type: "text/html" }),
          }),
        ]);
        return;
      } catch {
        // Some browsers support text-only clipboard writes.
      }
    }
  }
  await navigator.clipboard.writeText(plain);
}

export function ResearchCitation({
  release,
  locale,
  onPanelLink,
}: {
  onPanelLink: (hash: string) => void;
  release: PqcReleaseRecord;
  locale: PqcLocale;
}) {
  const finding = getPqcReleaseFinding(release, locale);
  const files = pqcReferenceFiles(release, locale);
  const url = pqcReleaseUrl(release, locale);
  const ui = labels[locale];
  const [status, setStatus] = useState<"copied" | "error" | null>(null);
  async function copy() {
    try {
      const text = `${finding.sourceCredit}\n\n${TALVA_ABOUT[locale]}`;
      await copyWithAttribution(
        text,
        url,
        `${finding.sourceCredit}\n${url}\n\n${TALVA_ABOUT[locale]}`,
      );
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }
  return (
    <section
      id="cite"
      aria-labelledby="citation-heading"
      className="my-12 rounded-xl border border-border bg-card p-5 sm:p-8"
    >
      <h2 id="citation-heading" className="text-2xl font-semibold">
        {ui.heading}
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        {finding.sourceCredit}
      </p>
      <a
        href={pqcReleasePath(release, locale)}
        className="mt-2 inline-block text-sm text-primary underline underline-offset-4 [overflow-wrap:anywhere]"
      >
        {url}
      </a>
      <p className="mt-5 max-w-[68ch] text-base leading-relaxed">
        {TALVA_ABOUT[locale]}
      </p>
      <div className="mt-5 print:hidden">
        <button
          type="button"
          onClick={() => copy()}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:brightness-110 sm:w-auto"
        >
          {status === "copied" ? (
            <Check size={16} aria-hidden />
          ) : (
            <Copy size={16} aria-hidden />
          )}
          {ui.about}
        </button>
      </div>
      <p role="status" className="mt-2 text-sm text-primary empty:mt-0">
        {status === "error"
          ? ui.failure
          : status
            ? REGIONAL_UI_COPY[locale].copiedCitation
            : ""}
      </p>
      <details className="mt-5 border-t border-border pt-4 print:hidden">
        <summary className="cursor-pointer text-sm text-muted-foreground">
          {ui.resources}
        </summary>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-primary">
          <a
            href={release.csvPath}
            download
            className="inline-flex items-center gap-1.5"
          >
            <Download size={15} aria-hidden /> CSV
          </a>
          <a
            href="#press-charts-heading"
            onClick={(event) => onPanelLink(event.currentTarget.hash)}
          >
            {ui.charts}
          </a>
          <a
            href="#methodology-panel-heading"
            onClick={(event) => onPanelLink(event.currentTarget.hash)}
          >
            {ui.method}
          </a>
          <a href="mailto:research@talva.dev">{reportCopy[locale].press}</a>
          <div className="flex items-center gap-4">
            {(["bib", "ris"] as const).map((ext) => (
              <a
                key={ext}
                download={`talva-${release.region.slug}-${release.releaseDate}-${locale}.${ext}`}
                href={`data:text/plain;charset=utf-8,${encodeURIComponent(files[ext])}`}
              >
                {ext === "bib" ? "BibTeX" : "RIS"}
              </a>
            ))}
          </div>
        </div>
      </details>
    </section>
  );
}
