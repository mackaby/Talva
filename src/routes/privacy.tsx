import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead({ title: "Privacy and cookie choices — Talva", description: "How Talva uses website analytics and Meta advertising, and how to change your privacy choices.", path: "/privacy" }),
  component: Privacy,
});

function Privacy() {
  return <SiteLayout><article className="mx-auto max-w-3xl px-6 py-16">
    <p className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">Privacy · Updated 15 December 2026</p>
    <h1 className="mb-8 font-display text-4xl font-bold">Privacy and cookie choices</h1>
    <div className="prose-talva">
      <p>This notice describes tracking on the Talva website. Hosted signup forms provide their own information about the details you submit.</p>
      <h2>Website analytics</h2>
      <p>Lovable provides website analytics. We count visits without identifying you. Your analytics choice controls additional click measurement. Basic visit counting continues when you reject optional analytics.</p>
      <h2>Advertising and Meta</h2>
      <p>We use Meta Pixel to measure page views and create audiences for relevant Facebook and Instagram advertising. When advertising tracking is permitted, Meta receives information about your visit, including the page URL, browser and device information, network address and advertising cookie identifiers. Meta may associate this information with your Meta account and use it for advertising measurement and personalization under its own policies.</p>
      <p>We do not send signup form contents, email addresses or names to Meta through this website’s Pixel. Opening a signup form is not reported as a completed signup. This setup sends page views, not confirmed signup conversions.</p>
      <h2>Your choices</h2>
      <p>Until 22 December 2026 we are running a short measurement test. During it we do not ask first: click measurement and Meta Pixel run for all visitors, in every region, unless you reject them in Cookie settings or your browser sends a Global Privacy Control signal. After that date the regional rule below applies again.</p>
      <p>In consent-required regions, including the EU/EEA, UK, Switzerland and Canada, Meta Pixel stays off until you accept advertising. If we cannot determine your region, we ask first. Elsewhere, advertising tracking may run unless you reject it. Your browser’s Global Privacy Control signal overrides acceptance.</p>
      <p>Use Cookie settings at the bottom of any page to choose analytics and advertising separately or reject both. Withdrawing advertising permission stops new Meta events and clears the website’s Meta cookies where accessible. It cannot recall information already received by Meta. A choice applies to this browser, not all of your devices.</p>
      <h2>Cookies and stored choices</h2>
      <p>Strictly necessary hosting cookies keep the site operating. Meta may use _fbp and _fbc advertising cookies when advertising is permitted. We store your choices and a dated record of the notice, purposes and recipients in your browser. Accepted choices last up to one year; we may ask again after a refusal has lasted 183 days. An expired refusal never turns tracking back on by itself.</p>
      <h2>Further information</h2>
      <p>See <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">Meta’s Privacy Policy</a> and <a href="https://www.facebook.com/legal/technology_terms" target="_blank" rel="noopener noreferrer">Meta’s Business Tools Terms</a> for Meta’s processing and responsibilities.</p>
    </div>
  </article></SiteLayout>;
}