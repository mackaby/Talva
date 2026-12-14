import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { betaAccess, webinar } from "@/content/site";
import { cn } from "@/lib/utils";
import {
  buildSignupPayload,
  isTalvaFormOpen,
  submitTalvaSignup,
  type SignupKind,
} from "@/lib/signup";

const WEBINAR_URL = import.meta.env["VITE_TALVA_WEBINAR_SIGNUP_URL"] as
  string | undefined;
// A person needs a few seconds to fill in the form; a script posting at once is dropped.
const MINIMUM_FILL_MS = 3000;

// Talva says whether beta access is open: this status address answers 200 while the beta form
// accepts submissions. Every entry point that opens the dialog stays hidden until it does.
// Talva addresses a form by its record id: the Beta access form in Prod.
export const BETA_FORM_ID =
  "rid_eyJ2IjoxLCJtb2RlbCI6Im1hcmtldGluZ19mb3JtIiwia2luZCI6ImVudGl0eV91dWlkX3Y3IiwidmFsdWUiOiIwMWEyNjE4YS00ZjlhLTczMDAtYjUwMC00MDA0MzgyNTQzMTUifQ";
const BETA_STATUS_URL = `https://sites.talva.dev/f/${BETA_FORM_ID}`;
const BETA_STATUS_TIMEOUT_MS = 3000;

type SignupOptions = { webinar?: boolean };

const SignupContext = createContext<(options?: SignupOptions) => void>(
  () => {},
);

// False until the browser check has answered, so no beta entry point flashes on screen.
const BetaAvailabilityContext = createContext(false);

/** Pass `{ webinar: true }` for webinar-only interest; otherwise open beta access. */
export const useSignup = () => useContext(SignupContext);

/** True only while Talva's beta form is open. */
export const useBetaSignupOpen = () => useContext(BetaAvailabilityContext);

export function SignupProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<SignupKind>("beta");
  const openSignup = useCallback((options?: SignupOptions) => {
    setKind(options?.webinar ? "webinar" : "beta");
    setOpen(true);
  }, []);
  const hash = useRouterState({ select: (state) => state.location.hash });
  const navigate = useNavigate();
  const [betaOpen, setBetaOpen] = useState(false);

  // Checked in the browser only, so it never runs during server rendering and never delays the
  // page: a non-200 answer, a network error or a timeout simply leaves beta entry points hidden.
  useEffect(() => {
    let active = true;
    void isTalvaFormOpen(BETA_STATUS_URL, BETA_STATUS_TIMEOUT_MS).then((open) => {
      if (active) setBetaOpen(open);
    });
    return () => {
      active = false;
    };
  }, []);

  // Every link to /#beta opens the dialog, on first load and on client-side navigation, but only
  // while the beta form is open.
  useEffect(() => {
    if (betaOpen && hash === betaAccess.hash) openSignup();
  }, [hash, openSignup, betaOpen]);

  // Clicking a #beta link on the site opens the dialog in place, without scrolling the page.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        !betaOpen ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const url = new URL(link.href, window.location.href);
      if (
        url.hash !== `#${betaAccess.hash}` ||
        url.origin !== window.location.origin
      )
        return;
      event.preventDefault();
      openSignup();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [openSignup, betaOpen]);

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    // Drop the hash on close, so the next link to /#beta opens the dialog again.
    if (!next && hash === betaAccess.hash)
      void navigate({ to: ".", hash: "", replace: true, resetScroll: false });
  };

  return (
    <SignupContext.Provider value={openSignup}>
      <BetaAvailabilityContext.Provider value={betaOpen}>
        {children}
        <Dialog open={open} onOpenChange={onOpenChange}>
          <DialogContent className="max-h-[92vh] overflow-y-auto border-border/60 bg-background sm:max-w-md">
            {open && (kind === "beta" ? <BetaHostedForm /> : <SignupForm />)}
          </DialogContent>
        </Dialog>
      </BetaAvailabilityContext.Provider>
    </SignupContext.Provider>
  );
}

export function BetaHostedForm() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const script = document.createElement("script");
    script.src = "https://sites.talva.dev/_talva/forms/embed.js";
    script.setAttribute("data-talva-form", BETA_FORM_ID);
    script.async = true;
    let active = true;
    // Avoid starting a discarded embed during React's development effect replay.
    queueMicrotask(() => {
      if (active) container.appendChild(script);
    });
    // Remove both the script and its injected iframe on close, including Strict Mode cleanup.
    return () => {
      active = false;
      container.replaceChildren();
    };
  }, []);

  return (
    <>
      <DialogHeader>
        <DialogTitle className="text-xl">{betaAccess.dialogTitle}</DialogTitle>
        <DialogDescription>{betaAccess.dialogDescription}</DialogDescription>
      </DialogHeader>
      <div ref={containerRef} className="w-full" />
    </>
  );
}

type Status = "idle" | "sending" | "done" | "failed";

