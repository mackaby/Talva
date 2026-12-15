import { saveChoices } from "@/lib/consent";
import type { Choice, Purpose } from "@/lib/consent";

export const CONSENT_NOTICE_VERSION = "2026-12-15";
export const CONSENT_NOTICE = "We count visits without identifying you. If you accept analytics, we also measure clicks. Advertising cookies help us measure ads and show relevant ads to people who have visited this site. This helps us improve the site and measure our advertising.";

export function saveNoticeChoices(choices: Record<Purpose, Choice>) {
  // Evidence is separate from permission; only the standard consent module reads permission.
  try {
    const key = "talva-consent-notices";
    const previous: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    localStorage.setItem(key, JSON.stringify([
      ...(Array.isArray(previous) ? previous : []),
      { at: new Date().toISOString(), version: CONSENT_NOTICE_VERSION, notice: CONSENT_NOTICE, choices,
        recipients: ["Lovable", "Meta"], purposes: ["visit and click measurement", "advertising measurement and retargeting"] },
    ]));
  } catch { /* Device storage may be unavailable; never treat this as a grant. */ }
  saveChoices(choices);
}