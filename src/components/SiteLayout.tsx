import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Github, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { appUseCases } from "@/content/apps";
import { topics } from "@/content/topics";
import { GITHUB_URL, talva, webinar } from "@/content/site";

const nav = [
  { to: "/platform", label: "Platform" },
  { to: "/apps", label: "Apps" },
  { to: "/pqc-index", label: "PQC Index" },
  { to: "/blog", label: "Guides" },
  { to: "/glossary", label: "Glossary" },
  { to: "/about", label: "About" },
] as const;

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="Talva home">
      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary font-display text-sm font-bold text-primary-foreground">
        T
      </span>
      <span className="font-display text-lg font-bold tracking-tight text-foreground">
        Talva<sup className="ml-0.5 text-[10px] font-medium text-muted-foreground">TM</sup>
      </span>
    </Link>
  );
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const headerRef = useRef<HTMLElement>(null);
  const [headerHeight, setHeaderHeight] = useState(112);
  const [webinarOpen, setWebinarOpen] = useState(false);

  // Checked in the browser only, so it never runs during server rendering and never delays the
  // page: a non-200 answer, a network error or a timeout simply leaves the banner hidden.
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), WEBINAR_STATUS_TIMEOUT_MS);
    fetch(WEBINAR_STATUS_URL, {
      method: "GET",
      credentials: "omit",
      cache: "no-store",
      signal: controller.signal,
    })
      .then((res) => setWebinarOpen(res.status === 200))
      .catch(() => setWebinarOpen(false));
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  // The page's top padding follows the real header height, so the webinar banner can be shown
  // or dismissed without content ending up underneath the fixed header.
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const measure = () => setHeaderHeight(header.getBoundingClientRect().height);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="min-h-screen bg-background"
      style={{ "--header-h": `${headerHeight}px` } as React.CSSProperties}
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl">
        {webinarOpen && <WebinarBanner />}
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-3.5">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{ className: "text-foreground" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              aria-label="Talva website source on GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <Button size="sm" asChild>
              <Link to="/" hash="beta">Join beta</Link>
            </Button>
          </div>
        </div>
        <nav aria-label="Main mobile" className="flex gap-5 overflow-x-auto border-t border-border/40 px-6 py-2 md:hidden">
          {nav.map((item) => (
            <Link key={item.to} to={item.to} className="whitespace-nowrap text-sm text-muted-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <main id="content" className="pt-[var(--header-h)]">{children}</main>

      <footer className="border-t border-border/60 bg-card/30">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{talva.definition}</p>
            <p className="mt-3 text-xs text-muted-foreground">{talva.status}</p>
          </div>
          <FooterColumn title="Platform">
            <FooterLink to="/platform">Platform overview</FooterLink>
            <FooterLink to="/platform/agent-native">Any agentic client</FooterLink>
            <FooterLink to="/about">About Talva</FooterLink>
          </FooterColumn>
          <FooterColumn title="Apps">
            <FooterLink to="/apps">All use cases</FooterLink>
            {appUseCases.map((a) => (
              <li key={a.slug}>
                <Link to="/apps/$slug" params={{ slug: a.slug }} className="text-sm text-muted-foreground hover:text-foreground">
                  {a.label}
                </Link>
              </li>
            ))}
          </FooterColumn>
          <FooterColumn title="Learn">
            <FooterLink to="/research">Research</FooterLink>
            <FooterLink to="/pqc-index">PQC Readiness Index</FooterLink>
            <FooterLink to="/blog">All guides</FooterLink>
            {topics.map((t) => (
              <li key={t.slug}>
                <Link to="/topics/$slug" params={{ slug: t.slug }} className="text-sm text-muted-foreground hover:text-foreground">
                  {t.name}
                </Link>
              </li>
            ))}
            <FooterLink to="/glossary">Glossary</FooterLink>
            <FooterLink to="/content">Content index</FooterLink>
          </FooterColumn>
        </div>
        <div className="border-t border-border/40">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
            <p>© 2026 Talva. All rights reserved.</p>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
              Website source on GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// The promotion only appears while Talva's webinar signup is open: the status address answers 200
// when invitations can be taken, and anything else keeps the banner off the page.
const WEBINAR_STATUS_URL = "https://sites.talva.dev/f/webinar";
const WEBINAR_STATUS_TIMEOUT_MS = 3000;
const WEBINAR_PAGE_URL = "https://sites.talva.dev/webinar/";
const WEBINAR_BANNER_KEY = "talva-webinar-banner-dismissed";

/** Site-wide promotion links straight to the webinar page, never to a beta application. */
function WebinarBanner() {
  const [hidden, setHidden] = useState(false);

  // The dismissal lives in browser storage, so it is read after mount: the server render and the
  // first client render both show the banner.
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(WEBINAR_BANNER_KEY) === "1") setHidden(true);
    } catch {
      // Storage unavailable: keep the banner visible.
    }
  }, []);

  if (hidden) return null;

  const dismiss = () => {
    setHidden(true);
    try {
      window.sessionStorage.setItem(WEBINAR_BANNER_KEY, "1");
    } catch {
      // Storage unavailable: the banner simply returns on the next load.
    }
  };

  return (
    <div className="border-b border-primary/25 bg-primary/10">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-6 py-2">
        <span className="hidden shrink-0 rounded-full border border-primary/40 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-widest text-primary sm:inline">
          {webinar.label}
        </span>
        <p className="min-w-0 flex-1 truncate text-sm text-foreground">
          <span className="font-medium">{webinar.headline}</span>
          <span className="hidden text-muted-foreground sm:inline"> — {webinar.body}</span>
        </p>
        <Button
          size="sm"
          variant="link"
          className="h-auto shrink-0 gap-1.5 p-0 text-primary"
          asChild
        >
          <a href={WEBINAR_PAGE_URL}>
            {webinar.cta}
            <ArrowRight aria-hidden />
          </a>
        </Button>
        <button
          type="button"
          onClick={dismiss}
          aria-label={webinar.dismiss}
          className="shrink-0 rounded p-1 text-muted-foreground transition-colors hover:text-foreground"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-foreground">{title}</h2>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ to, children }: { to: "/platform" | "/platform/agent-native" | "/about" | "/apps" | "/blog" | "/glossary" | "/content" | "/pqc-index" | "/research"; children: React.ReactNode }) {
  return (
    <li>
      <Link to={to} className="text-sm text-muted-foreground hover:text-foreground">
        {children}
      </Link>
    </li>
  );
}
