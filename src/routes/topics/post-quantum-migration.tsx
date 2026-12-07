import { createFileRoute, Link } from "@tanstack/react-router";
import { GuideArticle } from "@/components/GuideArticle";
import { getApp } from "@/content/apps";
import { migrationTopic, topics } from "@/content/topics";
import { guideHead, requireGuide } from "@/lib/guide-page";

export const Route = createFileRoute("/topics/post-quantum-migration")({
  loader: () => requireGuide(migrationTopic, "topics"),
  head: ({ loaderData }) => guideHead(loaderData),
  component: MigrationPage,
});

function MigrationPage() {
  const specialists = topics.filter(
    (topic) => topic.parentTopic === migrationTopic,
  );
  const legacyApp = getApp("legacy-modernization");
  return (
    <GuideArticle guide={Route.useLoaderData()}>
      <nav aria-labelledby="migration-topics" className="mt-16">
        <h2
          id="migration-topics"
          className="mb-5 text-xl font-bold text-foreground"
        >
          Explore migration topics
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {specialists.map((topic) => (
            <li key={topic.slug}>
              <Link
                to="/topics/$slug"
                params={{ slug: topic.slug }}
                className="block h-full rounded-lg border border-border/60 px-4 py-3 hover:border-primary/40"
              >
                <span className="font-semibold text-foreground">
                  {topic.name}
                </span>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {topic.definition}
                </p>
              </Link>
            </li>
          ))}
          {legacyApp && (
            <li>
              <Link
                to="/apps/$slug"
                params={{ slug: legacyApp.slug }}
                className="block h-full rounded-lg border border-border/60 px-4 py-3 hover:border-primary/40"
              >
                <span className="font-semibold text-foreground">
                  {legacyApp.name}
                </span>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Choose which workflows to upgrade or move, then plan the
                  cutover.
                </p>
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </GuideArticle>
  );
}
