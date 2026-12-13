import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { TALVA_ABOUT } from "@/lib/pqc-release";
import type { PqcLocale } from "@/lib/pqc-stats";

export function ResearchLayout({
  children,
  locale = "en",
}: {
  children: ReactNode;
  locale?: PqcLocale;
}) {
  return (
    <div className="research min-h-screen">
      <a
        className="sr-only focus:not-sr-only focus:bg-card focus:p-3"
        href="#content"
      >
        Skip to content
      </a>
      <header className="border-b border-border print:hidden">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-y-3 px-5 py-4 sm:px-6">
          <Link
            to="/research"
            className="flex items-center gap-2 font-display text-xl font-bold tracking-tight"
          >
            <span
              aria-hidden
              className="grid size-8 place-items-center rounded-md bg-primary text-base text-primary-foreground"
            >
              T
            </span>
            Talva{" "}
            <span className="-ml-1 font-normal text-muted-foreground">
              Research
            </span>
          </Link>
          <nav
            aria-label="Talva Research"
            className="order-last flex w-full flex-wrap justify-between gap-x-3 gap-y-2 text-sm text-muted-foreground sm:gap-x-6 md:order-none md:w-auto"
          >
            <Link
              to="/research"
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-foreground" }}
            >
              Findings
            </Link>
            <Link
              to="/pqc-index"
              activeProps={{ className: "text-foreground" }}
            >
              PQC Index
            </Link>
            <Link
              to="/research/methodology"
              activeProps={{ className: "text-foreground" }}
            >
              Methodology
            </Link>
            <Link to="/research" hash="press">
              Press
            </Link>
          </nav>
          <Link
            to="/"
            className="flex items-center gap-1 text-sm text-muted-foreground"
          >
            Talva.dev <ArrowUpRight size={15} aria-hidden />
          </Link>
        </div>
      </header>
      <main id="content">{children}</main>
      <footer className="border-t border-border bg-card/40">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-6 px-5 py-9 sm:px-6">
          <div className="max-w-xl">
            <h2 className="font-semibold">About the publisher</h2>
            <p
              lang={locale}
              className="mt-2 text-sm leading-relaxed text-muted-foreground"
            >
              {TALVA_ABOUT[locale]}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-blue-300">
              <Link to="/platform">Talva platform</Link>
              <Link to="/platform/post-quantum-security">
                Security controls and scope
              </Link>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <h2 className="text-base font-semibold">Talva Research</h2>
            <a className="block text-blue-300" href="mailto:research@talva.dev">
              research@talva.dev
            </a>
            <Link
              className="block text-muted-foreground"
              to="/research/methodology"
              hash="corrections"
            >
              Editorial policy &amp; corrections
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
