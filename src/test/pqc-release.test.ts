import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import {
  buildPqcReleaseCsv,
  pqcReferenceFiles,
  comparePqcReleases,
  getLatestPqcRelease,
  getPqcRelease,
  getPqcReleaseFinding,
  getPqcReleaseHistory,
  mergePqcReleaseArchive,
  pqcReleaseDatasetLd,
  pqcReleasePath,
  pqcReleases,
  pqcReleaseUrl,
  type PqcReleaseRecord,
} from "@/lib/pqc-release";
import { type PqcBucket, getPqcRegion } from "@/content/pqc-index";

const publicFile = (path: string) =>
  resolve(__dirname, "../../public", path.slice(1));
const sitemap = readFileSync(
  resolve(__dirname, "../../public/sitemap.xml"),
  "utf8",
);
const llms = readFileSync(resolve(__dirname, "../../public/llms.txt"), "utf8");

function requiredRelease(slug: string, date = "2026-12-13"): PqcReleaseRecord {
  const release = getPqcRelease(slug, date);
  if (!release) throw new Error(`Missing ${slug}/${date}`);
  return release;
}

describe("permanent PQC research releases", () => {
  it("keeps Skåne län's stratified probability finding, numerator, denominator and paths intact", () => {
    const release = requiredRelease("se224-skane-lan");
    const finding = getPqcReleaseFinding(release, "en");
    expect(finding.exploratory).toBe(false);
    expect(finding.notReadyCount).toBe(153);
    expect(finding.sampleSize).toBe(246);
    expect(finding.notReadyPct).toBe(62.2);
    expect(finding.confidence).not.toBeNull();
    expect(finding.headline).toBe("Post-Quantum Readiness in Skåne län");
    expect(finding.introduction).toContain(
      "479 homepages and 246 online services",
    );
    expect(finding.pressText).toContain("153 of 246");
    expect(finding.pressText).toContain("62.2%");
    expect(finding.citation).toContain(pqcReleaseUrl(release, "en"));
    expect(finding.citation).toContain("Source: Talva Research");
    expect(pqcReleasePath(release, "sv")).toBe(
      "/pqc-index/se224-skane-lan/2026-12-13",
    );
    expect(pqcReleasePath(release, "en")).toBe(
      "/pqc-index/se224-skane-lan/2026-12-13/en",
    );
  });

  it("explains stratified weighting transparently on multi-county national rollups", () => {
    const release = requiredRelease("se-sweden");
    const en = getPqcReleaseFinding(release, "en");
    const sv = getPqcReleaseFinding(release, "sv");
    expect(en.notReadyPct).toBe(58.8);
    expect(en.pressText).toContain("weighted estimate");
    expect(en.pressText).toContain("58.8%");
    expect(sv.pressText).toContain("viktade uppskattningen");
    expect(sv.pressText).toContain("58,8 %");
  });

  it("uses local report titles and separates the weighted estimate from observed counts", () => {
    const release = requiredRelease("se122-sodermanlands-lan");
    const sv = getPqcReleaseFinding(release, "sv");
    expect(sv.headline).toBe("Postkvantskydd i Södermanlands län");
    expect(sv.introduction).toContain("108 hemsidor och 58 digitala tjänster");
    expect(sv.description).toContain("Talva Research");
    expect(sv.pressText).toContain("41 av 58");
    expect(sv.pressText).toContain(
      "viktade uppskattningen för regionen är 70,8 %",
    );
    expect(sv.pressText).not.toContain("58 (70,8 %)");
    const de = getPqcReleaseFinding(
      { ...release, region: { ...release.region, displayName: "Bayern" } },
      "de",
    );
    expect(de.headline).toBe("Post-Quanten-Kryptografie in Bayern");
    expect(de.introduction).toContain("108 Startseiten und 58 Onlinedienste");
    expect(de.pressText).toContain("41 von 58");
    expect(de.pressText).toContain("gewichtete Schätzwert");
  });

  it("defines homepages and gives familiar service examples before the results", () => {
    const release = requiredRelease("se122-sodermanlands-lan");
    for (const [locale, page, examples] of [
      ["sv", "hemsida", ["inloggningssidor", "kundportaler", "webbmejl"]],
      ["en", "main page", ["sign-in pages", "customer portals", "webmail"]],
      ["de", "Startseite", ["Anmeldeseiten", "Kundenportale", "Webmail"]],
    ] as const) {
      const { introduction } = getPqcReleaseFinding(release, locale);
      expect(introduction).toContain(page);
      for (const example of examples) expect(introduction).toContain(example);
    }
  });

  it("keeps exploratory homepage-only copy scoped to the sample", () => {
    const r = requiredRelease("se122-sodermanlands-lan");
    const release: PqcReleaseRecord = {
      ...r,
      region: {
        ...r.region,
        operationalSummary: null,
        samplingMetadata: {
          ...r.region.samplingMetadata,
          samplingMethod: "exploratory_snapshot",
        },
      },
    };
    for (const locale of ["en", "sv", "de"] as const) {
      const f = getPqcReleaseFinding(release, locale);
      expect(f.introduction).toContain("108");
      expect(f.introduction + f.pressText).not.toMatch(
        /tjänst|dienst|services|weighted|viktad|gewichtet|webb?mail|webbmejl|startsid/i,
      );
      expect(f.pressText).toMatch(/sample|urval|Stichprobe/);
    }
  });

  it("credits each localized release and identifies the publisher separately from the measurement", () => {
    for (const release of pqcReleases) {
      for (const locale of release.region.locales) {
        const f = getPqcReleaseFinding(release, locale);
        const url = pqcReleaseUrl(release, locale);
        const files = pqcReferenceFiles(release, locale);
        for (const value of [f.citation, files.bib, files.ris]) {
          expect(value).toContain(url);
          expect(value).toContain("Talva Research");
          expect(value).toMatch(/app platform|appplattform|App-Plattform/i);
          expect(value).toMatch(
            /post-quantum security|postkvantsäkerhet|Post-Quanten-Sicherheit/i,
          );
        }
        expect(f.citation).toContain(release.releaseDate);
        expect(f.pressText).not.toMatch(/platform|plattform/i);
        expect(f.pressText).toContain(
          locale === "en"
            ? release.region.displayNameEn
            : release.region.displayName,
        );
        expect(f.pressText).toContain("ML-KEM");
        expect(f.pressText).toContain("Talva Research");
        expect(f.headline).toContain(
          locale === "en"
            ? release.region.displayNameEn
            : release.region.displayName,
        );
        expect(f.headline).not.toMatch(/%|ML-KEM/);
        if (locale === "en") expect(llms).toContain(f.pressText);
        expect(pqcReleaseDatasetLd(release, locale).citation).toEqual(
          f.citation,
        );
      }
    }
  });

  it("creates one dated snapshot for every current regional measurement and purges old test fixtures", () => {
    expect(pqcReleases).toHaveLength(31);
    expect(getPqcRegion("skane-oresund")).toBeUndefined();
    expect(getPqcRegion("us-texas")).toBeUndefined();
    for (const release of pqcReleases) {
      const current = getPqcRegion(release.region.slug);
      expect(current).toBeDefined();
      expect(getLatestPqcRelease(current!).releaseId).toBe(release.releaseId);
      expect(getPqcReleaseHistory(release.region.slug)[0]?.releaseId).toBe(
        release.releaseId,
      );
      expect(existsSync(publicFile(release.csvPath))).toBe(true);
      expect(existsSync(publicFile(release.shareImage))).toBe(true);
      for (const locale of release.region.locales) {
        expect(sitemap).toContain(
          `<loc>https://talva.dev${pqcReleasePath(release, locale)}</loc>`,
        );
        expect(
          existsSync(publicFile(release.region.charts[locale]!.svg!)),
        ).toBe(true);
        expect(
          existsSync(publicFile(release.region.charts[locale]!.png!)),
        ).toBe(true);
      }
      expect(llms).toContain(
        `https://talva.dev${pqcReleasePath(release, "en")}`,
      );
    }
  });

  it("generates every aggregate CSV byte-for-byte from its dated release snapshot", () => {
    for (const release of pqcReleases) {
      expect(readFileSync(publicFile(release.csvPath), "utf8")).toBe(
        buildPqcReleaseCsv(release),
      );
    }
    const skaneCsv = readFileSync(
      publicFile(requiredRelease("se224-skane-lan").csvPath),
      "utf8",
    );
    expect(skaneCsv).toContain(
      "se224-skane-lan/2026-12-13,Skåne län,2026-12-13,stratified_probability,operational_endpoints",
    );
    expect(skaneCsv).toContain(
      "https://talva.dev/pqc-index/se224-skane-lan/2026-12-13/en",
    );
  });

  it("retains earlier dated releases and correction records during regeneration", () => {
    const current = requiredRelease("se224-skane-lan");
    const previous: PqcReleaseRecord = {
      ...current,
      releaseId: "se224-skane-lan/2026-11-01",
      releaseDate: "2026-11-01",
      corrections: [
        {
          correctedAt: "2026-11-02",
          note: { en: "Clarified the sampling scope." },
        },
      ],
    };
    const merged = mergePqcReleaseArchive(
      [previous, current],
      [{ ...current, corrections: [] }],
    );
    expect(merged.map((release) => release.releaseId)).toEqual([
      "se224-skane-lan/2026-11-01",
      "se224-skane-lan/2026-12-13",
    ]);
    const regenerated = mergePqcReleaseArchive(
      [{ ...current, corrections: previous.corrections }],
      [{ ...current, corrections: [] }],
    );
    expect(regenerated[0]?.corrections).toEqual(previous.corrections);
  });

  it("shows the exact monthly change against the preceding comparable measurement", () => {
    const current = requiredRelease("se224-skane-lan");
    const currentOperational = current.region.operationalSummary;
    if (!currentOperational) throw new Error("Missing Skåne operational data");
    const previous: PqcReleaseRecord = {
      ...current,
      releaseId: "se224-skane-lan/2026-11-13",
      releaseDate: "2026-11-13",
      region: {
        ...current.region,
        scannedAtUtc: "2026-11-13T16:00:00Z",
        operationalSummary: {
          ...currentOperational,
          hybrid_pqc: 83,
          not_pqc_ready_pct: 66.3,
        },
      },
    };
    const change = comparePqcReleases(current, previous);
    expect(change.notReadyPctChange).toBe(-4.1);
    expect(change.notReadyCountChange).toBe(-10);
    expect(change.sampleSizeChange).toBe(0);
    expect(change.sameLayer).toBe(true);
    expect(change.sameSamplingMethod).toBe(true);
    expect(change.sameCohort).toBe(true);
  });

  it("withholds a direct comparison when the sampling method changes", () => {
    const current = requiredRelease("se224-skane-lan");
    const previous: PqcReleaseRecord = {
      ...current,
      releaseId: "se224-skane-lan/2026-11-13",
      releaseDate: "2026-11-13",
      region: {
        ...current.region,
        samplingMetadata: {
          ...current.region.samplingMetadata,
          samplingMethod: "exploratory_snapshot",
        },
      },
    };
    expect(comparePqcReleases(current, previous).sameSamplingMethod).toBe(
      false,
    );
  });

  it("creates share cards at the required social-preview size", async () => {
    for (const release of pqcReleases) {
      const metadata = await sharp(publicFile(release.shareImage)).metadata();
      expect(metadata.width).toBe(1200);
      expect(metadata.height).toBe(630);
    }
  });

  it("connects Dataset metadata to the dated URL, geography, measurement date and direct CSV", () => {
    const release = requiredRelease("se224-skane-lan");
    const ld = pqcReleaseDatasetLd(release, "en");
    expect(ld.url).toBe(
      "https://talva.dev/pqc-index/se224-skane-lan/2026-12-13/en",
    );
    expect(ld.temporalCoverage).toBe("2026-12-13");
    expect(ld.publisher).toEqual({ "@id": "https://talva.dev/#organization" });
    expect(ld.distribution.contentUrl).toBe(
      "https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-13/aggregate.csv",
    );
    expect(ld.description).toEqual(
      getPqcReleaseFinding(release, "en").pressText,
    );

    const corrected = {
      ...release,
      corrections: [
        {
          correctedAt: "2026-12-15",
          note: { en: "Corrected the sample label." },
        },
      ],
    };
    expect(pqcReleaseDatasetLd(corrected, "en").dateModified).toBe(
      "2026-12-15",
    );
  });

  it("keeps the public archive aggregate-only", () => {
    const raw = readFileSync(
      resolve(__dirname, "../content/pqc-releases.json"),
      "utf8",
    );
    for (const forbidden of [
      '"endpoints"',
      '"probed_host"',
      '"registry_id"',
      '"org_name"',
      '"domain"',
    ]) {
      expect(raw).not.toContain(forbidden);
    }
  });
});

