import { useState } from "react";
import { reportCopy } from "./report-copy";
import { Check, Copy, Download } from "lucide-react";
import {
  getPqcReleaseFinding,
  PQC_PUBLISHER_CREDIT,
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
    about: "Copy About Talva + link",
    finding: "Report citation",
    quote: "Copy finding + link",
    credit: "Copy source",
    failure: "Copy unavailable. Select the text and copy it manually.",
    charts: "Charts",
    method: "Sample details",
  },
  sv: {
    heading: "Om Talva",
    about: "Kopiera Om Talva och länk",
    finding: "Rapportens källhänvisning",
    quote: "Kopiera resultat och länk",
    credit: "Kopiera källa",
    failure: "Markera och kopiera texten manuellt.",
    charts: "Diagram",
    method: "Urval",
  },
  de: {
    heading: "Über Talva",
    about: "Über Talva und Link kopieren",
    finding: "Quellenangabe zum Bericht",
    quote: "Ergebnis und Link kopieren",
    credit: "Quelle kopieren",
    failure: "Bitte den Text markieren und manuell kopieren.",
    charts: "Grafiken",
    method: "Stichprobe",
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
  const [status, setStatus] = useState<
    "about" | "quote" | "credit" | "error" | null
  >(null);
  async function copy(kind: "about" | "quote" | "credit") {
    try {
      if (kind === "about") {
        await copyWithAttribution(
          TALVA_ABOUT[locale],
          "https://talva.dev",
          `${TALVA_ABOUT[locale]}\nhttps://talva.dev`,
          "Talva",
        );
        setStatus(kind);
        return;
      }
      const text = `${kind === "quote" ? finding.pressText : finding.sourceCredit} ${PQC_PUBLISHER_CREDIT[locale]}`;
      await copyWithAttribution(
        text,
        url,
        kind === "quote" ? `${text}\n${url}` : finding.citation,
      );
      setStatus(kind);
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
      <p className="mt-4 max-w-[68ch] text-lg leading-relaxed">
        {TALVA_ABOUT[locale]}
      </p>
      <a
        href="https://talva.dev"
        className="mt-3 inline-block text-sm text-primary underline underline-offset-4"
      >
        talva.dev
      </a>
      <div className="mt-5 print:hidden">
        <button
          type="button"
          onClick={() => copy("about")}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:brightness-110 sm:w-auto"
        >
          {status === "about" ? (
            <Check size={16} aria-hidden />
          ) : (
            <Copy size={16} aria-hidden />
          )}
          {ui.about}
        </button>
      </div>
      <h3 className="mt-8 border-t border-border pt-6 text-base font-semibold">
        {ui.finding}
      </h3>
      <blockquote className="mt-4 max-w-[68ch] border-l-2 border-primary pl-5 text-base leading-relaxed">
        {finding.pressText}
      </blockquote>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {finding.sourceCredit}{" "}
        <a
          className="text-primary underline underline-offset-4 [overflow-wrap:anywhere]"
          href={pqcReleasePath(release, locale)}
        >
          {url}
        </a>
      </p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        <a
          href="/platform/post-quantum-security"
          hrefLang="en"
          className="underline decoration-primary/50 underline-offset-4"
        >
          {PQC_PUBLISHER_CREDIT[locale]}
        </a>
      </p>
      <div className="mt-5 grid gap-3 sm:flex sm:flex-wrap print:hidden">
        {(["quote", "credit"] as const).map((kind) => {
          const Icon = status === kind ? Check : Copy;
          return (
            <button
              key={kind}
              type="button"
              onClick={() => copy(kind)}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-primary/40 px-4 py-2.5 text-sm font-semibold hover:bg-primary/10"
            >
              <Icon size={16} aria-hidden />
              {ui[kind]}
            </button>
          );
        })}
      </div>
      <p role="status" className="mt-2 text-sm text-primary empty:mt-0">
        {status === "error"
          ? ui.failure
          : status
            ? REGIONAL_UI_COPY[locale].copiedCitation
            : ""}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-primary">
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
    </section>
  );
}
