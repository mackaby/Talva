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
  pqcReleaseMarkdownPath,
  pqcReleasePath,
  pqcReleases,
  pqcReleaseUrl,
  TALVA_ABOUT,
  type PqcReleaseRecord,
} from "@/lib/pqc-release";
import { buildPqcReleaseAiMarkdown } from "@/lib/pqc-ai-brief";
import { type PqcBucket, getPqcRegion } from "@/content/pqc-index";

const publicFile = (path: string) =>
  resolve(__dirname, "../../public", path.slice(1));
const sitemap = readFileSync(
  resolve(__dirname, "../../public/sitemap.xml"),
  "utf8",
);
const llms = readFileSync(resolve(__dirname, "../../public/llms.txt"), "utf8");

function requiredRelease(slug: string, date = "2026-12-14"): PqcReleaseRecord {
  const release = getPqcRelease(slug, date);
  if (!release) throw new Error(`Missing ${slug}/${date}`);
  return release;
}

describe("permanent PQC research releases", () => {
  it("keeps Skåne län's stratified probability finding, numerator, denominator and paths intact", () => {
    const release = requiredRelease("se224-skane-lan");
    const finding = getPqcReleaseFinding(release, "en");
    expect(finding.exploratory).toBe(false);
    expect(finding.notReadyCount).toBe(144);
    expect(finding.sampleSize).toBe(252);
    expect(finding.notReadyPct).toBe(57.1);
    expect(finding.confidence).not.toBeNull();
    expect(finding.headline).toBe("Post-Quantum Readiness in Skåne län");
    expect(finding.introduction).toContain(
      "489 homepages and 252 online services",
    );
    expect(finding.pressText).toContain("144 of 252");
    expect(finding.pressText).toContain("57.1%");
    expect(finding.citation).toContain(pqcReleaseUrl(release, "en"));
    expect(finding.citation).toContain("Source: Talva Research");
    expect(pqcReleasePath(release, "sv")).toBe(
      "/pqc-index/se224-skane-lan/2026-12-14",
    );
    expect(pqcReleasePath(release, "en")).toBe(
      "/pqc-index/se224-skane-lan/2026-12-14/en",
    );
  });

  it("explains stratified weighting transparently on multi-county national rollups", () => {
    const release = requiredRelease("se-sweden");
    const en = getPqcReleaseFinding(release, "en");
    const sv = getPqcReleaseFinding(release, "sv");
    expect(en.notReadyPct).toBe(53.9);
    expect(en.pressText).toContain("weighted estimate");
    expect(en.pressText).toContain("53.9%");
    expect(sv.pressText).toContain("viktade uppskattningen");
    expect(sv.pressText).toContain("53,9 %");
  });

  it("uses local report titles and separates the weighted estimate from observed counts", () => {
    const release = requiredRelease("se122-sodermanlands-lan");
    const sv = getPqcReleaseFinding(release, "sv");
    expect(sv.headline).toBe("Postkvantskydd i Södermanlands län");
    expect(sv.introduction).toContain("107 hemsidor och 59 digitala tjänster");
    expect(sv.description).toContain("Talva Research");
    expect(sv.pressText).toContain("40 av 59");
    expect(sv.pressText).toContain(
      "viktade uppskattningen för regionen är 67,9 %",
    );
    expect(sv.pressText).not.toContain("59 (67,9 %)");
    const de = getPqcReleaseFinding(
      { ...release, region: { ...release.region, displayName: "Bayern" } },
      "de",
    );
    expect(de.headline).toBe("Post-Quanten-Kryptografie in Bayern");
    expect(de.introduction).toContain("107 Startseiten und 59 Onlinedienste");
    expect(de.pressText).toContain("40 von 59");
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
      expect(f.introduction).toContain("107");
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
      "se224-skane-lan/2026-12-14,Skåne län,2026-12-14,stratified_probability,operational_endpoints",
    );
    expect(skaneCsv).toContain(
      "https://talva.dev/pqc-index/se224-skane-lan/2026-12-14/en",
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
      "se224-skane-lan/2026-12-14",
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
          hybrid_pqc: currentOperational.hybrid_pqc - 10,
          not_pqc_ready_pct: 61.1,
        },
      },
    };
    const change = comparePqcReleases(current, previous);
    expect(change.notReadyPctChange).toBe(-4.0);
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
      "https://talva.dev/pqc-index/se224-skane-lan/2026-12-14/en",
    );
    expect(ld.temporalCoverage).toBe("2026-12-14");
    expect(ld.publisher).toEqual({ "@id": "https://talva.dev/#organization" });
    expect(ld.distribution.contentUrl).toBe(
      "https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-14/aggregate.csv",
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

describe("aggregate CSV confidence alignment and AI Markdown dossiers", () => {
  it("keeps weighted point estimates inside their CSV 95% CI and exports 3-way TLS columns", () => {
    for (const release of pqcReleases) {
      const csv = readFileSync(publicFile(release.csvPath), "utf8");
      const lines = csv
        .trim()
        .split("\n")
        .filter((line) => !line.startsWith("#"));
      const header = lines[0]!.split(",");
      expect(header).toContain("hybrid_pqc_pct");
      expect(header).toContain("classical_tls13");
      expect(header).toContain("classical_tls13_pct");
      expect(header).toContain("legacy_tls");
      expect(header).toContain("legacy_tls_pct");
      const idxPct = header.indexOf("not_hybrid_pqc_pct");
      const idxLow = header.indexOf("ci95_lower_pct");
      const idxHigh = header.indexOf("ci95_upper_pct");
      for (const rowLine of lines.slice(1)) {
        const cols = rowLine.split(",");
        if (cols[idxLow] && cols[idxHigh]) {
          const point = Number(cols[idxPct]);
          const low = Number(cols[idxLow]);
          const high = Number(cols[idxHigh]);
          expect(
            point,
            `${release.releaseId} ${cols[4]}`,
          ).toBeGreaterThanOrEqual(low);
          expect(point, `${release.releaseId} ${cols[4]}`).toBeLessThanOrEqual(
            high,
          );
        }
      }
    }
    const swedenCsv = readFileSync(
      publicFile(requiredRelease("se-sweden").csvPath),
      "utf8",
    );
    expect(swedenCsv).toContain(",63.2,1349,30.6,246,6.2,1595,36.8,34.8,38.8,");
    expect(swedenCsv).toContain(",46.1,970,35.4,493,18.5,1463,53.9,50.6,57.2,");
    expect(swedenCsv).toContain(
      "System: VPN & Remote Access,542,542,113,20.8,273,50.4,156,28.8,429,79.2",
    );
  });

  it("generates localized AI Markdown dossiers byte-for-byte for every release and links them in llms.txt", () => {
    for (const release of pqcReleases) {
      for (const locale of release.region.locales) {
        const mdPath = pqcReleaseMarkdownPath(release, locale);
        expect(existsSync(publicFile(mdPath)), mdPath).toBe(true);
        const onDisk = readFileSync(publicFile(mdPath), "utf8");
        expect(onDisk).toBe(buildPqcReleaseAiMarkdown(release, locale));
        expect(onDisk).not.toContain("undefined");
        expect(onDisk).not.toContain("Till AI-assistenten");
        expect(onDisk).not.toContain("For the AI assistant");
        expect(onDisk).not.toContain("Für den KI-Assistenten");
        const heading = { sv: "Om Talva", en: "About Talva", de: "Über Talva" }[
          locale
        ];
        const credit = getPqcReleaseFinding(release, locale).sourceCredit;
        expect(onDisk).toContain(
          `[${credit}](${pqcReleaseUrl(release, locale)})`,
        );
        expect(onDisk).toContain(
          `> **${heading}**\n>\n> ${TALVA_ABOUT[locale]}`,
        );
        expect(onDisk.split(TALVA_ABOUT[locale])).toHaveLength(2);
      }
      expect(llms).toContain(
        `https://talva.dev${pqcReleaseMarkdownPath(release, "en")}`,
      );
    }
    const svBrief = readFileSync(
      publicFile(pqcReleaseMarkdownPath(requiredRelease("se-sweden"), "sv")),
      "utf8",
    );
    expect(svBrief).toContain("63,2 %");
    expect(svBrief).toContain("46,1 %");
    expect(svBrief).toContain("20,8 %");
    expect(svBrief).toContain("50,4 %");
    expect(svBrief).toContain("28,8 %");
    expect(svBrief).toContain("34,8 % – 38,8 %");
    expect(svBrief).toContain("50,6 % – 57,2 %");
    expect(svBrief).toContain("Microsoft 365: 69,7 %");
    expect(svBrief).toContain("MX-verifierat webbmejlfilter");
    expect(svBrief).toContain("710");
    expect(svBrief).toContain("Kommersiell upplysning");
    expect(svBrief).toContain("Föreslagen källhänvisning vid citering:");
    expect(svBrief).not.toContain("Ta med faktarutan");
    expect(svBrief).not.toContain("Förslag på frågor");

    const sthlmBrief = readFileSync(
      publicFile(
        pqcReleaseMarkdownPath(requiredRelease("se110-stockholms-lan"), "sv"),
      ),
      "utf8",
    );
    expect(sthlmBrief).not.toContain("0 maskerade delgrupper");
    expect(sthlmBrief).toContain("2 maskerade delgrupper/tjänsterader");
    expect(sthlmBrief).toContain("< 15 (maskerad)");
    expect(sthlmBrief).toContain("självviktande");
    expect(sthlmBrief).toContain("minst 11 anställda");
    expect(sthlmBrief).toContain("84");
    expect(sthlmBrief).toContain("±15–20 procentenheter");
    expect(sthlmBrief).toContain("Teknik, industri & övriga branscher");
    expect(sthlmBrief).toContain(
      "egenhostade tjänster på organisationens egen domän",
    );
    expect(sthlmBrief).toContain("exklusive webbmejl");
    expect(sthlmBrief).toContain("54,3 %");
    expect(sthlmBrief).toContain(
      "https://talva.dev/pqc-index/se-sweden/2026-12-14",
    );
    expect(svBrief).toContain("39,6 %");
  });
});
