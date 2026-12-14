import { createFileRoute, notFound } from "@tanstack/react-router";
import { PqcReleaseReport } from "@/components/pqc/PqcReleaseReport";
import { SITE_URL } from "@/content/site";
import {
  getPqcRelease,
  getPqcReleaseFinding,
  pqcReleaseDatasetLd,
  pqcReleaseMarkdownPath,
  pqcReleasePath,
} from "@/lib/pqc-release";
import type { PqcLocale } from "@/lib/pqc-stats";
import { breadcrumbLd, pageHead } from "@/lib/seo";

function parseLocale(value: string | undefined): PqcLocale | undefined {
  return value === "en" || value === "sv" || value === "de" ? value : undefined;
}

export const Route = createFileRoute("/pqc-index/$region_/$date/{-$locale}")({
  loader: ({ params }) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(params.date)) throw notFound();
    const release = getPqcRelease(params.region, params.date);
    if (!release) throw notFound();
    const requestedLocale = parseLocale(params.locale);
    if (
      (params.locale && !requestedLocale) ||
      (requestedLocale && !release.region.locales.includes(requestedLocale))
    ) {
      throw notFound();
    }
    const locale = requestedLocale ?? release.region.defaultLocale;
    return { release, locale };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "PQC release unavailable | Talva Research" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { release, locale } = loaderData;
    const finding = getPqcReleaseFinding(release, locale);
    const path = pqcReleasePath(release, locale);
    return pageHead({
      title: `${finding.headline} — ${release.releaseDate} | Talva Research`,
      description: finding.description,
      path,
      type: "article",
      image: `${SITE_URL}${release.shareImage}`,
      locale,
      markdownAlternate: pqcReleaseMarkdownPath(release, locale),
      languageAlternates: release.region.locales.map((item) => ({
        locale: item,
        path: pqcReleasePath(release, item),
      })),
      jsonLd: [
        pqcReleaseDatasetLd(release, locale),
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Post-Quantum Readiness Index", path: "/pqc-index" },
          {
            name: release.region.displayNameEn,
            path: `/pqc-index/${release.region.slug}`,
          },
          { name: release.releaseDate, path },
        ]),
      ],
    });
  },
  component: DatedPqcReleasePage,
});

function DatedPqcReleasePage() {
  const { release, locale } = Route.useLoaderData();
  return <PqcReleaseReport release={release} locale={locale} mode="dated" />;
}
