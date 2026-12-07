import { createFileRoute } from "@tanstack/react-router";
import { GuideArticle } from "@/components/GuideArticle";
import { guideHead, requireGuide } from "@/lib/guide-page";

export const Route = createFileRoute("/platform/post-quantum-security")({
  loader: () => requireGuide("post-quantum-security", "platform"),
  head: ({ loaderData }) => guideHead(loaderData),
  component: SecurityPage,
});

function SecurityPage() {
  return <GuideArticle guide={Route.useLoaderData()} />;
}
