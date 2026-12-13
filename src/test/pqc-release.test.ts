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

function requiredRelease(slug: string, date = "2026-12-07"): PqcReleaseRecord {
  const release = getPqcRelease(slug, date);
  if (!release) throw new Error(`Missing ${slug}/${date}`);
  return release;
}

describe("permanent PQC research releases", () => {
  it("keeps Austin's exploratory finding, numerator, denominator and scope intact", () => {
    const release = requiredRelease("us-texas");
    const finding = getPqcReleaseFinding(release, "en");
    expect(finding.exploratory).toBe(true);
    expect(finding.notReadyCount).toBe(17);
    expect(finding.sampleSize).toBe(43);
    expect(finding.notReadyPct).toBe(39.5);
    expect(finding.confidence).toBeNull();
    expect(finding.headline).toBe(
      "17 of 43 services tested in Central Texas & Austin did not use hybrid ML-KEM",
    );
    expect(finding.opening).toContain(
      "In a Talva Research exploratory snapshot measured on 7 December 2026, 17 of 43 operational endpoints",
    );
    expect(finding.chartCaption).toContain("exploratory snapshot");
    expect(finding.pressText).toContain("17 of 43");
    expect(finding.pressText).toContain("exploratory");
    expect(finding.description).toContain(finding.pressText);
    expect(finding.citation).toContain(pqcReleaseUrl(release, "en"));
    expect(finding.citation).toContain("Source: Talva Research");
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
            /post-quantum readiness|postkvantberedskap|Post-Quanten-Kryptografie/i,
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
        expect(pqcReleaseDatasetLd(release, locale).citation).toEqual(
          f.citation,
        );
      }
    }
  });

  it("keeps the original endpoint interval out of the press copy", () => {
    const finding = getPqcReleaseFinding(
      requiredRelease("skane-oresund"),
      "en",
    );
    expect(finding.notReadyCount).toBe(149);
    expect(finding.sampleSize).toBe(249);
    expect(finding.notReadyPct).toBe(59.8);
    expect(finding.exploratory).toBe(false);
    expect(finding.confidence).not.toBeNull();
    expect(finding.chartCaption).not.toContain("95% CI");
    expect(finding.pressText).toContain("149 of 249");
    expect(finding.pressText).toContain("59.8%");
    expect(pqcReleasePath(requiredRelease("skane-oresund"), "sv")).toBe(
      "/pqc-index/skane-oresund/2026-12-07",
    );
    expect(pqcReleasePath(requiredRelease("skane-oresund"), "en")).toBe(
      "/pqc-index/skane-oresund/2026-12-07/en",
    );
  });

  it("creates one dated snapshot for every current regional measurement", () => {
    expect(pqcReleases).toHaveLength(12);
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
    const austin = readFileSync(
      publicFile(requiredRelease("us-texas").csvPath),
      "utf8",
    );
    expect(austin).toContain(
      "us-texas/2026-12-07,Central Texas & Austin,2026-12-07,exploratory_snapshot,operational_endpoints",
    );
    expect(austin).toContain(
      ",43,26,17,39.5,,,Talva Research,https://talva.dev/pqc-index/us-texas/2026-12-07",
    );
  });

  it("retains earlier dated releases and correction records during regeneration", () => {
    const current = requiredRelease("us-texas");
    const previous: PqcReleaseRecord = {
      ...current,
      releaseId: "us-texas/2026-11-01",
      releaseDate: "2026-11-01",
      corrections: [
        {
          correctedAt: "2026-11-02",
          note: { en: "Clarified the exploratory scope." },
        },
      ],
    };
    const merged = mergePqcReleaseArchive(
      [previous, current],
      [{ ...current, corrections: [] }],
    );
    expect(merged.map((release) => release.releaseId)).toEqual([
      "us-texas/2026-11-01",
      "us-texas/2026-12-07",
    ]);
    expect(
      merged.find((release) => release.releaseId === current.releaseId)
        ?.corrections,
    ).toEqual(current.corrections);
    const regenerated = mergePqcReleaseArchive(
      [{ ...current, corrections: previous.corrections }],
      [{ ...current, corrections: [] }],
    );
    expect(regenerated[0]?.corrections).toEqual(previous.corrections);
  });

  it("shows the exact monthly change against the preceding comparable measurement", () => {
    const current = requiredRelease("us-texas");
    const currentOperational = current.region.operationalSummary;
    if (!currentOperational) throw new Error("Missing Austin operational data");
    const previous: PqcReleaseRecord = {
      ...current,
      releaseId: "us-texas/2026-11-07",
      releaseDate: "2026-11-07",
      region: {
        ...current.region,
        scannedAtUtc: "2026-11-07T16:00:00Z",
        operationalSummary: {
          ...currentOperational,
          hybrid_pqc: 20,
          not_pqc_ready_pct: 53.5,
        },
      },
    };
    const change = comparePqcReleases(current, previous);
    expect(change.notReadyPctChange).toBe(-14);
    expect(change.notReadyCountChange).toBe(-6);
    expect(change.sampleSizeChange).toBe(0);
    expect(change.sameLayer).toBe(true);
    expect(change.sameSamplingMethod).toBe(true);
    expect(change.sameCohort).toBe(true);
  });

  it("withholds a direct comparison when the sampling method changes", () => {
    const current = requiredRelease("us-texas");
    const previous: PqcReleaseRecord = {
      ...current,
      releaseId: "us-texas/2026-11-07",
      releaseDate: "2026-11-07",
      region: {
        ...current.region,
        samplingMetadata: {
          ...current.region.samplingMetadata,
          samplingMethod: "stratified_probability",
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
    const release = requiredRelease("us-texas");
    const ld = pqcReleaseDatasetLd(release, "en");
    expect(ld.url).toBe("https://talva.dev/pqc-index/us-texas/2026-12-07");
    expect(ld.temporalCoverage).toBe("2026-12-07");
    expect(ld.publisher).toEqual({ "@id": "https://talva.dev/#organization" });
    expect(ld.distribution.contentUrl).toBe(
      "https://talva.dev/pqc-index/releases/us-texas/2026-12-07/aggregate.csv",
    );
    expect(ld.description).toContain("Exploratory snapshot");

    const corrected = {
      ...release,
      corrections: [
        {
          correctedAt: "2026-12-10",
          note: { en: "Corrected the sample label." },
        },
      ],
    };
    expect(pqcReleaseDatasetLd(corrected, "en").dateModified).toBe(
      "2026-12-10",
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

it("reconciles each local breakdown separately against its dated measurement", () => {
  for (const { releaseId, region } of pqcReleases) {
    const op = region.operationalSummary;
    const reconcile = (
      rows: (PqcBucket | null)[],
      total: PqcBucket,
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
        expect(
          rows.reduce((n, row) => n + (row?.[field] ?? 0), 0),
          `${releaseId} ${label} ${field}`,
        ).toBe(total[field]);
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
    for (const [name, rows] of [
      ["sector", region.sectors],
      ["tier", region.tiers],
    ] as const) {
      reconcile(rows, region.summary, name + " homepages");
      if (op)
        reconcile(
          rows.map((row) => row.operational),
          op,
          name + " services",
        );
    }
    if (op) reconcile(region.operationalCategories, op, "service type");
  }
});
