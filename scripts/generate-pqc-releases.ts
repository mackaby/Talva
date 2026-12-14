#!/usr/bin/env bun
/** Generates immutable dated PQC release snapshots, aggregate CSV, and share cards. */
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import {
  pqcSourceMeasurements,
  type PqcChartAssets,
} from "../src/content/pqc-index";
import {
  buildPqcReleaseCsv,
  createReleaseRecord,
  getPqcReleaseFinding,
  mergePqcReleaseArchive,
  pqcReleaseMarkdownPath,
  pqcReleasePath,
  type PqcReleaseRecord,
} from "../src/lib/pqc-release";
import { buildPqcReleaseAiMarkdown } from "../src/lib/pqc-ai-brief";
import type { PqcLocale } from "../src/lib/pqc-stats";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ARCHIVE_PATH = resolve(ROOT, "src/content/pqc-releases.json");
const SITEMAP_PATH = resolve(ROOT, "public/sitemap.xml");
const LLMS_PATH = resolve(ROOT, "public/llms.txt");
const START = "PQC_RELEASES_START";
const END = "PQC_RELEASES_END";

function safePart(value: string, label: string) {
  if (!/^[a-z0-9-]+$/.test(value)) throw new Error(`Unsafe ${label}: ${value}`);
}

function xml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
      })[character] ?? character,
  );
}

