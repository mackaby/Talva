import type { GuideBody, GuideMetadata } from "../../build/guide-content";

export type Article = GuideMetadata;

const metadata = import.meta.glob<Article>(
  ["./guides/*.md", "!./guides/*.draft.md"],
  {
    eager: true,
    import: "default",
    query: "?guide-meta",
  },
);
const bodies = import.meta.glob<GuideBody>(
  ["./guides/*.md", "!./guides/*.draft.md"],
  {
    import: "default",
    query: "?guide-body",
  },
);

export const guides = Object.values(metadata).sort(
  (a, b) =>
    (a.order ?? Number.MAX_SAFE_INTEGER) -
      (b.order ?? Number.MAX_SAFE_INTEGER) ||
    b.date.localeCompare(a.date) ||
    a.slug.localeCompare(b.slug),
);
export const articles = guides.filter((guide) => guide.section === "blog");

const bySlug = new Map(guides.map((guide) => [guide.slug, guide]));
const byCluster = new Map<string, Article[]>();
for (const article of articles) {
  const cluster = byCluster.get(article.cluster);
  if (cluster) cluster.push(article);
  else byCluster.set(article.cluster, [article]);
}

export function getArticle(slug: string) {
  const guide = bySlug.get(slug);
  return guide?.section === "blog" ? guide : undefined;
}

export const guidePath = (guide: Article) => `/${guide.section}/${guide.slug}`;
export const articlesInCluster = (cluster: string): readonly Article[] =>
  byCluster.get(cluster) ?? [];
export const relatedArticles = (article: Article, limit = 2) =>
  articlesInCluster(article.cluster)
    .filter((other) => other.slug !== article.slug)
    .slice(0, limit);

export async function loadGuide(slug: string, section: Article["section"]) {
  const article = bySlug.get(slug);
  if (article?.section !== section) return undefined;

  const loadBody = bodies[`./guides/${slug}.md`];
  if (!loadBody) throw new Error(`Missing Markdown body for ${slug}`);
  return { article, body: await loadBody() };
}

export const loadArticle = (slug: string) => loadGuide(slug, "blog");
