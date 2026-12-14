import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, Copy, Download, FileText, Sparkles } from "lucide-react";
import { buildPqcReleaseAiMarkdown } from "@/lib/pqc-ai-brief";
import {
  pqcReleaseMarkdownPath,
  type PqcReleaseRecord,
} from "@/lib/pqc-release";
import type { PqcLocale } from "@/lib/pqc-stats";

const copy = {
  sv: {
    kicker: "För journalister & AI-agenter",
    heading: "Ställ frågor om rapporten i din egen AI",
    body: "Kopiera hela rapporten med siffror, metod, konfidensintervall och begränsningar för snabb faktagranskning i valfri AI-assistent.",
    button: "Kopiera hela rapporten för AI",
    openMd: "Öppna AI-version (.md)",
    pressPng: "Pressgrafik (2× PNG)",
    pressSvg: "SVG",
    preview: "Förhandsgranska AI-underlag",
    copied: "Kopierad — klistra in i din AI",
    failed:
      "Kunde inte kopiera automatiskt. Öppna förhandsgranskningen eller .md-filen nedan.",
  },
  en: {
    kicker: "For journalists & AI agents",
    heading: "Ask your own AI about this report",
    body: "Copy the full report with figures, methodology, confidence intervals and limitations for quick fact-checking in any AI assistant.",
    button: "Copy full report for AI",
    openMd: "Open AI version (.md)",
    pressPng: "Press graphic (2× PNG)",
    pressSvg: "SVG",
    preview: "Preview AI brief",
    copied: "Copied — paste into your AI",
    failed:
      "Copy unavailable. Open the preview or .md file below to copy manually.",
  },
  de: {
    kicker: "Für Redaktionen & KI-Agenten",
    heading: "Fragen zum Bericht mit eigener KI stellen",
    body: "Kopieren Sie den vollständigen Bericht mit Zahlen, Methodik, Konfidenzintervallen und Grenzen zur schnellen Prüfung in Ihrer KI.",
    button: "Gesamten Bericht für KI kopieren",
    openMd: "KI-Version öffnen (.md)",
    pressPng: "Pressegrafik (2× PNG)",
    pressSvg: "SVG",
    preview: "KI-Unterlage anzeigen",
    copied: "Kopiert — in Ihre KI einfügen",
    failed:
      "Automatisches Kopieren nicht möglich. Öffnen Sie die Vorschau oder die .md-Datei.",
  },
};

export function JournalistAiBox({
  release,
  locale,
}: {
  release: PqcReleaseRecord;
  locale: PqcLocale;
}) {
  const ui = copy[locale];
  const headingId = useId();
  const markdown = useMemo(
    () => buildPqcReleaseAiMarkdown(release, locale),
    [release, locale],
  );
  const mdPath = pqcReleaseMarkdownPath(release, locale);
  const activeCharts =
    release.region.charts[locale] ?? release.region.charts.en;
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [previewOpen, setPreviewOpen] = useState(false);
  const lastAnnouncement = useRef("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function announce(ok: boolean) {
    if (timerRef.current) clearTimeout(timerRef.current);
    let message = ok ? ui.copied : ui.failed;
    // Append NBSP when repeating the same message so VoiceOver announces it again.
    if (message === lastAnnouncement.current) message += "\u00A0";
    lastAnnouncement.current = message;
    setState(ok ? "copied" : "failed");
    setStatusMessage(message);
    if (!ok) {
      setPreviewOpen(true);
      if (detailsRef.current) detailsRef.current.open = true;
    }
    timerRef.current = setTimeout(() => {
      setState("idle");
      setStatusMessage("");
    }, 3500);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(markdown);
      announce(true);
    } catch {
      announce(false);
    }
  }

  return (
    <section
      aria-labelledby={headingId}
      className="mt-7 rounded-xl border border-primary/25 bg-card/80 px-4 py-4 sm:px-6 sm:py-5 print:hidden"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 space-y-1">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-primary">
            <Sparkles size={13} aria-hidden />
            {ui.kicker}
          </p>
          <h2
            id={headingId}
            className="text-base font-semibold tracking-tight text-foreground sm:text-lg"
          >
            {ui.heading}
          </h2>
          <p className="max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
            {ui.body}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2.5 sm:flex-col sm:items-end">
          <button
            type="button"
            onClick={handleCopy}
            data-copied={state === "copied" ? "" : undefined}
            data-failed={state === "failed" ? "" : undefined}
            className="inline-flex min-h-10 min-w-10 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
          >
            {state === "copied" ? (
              <Check size={16} aria-hidden />
            ) : (
              <Copy size={16} aria-hidden />
            )}
            {ui.button}
          </button>
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
            <a
              href={mdPath}
              className="inline-flex min-h-9 items-center gap-1.5 text-xs font-medium text-primary underline-offset-4 hover:underline"
            >
              <FileText size={14} aria-hidden />
              {ui.openMd}
            </a>
            {activeCharts?.png && (
              <a
                href={activeCharts.png}
                download
                className="inline-flex min-h-9 items-center gap-1.5 text-xs font-medium text-primary underline-offset-4 hover:underline"
              >
                <Download size={14} aria-hidden />
                {ui.pressPng}
              </a>
            )}
            {activeCharts?.svg && (
              <a
                href={activeCharts.svg}
                download
                className="inline-flex min-h-9 items-center text-xs font-medium text-primary underline-offset-4 hover:underline"
              >
                {ui.pressSvg}
              </a>
            )}
          </div>
        </div>
      </div>
      <p
        role="status"
        className={`mt-2 text-xs font-medium transition-opacity duration-150 ${
          statusMessage ? "opacity-100" : "opacity-0 empty:mt-0"
        } ${state === "failed" ? "text-destructive" : "text-primary"}`}
      >
        {statusMessage}
      </p>
      <details
        ref={detailsRef}
        onToggle={(event) => setPreviewOpen(event.currentTarget.open)}
        className="mt-3 border-t border-border/60 pt-3 text-xs text-muted-foreground"
      >
        <summary className="cursor-pointer select-none font-medium text-muted-foreground hover:text-foreground">
          {ui.preview}
        </summary>
        {previewOpen && (
          <pre
            tabIndex={0}
            className="mt-3 max-h-72 overflow-auto rounded-lg border border-border/70 bg-background/70 p-3 font-mono text-[11px] leading-relaxed text-foreground whitespace-pre-wrap break-words"
          >
            {markdown}
          </pre>
        )}
      </details>
    </section>
  );
}
