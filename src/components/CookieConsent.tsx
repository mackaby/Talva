import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/button";
import { canTrack, needsAnswer, onConsentChange, readChoice } from "@/lib/consent";
import { CONSENT_NOTICE, saveNoticeChoices } from "@/lib/consent-notice";
import { revokeMetaConsent, sendMetaPageView } from "@/lib/meta-pixel";

export function CookieConsent() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [required, setRequired] = useState(false);
  const [opened, setOpened] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const [privacySignal, setPrivacySignal] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const lastPage = useRef("");
  const currentPage = useRef(pathname);
  const revision = useRef(0);
  const policy = pathname === "/privacy";
  const visible = required || opened;

  useEffect(() => {
    const page = document.getElementById("talva-page");
    if (!page || !visible || policy) return;
    page.inert = true;
    return () => { page.inert = false; };
  }, [visible, policy]);

  useEffect(() => {
    let active = true;
    const update = async () => {
      const answer = await needsAnswer(["analytics", "advertising"]);
      if (!active) return;
      setRequired(answer);
      setPrivacySignal((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
    };
    void update();
    const unsubscribe = onConsentChange(() => { void update(); });
    return () => { active = false; unsubscribe(); };
  }, []);

  useEffect(() => {
    currentPage.current = pathname;
    let active = true;
    const update = async () => {
      const run = ++revision.current;
      if (!(await canTrack("advertising"))) {
        if (active && run === revision.current) { revokeMetaConsent(); lastPage.current = ""; }
        return;
      }
      if (!active || run !== revision.current || lastPage.current === currentPage.current) return;
      const page = currentPage.current;
      if (await sendMetaPageView(() => active && run === revision.current && page === currentPage.current)) lastPage.current = page;
    };
    void update();
    const unsubscribe = onConsentChange(() => {
      // Revocation is immediate, even before an asynchronous permission check finishes.
      if (readChoice("advertising") === "denied") revokeMetaConsent();
      void update();
    });
    return () => { active = false; revision.current++; unsubscribe(); };
  }, [pathname]);

  // On the policy page, leave the document readable and reserve space below its text.
  useEffect(() => {
    const element = panel.current;
    if (!policy || !visible || !element) return;
    const previous = document.body.style.paddingBottom;
    const resize = () => { document.body.style.paddingBottom = `${element.getBoundingClientRect().height}px`; };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    return () => { observer.disconnect(); document.body.style.paddingBottom = previous; };
  }, [policy, visible, settings]);

  const showSettings = () => {
    setAnalytics(readChoice("analytics") === "granted");
    setAdvertising(readChoice("advertising") === "granted");
    setSettings(true);
    setOpened(true);
  };
  const save = (a: boolean, ads: boolean) => {
    saveNoticeChoices({ analytics: a ? "granted" : "denied", advertising: ads ? "granted" : "denied" });
    setRequired(false); setOpened(false); setSettings(false);
  };
  const content = (
    <>
      <h2 id="cookie-title" className="font-display text-2xl font-semibold">{settings ? "Cookie settings" : "Your privacy choices"}</h2>
      <p id="cookie-description" className="text-sm leading-relaxed text-muted-foreground">{CONSENT_NOTICE} <Link to="/privacy" className="underline underline-offset-4">Privacy policy</Link>.</p>
      {settings && (
        <div className="space-y-4 text-sm">
          <div className="flex justify-between gap-4"><span>Necessary <span className="block text-muted-foreground">Required to operate the site.</span></span><span className="shrink-0 text-muted-foreground">Always on</span></div>
          {privacySignal && <p className="text-muted-foreground">Your browser’s privacy signal applies. Optional tracking stays off.</p>}
          <label className="flex items-center justify-between gap-4"><span>Analytics, provided by Lovable</span><input type="checkbox" role="switch" checked={analytics && !privacySignal} disabled={privacySignal} onChange={(e) => setAnalytics(e.target.checked)} className="size-5 shrink-0 accent-primary" /></label>
          <label className="flex items-center justify-between gap-4"><span>Advertising, provided by Meta</span><input type="checkbox" role="switch" checked={advertising && !privacySignal} disabled={privacySignal} onChange={(e) => setAdvertising(e.target.checked)} className="size-5 shrink-0 accent-primary" /></label>
          <Button className="w-full" onClick={() => save(analytics && !privacySignal, advertising && !privacySignal)}>Save choices</Button>
        </div>
      )}
      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" onClick={() => save(false, false)}>Reject all</Button>
        <Button variant="outline" onClick={() => save(true, true)}>Accept all</Button>
      </div>
      {!settings && <Button variant="link" onClick={showSettings}>Cookie settings</Button>}
    </>
  );

  return (
    <>
      <div className="flex flex-wrap justify-center gap-6 border-t border-border bg-background px-6 py-4 text-xs text-muted-foreground print:hidden">
        <button type="button" onClick={showSettings} className="rounded-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">Cookie settings</button>
        <Link to="/privacy" className="underline underline-offset-4">Privacy policy</Link>
      </div>
      {policy ? visible && (
        <div ref={panel} role="region" aria-labelledby="cookie-title" className="fixed inset-x-0 bottom-0 z-[100] max-h-[80dvh] overflow-y-auto border-t border-border bg-background p-5 shadow-lg">
          <div className="mx-auto grid max-w-xl gap-4">{content}</div>
        </div>
      ) : (
        <Dialog.Root open={visible} modal>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-sm" />
            <Dialog.Content aria-labelledby="cookie-title" aria-describedby="cookie-description" onEscapeKeyDown={(e) => e.preventDefault()} onPointerDownOutside={(e) => e.preventDefault()} className="fixed left-1/2 top-1/2 z-[101] grid max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-5 overflow-y-auto rounded-xl border border-border bg-card p-6 shadow-lg sm:p-8">
              <Dialog.Title className="sr-only">{settings ? "Cookie settings" : "Your privacy choices"}</Dialog.Title>
              <Dialog.Description className="sr-only">Choose whether to allow analytics and advertising.</Dialog.Description>
              {content}
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      )}
    </>
  );
}