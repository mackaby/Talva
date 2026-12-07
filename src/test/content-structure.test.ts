import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { apps, appUseCases, getApp } from "@/content/apps";
import {
  getArticle,
  guidePath,
  guides,
  loadGuide,
  relatedArticles,
} from "@/content/articles";
import { topics } from "@/content/topics";

const sitemap = readFileSync(
  resolve(__dirname, "../../public/sitemap.xml"),
  "utf8",
);
const llms = readFileSync(resolve(__dirname, "../../public/llms.txt"), "utf8");

describe("content structure", () => {
  it("keeps CRM as an app example rather than a peer-level use case", () => {
    expect(getApp("crm")?.level).toBe("example");
    expect(appUseCases.map((app) => app.slug)).toEqual([
      "knowledge-graph",
      "internal-tools",
      "legacy-modernization",
      "semantic-access-layer",
    ]);
    expect(getApp("internal-tools")?.level).toBe("use-case");
  });

  it("keeps the vibe-engineering supporting guides in their own cluster", () => {
    const article = getArticle("governing-employee-built-ai-apps");
    if (!article) throw new Error("Missing governance guide");
    expect(relatedArticles(article).map((a) => a.slug)).toEqual([
      "vibe-coding-vs-vibe-engineering",
      "shadow-it-vibe-coding-era",
    ]);
  });

  it("assigns every article to an existing app or topic cluster", () => {
    const clusters = new Set([
      ...apps.map((a) => a.slug),
      ...topics.map((t) => t.slug),
    ]);
    for (const guide of guides)
      expect(clusters.has(guide.cluster), guide.slug).toBe(true);
  });

  it("lists every app, topic and article page in the sitemap", () => {
    const paths = [
      ...apps.map((a) => `/apps/${a.slug}`),
      ...topics.map((t) => `/topics/${t.slug}`),
      ...guides.map(guidePath),
    ];
    for (const p of paths)
      expect(sitemap).toContain(`<loc>https://talva.dev${p}</loc>`);
  });

  it("resolves every guide's product connection to an existing app page", async () => {
    const appSlugs = new Set(apps.map((app) => app.slug));
    for (const article of guides) {
      const guide = await loadGuide(article.slug, article.section);
      const dom = new DOMParser().parseFromString(
        guide!.body.html,
        "text/html",
      );
      const fit = dom.getElementById("talva-fit");
      expect(fit, article.slug).not.toBeNull();
      const links: HTMLAnchorElement[] = [];
      for (
        let section = fit!.nextElementSibling;
        section && section.tagName !== "H2";
        section = section.nextElementSibling
      ) {
        links.push(
          ...section.querySelectorAll<HTMLAnchorElement>('a[href^="/apps/"]'),
        );
      }
      expect(links.length, article.slug).toBeGreaterThan(0);
      for (const link of links) {
        const slug = link.getAttribute("href")!.slice("/apps/".length);
        expect(appSlugs.has(slug), `${article.slug}: ${slug}`).toBe(true);
      }
    }
  });

  it("lists every app and article page in llms.txt", () => {
    for (const a of apps)
      expect(llms).toContain(`https://talva.dev/apps/${a.slug}`);
    for (const guide of guides)
      expect(llms).toContain(`https://talva.dev${guidePath(guide)}`);
  });

  it("never renders the old misindexed TM brand spelling in page copy", async () => {
    const bodies = await Promise.all(
      guides.map((guide) => loadGuide(guide.slug, guide.section)),
    );
    const copy = JSON.stringify({ apps, guides: bodies, topics });
    expect(copy).not.toMatch(/Talva™|TalvaTM/);
  });

  it("uses each guide's canonical section and resolves editorial next steps", async () => {
    const paths = guides.map(guidePath);
    expect(new Set(paths).size).toBe(paths.length);
    for (const guide of guides) {
      if (guide.section !== "blog")
        expect(getArticle(guide.slug)).toBeUndefined();
      expect(await loadGuide(guide.slug, guide.section)).toBeDefined();
      expect(new Set(guide.next).size).toBe(guide.next.length);
      for (const slug of guide.next) {
        expect(slug).not.toBe(guide.slug);
        expect(getArticle(slug), `${guide.slug}: ${slug}`).toBeDefined();
      }
    }
  });
});