it("enforces n>=15 small-cell suppression and reconciles every published breakdown against totals", () => {
  for (const { releaseId, region } of pqcReleases) {
    const op = region.operationalSummary;
    const sup = region.samplingMetadata.suppressedBreakdowns;
    const minCell = region.samplingMetadata.minSubgroupCellN ?? 15;
    const reconcile = (
      rows: (PqcBucket | null)[],
      total: PqcBucket,
      hasSuppressed: boolean,
      label: string,
    ) => {
      if (!rows.length) return;
      for (const field of [
        "sampled",
        "reachable",
        "unreachable",
        "hybrid_pqc",
        "classical_tls13",
        "legacy_tls",
      ] as const) {
        const sum = rows.reduce((n, row) => n + (row?.[field] ?? 0), 0);
        if (hasSuppressed) {
          expect(sum, `${releaseId} ${label} ${field}`).toBeLessThanOrEqual(
            total[field],
          );
        } else {
          expect(sum, `${releaseId} ${label} ${field}`).toBe(total[field]);
        }
      }
      for (const row of rows) {
        if (!row) continue;
        expect(
          row.reachable,
          `${releaseId} ${label} min_cell`,
        ).toBeGreaterThanOrEqual(minCell);
      }
      for (const row of [...rows, total]) {
        if (!row) continue;
        expect(row.reachable + row.unreachable, releaseId).toBe(row.sampled);
        expect(
          row.hybrid_pqc + row.classical_tls13 + row.legacy_tls,
          releaseId,
        ).toBe(row.reachable);
      }
    };
    expect(region.summary.sampled, releaseId).toBe(
      region.samplingMetadata.sampledN,
    );
    reconcile(
      region.sectors,
      region.summary,
      (sup?.sectors ?? 0) > 0,
      "sector homepages",
    );
    reconcile(
      region.tiers,
      region.summary,
      (sup?.tiers ?? 0) > 0,
      "tier homepages",
    );
    if (op) {
      reconcile(
        region.sectors.map((row) => row.operational),
        op,
        true,
        "sector services",
      );
      reconcile(
        region.tiers.map((row) => row.operational),
        op,
        true,
        "tier services",
      );
      reconcile(
        region.operationalCategories,
        op,
        (sup?.operationalCategories ?? 0) > 0,
        "service type",
      );
    }
  }
});
