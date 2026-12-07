import { createFileRoute } from "@tanstack/react-router";
import { GuideArticle } from "@/components/GuideArticle";
import { guideHead, requireGuide } from "@/lib/guide-page";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => requireGuide(params.slug, "blog"),
  head: ({ loaderData }) => guideHead(loaderData),
  component: ArticlePage,
});

function ArticlePage() {
  return <GuideArticle guide={Route.useLoaderData()} />;
}
