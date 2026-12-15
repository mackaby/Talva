import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";

beforeEach(() => {
  vi.resetModules();
  // After the temporary no-ask test has ended, so the regional rule is what these tests see.
  vi.useFakeTimers({ toFake: ["Date"], now: new Date("2027-01-10T12:00:00Z") });
  localStorage.clear();
  delete window.fbq;
  delete window._fbq;
  document.getElementById("talva-meta-pixel")?.remove();
  Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: false });
  vi.stubGlobal("fetch", vi.fn(async () => new Response(`h=${location.hostname}\nloc=SE\n`)));
});
afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });

describe("Meta regional advertising consent", () => {
  it("keeps Meta unloaded in Sweden before advertising acceptance", async () => {
    const { sendMetaPageView } = await import("@/lib/meta-pixel");
    expect(await sendMetaPageView(() => true)).toBe(false);
    expect(window.fbq).toBeUndefined();
    expect(document.getElementById("talva-meta-pixel")).toBeNull();
  });
  it("does not use analytics acceptance as advertising acceptance", async () => {
    const { saveChoices } = await import("@/lib/consent");
    saveChoices({ analytics: "granted" });
    const { sendMetaPageView } = await import("@/lib/meta-pixel");
    expect(await sendMetaPageView(() => true)).toBe(false);
  });
  it("initializes the selected Pixel once and sends only PageView after acceptance", async () => {
    const { saveChoices } = await import("@/lib/consent");
    saveChoices({ advertising: "granted" });
    const { sendMetaPageView, META_PIXEL_ID } = await import("@/lib/meta-pixel");
    expect(await sendMetaPageView(() => true)).toBe(true);
    expect(await sendMetaPageView(() => true)).toBe(true);
    expect(document.querySelectorAll("#talva-meta-pixel")).toHaveLength(1);
    expect(window.fbq?.queue.filter((call) => call[0] === "init")).toEqual([["init", META_PIXEL_ID, {}, { agent: "lovable" }]]);
    expect(window.fbq?.queue.filter((call) => call[0] === "track")).toEqual([["track", "PageView"], ["track", "PageView"]]);
  });
  it("stops new events and removes queued page views and cookies on withdrawal", async () => {
    const { saveChoices } = await import("@/lib/consent");
    const { sendMetaPageView, revokeMetaConsent } = await import("@/lib/meta-pixel");
    saveChoices({ advertising: "granted" });
    await sendMetaPageView(() => true);
    document.cookie = "_fbp=test; path=/";
    saveChoices({ advertising: "denied" });
    revokeMetaConsent();
    expect(await sendMetaPageView(() => true)).toBe(false);
    expect(window.fbq?.queue.some((call) => call[0] === "track")).toBe(false);
    expect(window.fbq?.queue.at(-1)).toEqual(["consent", "revoke"]);
    expect(document.cookie).not.toContain("_fbp=");
  });
  it("honors Global Privacy Control over a saved acceptance", async () => {
    const { saveChoices } = await import("@/lib/consent");
    saveChoices({ advertising: "granted" });
    Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: true });
    const { sendMetaPageView } = await import("@/lib/meta-pixel");
    expect(await sendMetaPageView(() => true)).toBe(false);
    expect(window.fbq).toBeUndefined();
  });
  it("fails closed if location lookup fails", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => { throw new Error("offline"); }));
    const { sendMetaPageView } = await import("@/lib/meta-pixel");
    expect(await sendMetaPageView(() => true)).toBe(false);
  });
  it("permits ordinary tracking outside consent regions, but honors a refusal there", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(`h=${location.hostname}\nloc=US\n`)));
    const { sendMetaPageView } = await import("@/lib/meta-pixel");
    const { saveChoices } = await import("@/lib/consent");
    expect(await sendMetaPageView(() => true)).toBe(true);
    saveChoices({ advertising: "denied" });
    expect(await sendMetaPageView(() => true)).toBe(false);
  });
  it("tracks without asking during the temporary test, but still honors a refusal and Global Privacy Control", async () => {
    const { ASK_FIRST_PAUSED_UNTIL, needsAnswer, canTrack, saveChoices } = await import("@/lib/consent");
    vi.setSystemTime(ASK_FIRST_PAUSED_UNTIL - 1);
    const { sendMetaPageView } = await import("@/lib/meta-pixel");
    expect(await needsAnswer(["analytics", "advertising"])).toBe(false);
    expect(await canTrack("analytics")).toBe(true);
    expect(await sendMetaPageView(() => true)).toBe(true);
    saveChoices({ advertising: "denied" });
    expect(await sendMetaPageView(() => true)).toBe(false);
    localStorage.clear();
    Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: true });
    expect(await canTrack("advertising")).toBe(false);
  });
  it("asks first again in Sweden once the temporary test has ended, in the page defaults too", async () => {
    const { ASK_FIRST_PAUSED_UNTIL, needsAnswer } = await import("@/lib/consent");
    vi.setSystemTime(ASK_FIRST_PAUSED_UNTIL);
    expect(await needsAnswer(["analytics", "advertising"])).toBe(true);
    const defaults = (await import("@/lib/consent-defaults.txt?raw")).default;
    expect(defaults).toContain(`Date.parse("${new Date(ASK_FIRST_PAUSED_UNTIL).toISOString().replace(".000", "")}")`);
  });
  it("does not send a page that became stale during permission lookup", async () => {
    const { saveChoices } = await import("@/lib/consent");
    saveChoices({ advertising: "granted" });
    const { sendMetaPageView } = await import("@/lib/meta-pixel");
    expect(await sendMetaPageView(() => false)).toBe(false);
    expect(window.fbq).toBeUndefined();
  });
  it("records the notice and retains acceptance evidence when withdrawing", async () => {
    const { saveNoticeChoices, CONSENT_NOTICE_VERSION } = await import("@/lib/consent-notice");
    saveNoticeChoices({ analytics: "denied", advertising: "granted" });
    saveNoticeChoices({ analytics: "denied", advertising: "denied" });
    const history = JSON.parse(localStorage.getItem("talva-consent-notices")!);
    expect(history).toHaveLength(2);
    expect(history[0]).toMatchObject({ version: CONSENT_NOTICE_VERSION, recipients: ["Lovable", "Meta"], choices: { advertising: "granted" } });
    expect(history[1]).toMatchObject({ choices: { advertising: "denied" } });
  });
});