import type { ReactNode } from "react";
import { ArticleCard } from "@/components/ArticleCard";
import { SiteLayout } from "@/components/SiteLayout";
import { BetaCta, Breadcrumbs, formatDate } from "@/components/content";
import { getArticle, relatedArticles } from "@/content/articles";
import { getContributor, type ContributorId } from "@/content/contributors";
import { guideBreadcrumbs, type Guide } from "@/lib/guide-page";

function Credits({ ids }: { ids: ContributorId[] }) {
  return ids.map((id, index) => {
    const contributor = getContributor(id);
    return (
      <span key={id}>
        {index > 0 && ", "}
        {contributor.url ? (
          <a href={contributor.url} className="underline">
            {contributor.byline}
          </a>
        ) : (
          contributor.byline
        )}
      </span>
    );
  });
}

export function GuideArticle({
  guide,
  children,
}: {
  guide: Guide;
  children?: ReactNode;
}) {
  const { article, body } = guide;
  const related = article.section === "topics" ? [] : relatedArticles(article);
  const alreadyLinked = new Set(related.map(({ slug }) => slug));
  const next = article.next.flatMap((slug) => {
    const candidate = getArticle(slug);
    if (
      !candidate ||
      alreadyLinked.has(slug) ||
      body.html.includes(`href="/blog/${slug}"`)
    )
      return [];
    return [candidate];
  });

  return (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-6 py-16">
        <Breadcrumbs items={guideBreadcrumbs(article)} />
        <h1 className="mb-6 text-4xl font-bold leading-tight text-foreground sm:text-5xl">
          {article.title}
        </h1>
        <p className="mb-10 font-mono text-xs text-muted-foreground">
          By <Credits ids={article.authors} />
          {article.reviewers.length > 0 && (
            <>
              {" "}
              · Reviewed by <Credits ids={article.reviewers} />
            </>
          )}
          {" · Published "}
          <time dateTime={article.date}>{formatDate(article.date)}</time> ·
          Updated{" "}
          <time dateTime={article.updated}>{formatDate(article.updated)}</time>{" "}
          · {article.readingTime}
        </p>

        {/* The build compiles Markdown with raw HTML disabled. */}
        <div
          className="prose-talva"
          dangerouslySetInnerHTML={{ __html: body.html }}
        />
        {children}

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-5 text-xl font-bold text-foreground">
              Related guides
            </h2>
            <div className="space-y-4">
              {related.map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </section>
        )}
        {next.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-5 text-xl font-bold text-foreground">
              Continue reading
            </h2>
            <div className="space-y-4">
              {next.map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </section>
        )}
        <BetaCta />
      </article>
    </SiteLayout>
  );
}
