import { expect, it } from "vitest";
import { regionSummary } from "@/components/pqc/report-copy";
import { pqcRegions } from "@/content/pqc-index";
import type { PqcLocale } from "@/lib/pqc-stats";

const regions = pqcRegions;

it("summarises the whole region first, in every locale", () => {
  for (const locale of ["en", "sv", "de"] as PqcLocale[]) {
    for (const region of regions) {
      const lines = regionSummary(region, locale);
      expect(lines.length).toBeGreaterThan(0);
      const hp = region.summary;
      expect(lines[0]).toContain(
        new Intl.NumberFormat(locale).format(hp.reachable - hp.hybrid_pqc),
      );
    }
  }
});

it("never names the catch-all industry bucket when comparing groups", () => {
  for (const region of regions) {
    const text = regionSummary(region, "sv").join(" ");
    expect(text).not.toContain("Teknik, industri & övriga branscher");
  }
});

it("compares two named sectors without claiming the range covers every row", () => {
  const stockholm = regions.find((r) => r.slug === "se110-stockholms-lan")!;
  for (const [locale, services, homepages] of [
    ["sv", "digitala tjänsterna", "startsidorna"],
    ["en", "online services", "homepages"],
    ["de", "Onlinedienste", "Startseiten"],
  ] as const) {
    const comparison = regionSummary(stockholm, locale).at(-1)!;
    expect(comparison).toContain(services);
    expect(comparison).toMatch(/56[.,]3/);
    expect(comparison).toMatch(/68[.,]4/);
    expect(comparison).not.toMatch(/45[.,]3|ranged|varierade|zwischen/);
    const hpOnly = regionSummary(
      { ...stockholm, operationalSummary: null },
      locale,
    ).at(-1)!;
    expect(hpOnly).toContain(homepages);
    expect(hpOnly).not.toContain(services);
  }
});
