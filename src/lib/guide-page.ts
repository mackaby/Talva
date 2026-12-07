import { notFound } from "@tanstack/react-router";
import type { Crumb } from "@/components/content";
import { getApp } from "@/content/apps";
import { guidePath, loadGuide, type Article } from "@/content/articles";
import { getContributor } from "@/content/contributors";
import { SITE_URL } from "@/content/site";
import { getTopic, migrationTopic } from "@/content/topics";
import { breadcrumbLd, faqLd, pageHead } from "@/lib/seo";

export type Guide = NonNullable<Awaited<ReturnType<typeof loadGuide>>>;

export async function requireGuide(slug: string, section: Article["section"]) {
  const guide = await loadGuide(slug, section);
  if (!guide) throw notFound();
  return guide;
}

export function guideBreadcrumbs(article: Article): Crumb[] {
  const trail: Crumb[] = [{ name: "Home", to: "/" }];
  const current = { name: article.title };
  if (article.section === "platform") {
    return [...trail, { name: "Platform", to: "/platform" }, current];
  }
  trail.push({ name: "Guides", to: "/blog" });
  if (article.section === "topics") return [...trail, current];

  const topic = getTopic(article.cluster);
  const app = getApp(article.cluster);
  if (topic?.parentTopic)
    trail.push({
      name: "Post-quantum migration",
      to: `/topics/${migrationTopic}`,
    });
  if (topic) trail.push({ name: topic.name, to: `/topics/${topic.slug}` });
  else if (app) trail.push({ name: app.name, to: `/apps/${app.slug}` });
  return [...trail, current];
}

export function guideHead(guide: Guide | undefined) {
  if (!guide) return {};
  const { article, body } = guide;
  const path = guidePath(article);
  const url = `${SITE_URL}${path}`;
  return pageHead({
    title: `${article.title} — Talva`,
    description: article.description,
    path,
    type: "article",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.title,
        description: article.description,
        datePublished: article.date,
        dateModified: article.updated,
        author: article.authors.map((id) => {
          const contributor = getContributor(id);
          return {
            "@id": contributor.id,
            "@type": contributor.type,
            name: contributor.name,
            url: contributor.url,
          };
        }),
        publisher: { "@id": `${SITE_URL}/#organization` },
        mainEntityOfPage: url,
        url,
      },
      breadcrumbLd(
        guideBreadcrumbs(article).map((crumb) => ({
          name: crumb.name,
          path: crumb.to ?? path,
        })),
      ),
      ...(body.faq.length > 0 ? [faqLd(body.faq)] : []),
    ],
  });
}
