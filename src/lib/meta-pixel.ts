import { canTrack, readChoice } from "@/lib/consent";

export const META_PIXEL_ID = "2283365578894507";
type PixelCall = unknown[];
type Pixel = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  push: Pixel;
  queue: PixelCall[];
  loaded: boolean;
  version: string;
};

declare global {
  interface Window { fbq?: Pixel; _fbq?: Pixel; }
}

function pixel(): Pixel {
  if (window.fbq) return window.fbq;
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
    else fbq.queue.push(args);
  } as Pixel;
  fbq.push = fbq;
  fbq.queue = [];
  fbq.loaded = true;
  fbq.version = "2.0";
  window.fbq = window._fbq = fbq;
  // No automatic form collection, advanced matching, or automatic events.
  fbq("set", "autoConfig", false, META_PIXEL_ID);
  fbq("init", META_PIXEL_ID, {}, { agent: "lovable" });
  const script = document.createElement("script");
  script.id = "talva-meta-pixel";
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.append(script);
  return fbq;
}

/** Only PageView: opening a signup dialog is not a confirmed conversion. */
export async function sendMetaPageView(stillCurrent: () => boolean): Promise<boolean> {
  if (!(await canTrack("advertising")) || !stillCurrent() || readChoice("advertising") === "denied") return false;
  const fbq = pixel();
  fbq("consent", "grant");
  fbq("track", "PageView");
  return true;
}

export function revokeMetaConsent() {
  const fbq = window.fbq;
  if (!fbq) return;
  // A visitor can withdraw while the SDK is still downloading.
  fbq.queue = fbq.queue.filter((call) => call[0] !== "track" && call[0] !== "trackSingle");
  fbq("consent", "revoke");
  for (const name of ["_fbp", "_fbc"]) {
    for (const domain of ["", location.hostname, `.${location.hostname}`, ".talva.dev"]) {
      document.cookie = `${name}=; Max-Age=0; path=/;${domain ? ` domain=${domain};` : ""}`;
    }
  }
}