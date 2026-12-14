import { createFileRoute, notFound } from "@tanstack/react-router";
import { PqcReleaseReport } from "@/components/pqc/PqcReleaseReport";
import { getPqcRegion } from "@/content/pqc-index";
import { SITE_URL } from "@/content/site";
import {
  getLatestPqcRelease,
  getPqcReleaseFinding,
  pqcReleaseDatasetLd,
  pqcReleaseMarkdownPath,
} from "@/lib/pqc-release";
import type { PqcLocale } from "@/lib/pqc-stats";
import { breadcrumbLd, pageHead } from "@/lib/seo";

function parseLocaleParam(raw: unknown): PqcLocale | undefined {
  if (raw === "en" || raw === "sv" || raw === "de") return raw;
  return undefined;
}

export const Route = createFileRoute("/pqc-index/$region")({
  validateSearch: (search: Record<string, unknown>): { lang?: PqcLocale } => {
    const lang = parseLocaleParam(search["lang"]);
    return lang ? { lang } : {};
  },
  loader: ({ params }) => {
    const region = getPqcRegion(params.region);
    if (!region) throw notFound();
    return { region, release: getLatestPqcRelease(region) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { region, release } = loaderData;
    const finding = getPqcReleaseFinding(release, region.defaultLocale);
    return pageHead({
      title: `${finding.headline} | Talva Research`,
      description: finding.description,
      path: `/pqc-index/${region.slug}`,
      image: `${SITE_URL}${release.shareImage}`,
      locale: region.defaultLocale,
      markdownAlternate: pqcReleaseMarkdownPath(release, region.defaultLocale),
      jsonLd: [
        pqcReleaseDatasetLd(release, region.defaultLocale),
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Post-Quantum Readiness Index", path: "/pqc-index" },
          { name: region.displayNameEn, path: `/pqc-index/${region.slug}` },
        ]),
      ],
    });
  },
  component: RegionalPqcReportPage,
});

function RegionalPqcReportPage() {
  const { region, release } = Route.useLoaderData();
  const search = Route.useSearch();
  const locale =
    search.lang && region.locales.includes(search.lang)
      ? search.lang
      : region.defaultLocale;
  return <PqcReleaseReport release={release} locale={locale} mode="latest" />;
}