async function copyAsset(source: string, destination: string) {
  mkdirSync(dirname(destination), { recursive: true });
  if (/^https:\/\//.test(source)) {
    const response = await fetch(source);
    if (!response.ok)
      throw new Error(`Asset ${source}: HTTP ${response.status}`);
    writeFileSync(destination, Buffer.from(await response.arrayBuffer()));
    return;
  }
  const localPath = resolve(ROOT, "public", source.replace(/^\//, ""));
  if (!existsSync(localPath)) throw new Error(`Missing chart asset: ${source}`);
  writeFileSync(destination, readFileSync(localPath));
}

function wrapFinding(text: string, max = 47) {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    if (`${line} ${word}`.trim().length > max && line) {
      lines.push(line);
      line = word;
    } else line = `${line} ${word}`.trim();
  }
  if (line) lines.push(line);
  return lines.slice(0, 4);
}

function shareSvg(release: PqcReleaseRecord) {
  const finding = getPqcReleaseFinding(release, "en");
  const lines = wrapFinding(finding.headline);
  const headline = lines
    .map(
      (line, index) =>
        `<text x="72" y="${196 + index * 58}" class="headline">${xml(line)}</text>`,
    )
    .join("");
  const badge = finding.exploratory
    ? "EXPLORATORY SNAPSHOT"
    : "STRATIFIED PROBABILITY STUDY";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <style>
    .headline { fill: #f1f5f9; font: 700 42px Arial, sans-serif; }
    .label { fill: #60a5fa; font: 700 18px Arial, sans-serif; letter-spacing: 2px; }
    .body { fill: #b6c2d2; font: 24px Arial, sans-serif; }
    .small { fill: #94a3b8; font: 20px Arial, sans-serif; }
  </style>
  <rect width="1200" height="630" fill="#080f1d"/>
  <rect x="0" y="0" width="12" height="630" fill="#3b82f6"/>
  <text x="72" y="78" class="label">TALVA RESEARCH · POST-QUANTUM READINESS INDEX</text>
  <text x="72" y="126" class="body">${xml(release.region.displayNameEn)} · ${release.releaseDate}</text>
  ${headline}
  <text x="72" y="474" class="label">${badge}</text>
  <text x="72" y="526" class="body">Sample: ${finding.notReadyCount} of ${finding.sampleSize} ${finding.layer === "operational" ? "operational endpoints" : "public homepages"} did not negotiate hybrid PQC TLS.</text>
  <text x="72" y="580" class="small">Source: Talva Research · Aggregate data only · talva.dev</text>
</svg>`;
}

function replaceBlock(
  filePath: string,
  markerStart: string,
  markerEnd: string,
  body: string,
  closing?: string,
) {
  const current = readFileSync(filePath, "utf8");
  const block = `${markerStart}\n${body.trimEnd()}\n${markerEnd}`;
  const pattern = new RegExp(`${markerStart}[\\s\\S]*?${markerEnd}`);
  const next = pattern.test(current)
    ? current.replace(pattern, block)
    : closing
      ? current.replace(closing, `${block}\n${closing}`)
      : `${current.trimEnd()}\n\n${block}\n`;
  writeFileSync(filePath, next);
}

const REPLACE_MODE =
  process.argv.includes("--replace") || process.env.TALVA_PQC_REPLACE === "1";

async function main() {
  const releasesRoot = resolve(ROOT, "public/pqc-index/releases");
  if (REPLACE_MODE && existsSync(releasesRoot)) {
    for (const entry of readdirSync(releasesRoot)) {
      rmSync(resolve(releasesRoot, entry), { recursive: true, force: true });
    }
  }
  const existing =
    !REPLACE_MODE && existsSync(ARCHIVE_PATH)
      ? (JSON.parse(readFileSync(ARCHIVE_PATH, "utf8"))
          .releases as PqcReleaseRecord[])
      : [];
  const byId = new Map(existing.map((release) => [release.releaseId, release]));
  const generated: PqcReleaseRecord[] = [];

  for (const region of pqcSourceMeasurements) {
    safePart(region.slug, "region slug");
    const base = createReleaseRecord(region);
    safePart(base.releaseDate, "release date");
    const previous = byId.get(base.releaseId);
    const releaseDir = resolve(
      ROOT,
      "public",
      `pqc-index/releases/${region.slug}/${base.releaseDate}`,
    );
    const charts: Partial<Record<PqcLocale, PqcChartAssets>> = {};

    for (const locale of region.locales) {
      const assets = region.charts[locale] ?? region.charts.en;
      if (!assets) continue;
      const next: PqcChartAssets = { svg: null, png: null };
      for (const extension of ["svg", "png"] as const) {
        const source = assets[extension];
        if (!source) continue;
        const filename = `chart_${locale}.${extension}`;
        await copyAsset(source, resolve(releaseDir, filename));
        next[extension] =
          `/pqc-index/releases/${region.slug}/${base.releaseDate}/${filename}`;
      }
      charts[locale] = next;
    }

    const release: PqcReleaseRecord = {
      ...base,
      region: { ...region, charts },
      corrections: previous?.corrections ?? [],
    };
    mkdirSync(releaseDir, { recursive: true });
    writeFileSync(
      resolve(releaseDir, "aggregate.csv"),
      buildPqcReleaseCsv(release),
    );
    for (const locale of release.region.locales) {
      writeFileSync(
        resolve(releaseDir, `report_${locale}.md`),
        buildPqcReleaseAiMarkdown(release, locale),
      );
    }
    await sharp(Buffer.from(shareSvg(release)))
      .png({ compressionLevel: 9 })
      .toFile(resolve(releaseDir, "share.png"));
    byId.set(release.releaseId, release);
    generated.push(release);
  }

  const releases = mergePqcReleaseArchive(existing, generated);
  writeFileSync(
    ARCHIVE_PATH,
    `${JSON.stringify({ schemaVersion: 1, releases }, null, 2)}\n`,
  );

  const rollingSlugs = [...new Set(releases.map((r) => r.region.slug))].sort();
  const latestDateBySlug = new Map<string, string>();
  for (const r of releases) {
    const prev = latestDateBySlug.get(r.region.slug);
    if (!prev || r.releaseDate > prev) {
      latestDateBySlug.set(r.region.slug, r.releaseDate);
    }
  }
  const rollingSitemapEntries = rollingSlugs.map(
    (slug) =>
      `  <url><loc>https://talva.dev/pqc-index/${slug}</loc><lastmod>${latestDateBySlug.get(slug)}</lastmod><changefreq>weekly</changefreq><priority>0.7</priority></url>`,
  );
  const datedSitemapEntries = releases.flatMap((release) =>
    release.region.locales.map((locale) => {
      const path = pqcReleasePath(release, locale);
      return `  <url><loc>https://talva.dev${path}</loc><lastmod>${release.corrections.at(-1)?.correctedAt ?? release.releaseDate}</lastmod><changefreq>yearly</changefreq><priority>0.8</priority></url>`;
    }),
  );
  const sitemapEntries = [
    ...rollingSitemapEntries,
    ...datedSitemapEntries,
  ].join("\n");
  replaceBlock(
    SITEMAP_PATH,
    `<!-- ${START} -->`,
    `<!-- ${END} -->`,
    sitemapEntries,
    "</urlset>",
  );

  const rollingLlmsEntries = rollingSlugs.map((slug) => {
    const rep = releases.find((r) => r.region.slug === slug)!;
    return `- [${getPqcReleaseFinding(rep, "en").headline}](https://talva.dev/pqc-index/${slug})`;
  });
  const datedLlmsEntries = releases.map((release) => {
    const finding = getPqcReleaseFinding(release, "en");
    return `- [${finding.headline} — ${release.releaseDate}](https://talva.dev${pqcReleasePath(release, "en")}): ${finding.pressText} [AI Markdown](https://talva.dev${pqcReleaseMarkdownPath(release, "en")}) · [Aggregate CSV](https://talva.dev${release.csvPath}).`;
  });
  const llmsEntries = [...rollingLlmsEntries, ...datedLlmsEntries].join("\n");
  replaceBlock(LLMS_PATH, `<!-- ${START} -->`, `<!-- ${END} -->`, llmsEntries);

  console.log(
    `Generated ${releases.length} permanent aggregate-only PQC releases.`,
  );
}

await main();
