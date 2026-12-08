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
import { TurnstileWidget } from "@/components/TurnstileWidget";
import { betaAccess } from "@/content/site";
import { TURNSTILE_SITE_KEY, withTalvaProof } from "@/lib/turnstile";
import { cn } from "@/lib/utils";

// The signup goes straight from the browser to Talva's public form endpoint (the Talva Sites app's
// `beta_access` form). Talva checks the origin, the allowed and required fields and the
// company-size values, and limits requests per IP; it stores the signup as a form submission.
// No secret is involved. With VITE_TURNSTILE_SITE_KEY set, the form also carries a Cloudflare
// Turnstile token, which Talva verifies with Cloudflare before it stores anything.
// VITE_TALVA_BETA_SIGNUP_URL is a public URL, safe in the browser bundle, e.g.
//   https://<public runtime host>/talva-dev/_talva/capabilities/form_submit/beta_access
const SIGNUP_URL = import.meta.env["VITE_TALVA_BETA_SIGNUP_URL"] as
  string | undefined;
// A person needs a few seconds to fill in the form; a script posting at once is dropped.
const MINIMUM_FILL_MS = 3000;

const SignupContext = createContext<() => void>(() => {});

/** Opens the signup dialog from anywhere on the site. */
export const useSignup = () => useContext(SignupContext);

export function SignupProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openSignup = useCallback(() => setOpen(true), []);
  const hash = useRouterState({ select: (state) => state.location.hash });
  const navigate = useNavigate();

  // Every link to /#beta opens the dialog, on first load and on client-side navigation.
  useEffect(() => {
    if (hash === betaAccess.hash) openSignup();
  }, [hash, openSignup]);

  // Clicking a #beta link on the site opens the dialog in place, without scrolling the page.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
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
  }, [openSignup]);

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    // Drop the hash on close, so the next link to /#beta opens the dialog again.
    if (!next && hash === betaAccess.hash)
      void navigate({ to: ".", hash: "", replace: true, resetScroll: false });
  };

  return (
    <SignupContext.Provider value={openSignup}>
      {children}
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-h-[92vh] overflow-y-auto border-border/60 bg-background sm:max-w-md">
          {open && <SignupForm />}
        </DialogContent>
      </Dialog>
    </SignupContext.Provider>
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
  const [form, setForm] = useState(emptyForm);
  const [webinarInvite, setWebinarInvite] = useState(false);
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [proof, setProof] = useState<string | null>(null);
  const [proofReset, setProofReset] = useState(0);
  const startedAt = useRef(Date.now());

  const set =
    (key: keyof typeof emptyForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((current) => ({ ...current, [key]: e.target.value }));

  // A Turnstile token is good for one submit; a retry needs a fresh one.
  const failed = () => {
    setStatus("failed");
    setProofReset((n) => n + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    // A bot that fills the hidden field or posts at once sees the same answer; nothing is sent.
    if (website !== "" || Date.now() - startedAt.current < MINIMUM_FILL_MS)
      return setStatus("done");
    if (!SIGNUP_URL) return setStatus("failed");
    if (TURNSTILE_SITE_KEY && !proof) return;
    setStatus("sending");
    const params = new URLSearchParams(window.location.search);
    try {
      const response = await fetch(SIGNUP_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(
          withTalvaProof(
            {
              submitted_at: new Date().toISOString(),
              visitor_name: form.name.trim(),
              email: form.email.trim().toLowerCase(),
              company: form.company.trim(),
              company_size: form.companySize,
              job_title: form.role.trim(),
              phone: form.phone.trim(),
              webinar_invite: webinarInvite,
              consent: true,
              landing_url: window.location.href,
              referrer: document.referrer,
              utm_source: params.get("utm_source") ?? "",
              utm_medium: params.get("utm_medium") ?? "",
              utm_campaign: params.get("utm_campaign") ?? "",
              utm_content: params.get("utm_content") ?? "",
              utm_term: params.get("utm_term") ?? "",
            },
            proof,
          ),
        ),
      });
      if (response.status !== 202) return failed();
    } catch {
      return failed();
    }
    setStatus("done");
  };

  if (status === "done") {
    return (
      <div className="py-6 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary">
          <Check className="h-6 w-6" aria-hidden />
        </div>
        <DialogTitle className="text-xl">{betaAccess.doneTitle}</DialogTitle>
        <DialogDescription className="mt-2">
          {betaAccess.confirmation}
          {webinarInvite && ` ${betaAccess.webinarDone}`}
        </DialogDescription>
      </div>
    );
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle className="text-xl">{betaAccess.dialogTitle}</DialogTitle>
        <DialogDescription>{betaAccess.dialogDescription}</DialogDescription>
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
        <label className="mt-1 flex items-start gap-2 text-left text-sm text-foreground">
          <input
            type="checkbox"
            checked={webinarInvite}
            onChange={(e) => setWebinarInvite(e.target.checked)}
            className="mt-1"
          />
          <span>{betaAccess.webinarInvite}</span>
        </label>
        <label className="flex items-start gap-2 text-left text-xs text-muted-foreground">
          <input
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5"
          />
          <span>{betaAccess.consentText}</span>
        </label>
        <TurnstileWidget onToken={setProof} resetKey={proofReset} />
        <Button
          type="submit"
          size="lg"
          className="mt-1 w-full gap-2"
          disabled={status === "sending" || (!!TURNSTILE_SITE_KEY && !proof)}
        >
          {status === "sending" ? betaAccess.sending : betaAccess.submit}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Button>
        {status === "failed" && (
          <p role="alert" className="text-sm text-destructive">
            {betaAccess.failure}
          </p>
        )}
      </form>
    </>
  );
}