const emptyForm = {
  name: "",
  email: "",
  company: "",
  companySize: "",
  role: "",
  phone: "",
};
const fieldClass = "border-border/60 bg-card";

function SignupForm() {
  const copy = webinar;
  const [form, setForm] = useState(emptyForm);
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [tooFast, setTooFast] = useState(false);
  const startedAt = useRef(Date.now());

  const set =
    (key: keyof typeof emptyForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((current) => ({ ...current, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    // A filled honeypot is silently dropped, but a fast human must never see false success.
    if (website !== "") return setStatus("done");
    if (Date.now() - startedAt.current < MINIMUM_FILL_MS) {
      setTooFast(true);
      return;
    }
    setTooFast(false);
    if (!consent) return;
    setStatus("sending");
    const params = new URLSearchParams(window.location.search);
    const payload = buildSignupPayload("webinar", form, false, {
      submitted_at: new Date().toISOString(),
      landing_url: window.location.href,
      referrer: document.referrer,
      utm_source: params.get("utm_source") ?? "",
      utm_medium: params.get("utm_medium") ?? "",
      utm_campaign: params.get("utm_campaign") ?? "",
      utm_content: params.get("utm_content") ?? "",
      utm_term: params.get("utm_term") ?? "",
    });
    const received = await submitTalvaSignup(
      WEBINAR_URL,
      payload,
    );
    setStatus(received ? "done" : "failed");
  };

  if (status === "done") {
    return (
      <div className="py-6 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary">
          <Check className="h-6 w-6" aria-hidden />
        </div>
        <DialogTitle className="text-xl">{copy.doneTitle}</DialogTitle>
        <DialogDescription className="mt-2">
          {copy.confirmation}
        </DialogDescription>
      </div>
    );
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle className="text-xl">{copy.dialogTitle}</DialogTitle>
        <DialogDescription>{copy.dialogDescription}</DialogDescription>
      </DialogHeader>
      <form onSubmit={handleSubmit} className="relative flex flex-col gap-3">
        <label className="sr-only" htmlFor="signup-name">
          Your name
        </label>
        <Input
          id="signup-name"
          placeholder="Your name"
          autoComplete="name"
          required
          maxLength={160}
          value={form.name}
          onChange={set("name")}
          className={fieldClass}
        />
        <label className="sr-only" htmlFor="signup-email">
          Work email
        </label>
        <Input
          id="signup-email"
          type="email"
          placeholder="you@company.com"
          autoComplete="email"
          required
          maxLength={240}
          value={form.email}
          onChange={set("email")}
          className={fieldClass}
        />
        <>
          <label className="sr-only" htmlFor="signup-company">
            Company
          </label>
          <Input
            id="signup-company"
            placeholder="Company"
            autoComplete="organization"
            required
            maxLength={200}
            value={form.company}
            onChange={set("company")}
            className={fieldClass}
          />
          <div className="grid grid-cols-2 gap-3">
            <label className="sr-only" htmlFor="signup-company-size">
              Number of employees
            </label>
            <select
              id="signup-company-size"
              required
              value={form.companySize}
              onChange={set("companySize")}
              className={cn(
                "flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                fieldClass,
                form.companySize ? "text-foreground" : "text-muted-foreground",
              )}
            >
              <option value="" disabled>
                Employees
              </option>
              {betaAccess.companySizes.map((size) => (
                <option key={size.value} value={size.value}>
                  {size.label}
                </option>
              ))}
            </select>
            <label className="sr-only" htmlFor="signup-role">
              Your role
            </label>
            <Input
              id="signup-role"
              placeholder="Your role"
              autoComplete="organization-title"
              required
              maxLength={160}
              value={form.role}
              onChange={set("role")}
              className={fieldClass}
            />
          </div>
          <label className="sr-only" htmlFor="signup-phone">
            Phone (optional)
          </label>
          <Input
            id="signup-phone"
            type="tel"
            placeholder="Phone (optional)"
            autoComplete="tel"
            maxLength={40}
            value={form.phone}
            onChange={set("phone")}
            className={fieldClass}
          />
        </>

        {/* Honeypot: hidden from people and screen readers. */}
        <div
          aria-hidden="true"
          className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden"
        >
          <label htmlFor="signup-website">Website</label>
          <input
            id="signup-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>
        <label className="flex items-start gap-2 text-left text-xs text-muted-foreground">
          <input
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5"
          />
          <span>{copy.consentText}</span>
        </label>
        <Button
          type="submit"
          size="lg"
          className="mt-1 w-full gap-2"
          disabled={status === "sending"}
        >
          {status === "sending" ? betaAccess.sending : copy.submit}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Button>
        {status === "failed" && (
          <p role="alert" className="text-sm text-destructive">
            {copy.failure}
          </p>
        )}
        {tooFast && (
          <p role="alert" className="text-sm text-muted-foreground">
            Please take a moment to review your details, then submit again.
          </p>
        )}
      </form>
    </>
  );
}
