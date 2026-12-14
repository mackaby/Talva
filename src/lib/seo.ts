import { SITE_URL } from "@/content/site";

type JsonLd = Record<string, unknown>;

interface PageHeadInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  jsonLd?: JsonLd[];
  image?: string;
  locale?: "en" | "sv" | "de";
  languageAlternates?: { locale: "en" | "sv" | "de"; path: string }[];
  markdownAlternate?: string;
}

/** Builds the per-route head (title, description, canonical, social tags, JSON-LD). */
export function pageHead({
  title,
  description,
  path,
  type = "website",
  jsonLd = [],
  image,
  locale,
  languageAlternates = [],
  markdownAlternate,
}: PageHeadInput) {
  const url = `${SITE_URL}${path}`;
  const openGraphLocale =
    locale === "sv" ? "sv_SE" : locale === "de" ? "de_DE" : "en_US";
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: type },
      { property: "og:locale", content: openGraphLocale },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(image
        ? [
            { property: "og:image", content: image },
            { name: "twitter:image", content: image },
          ]
        : []),
      ...(markdownAlternate
        ? [
            {
              rel: "alternate",
              type: "text/markdown",
              href: `${SITE_URL}${markdownAlternate}`,
            },
          ]
        : []),
    ],
    links: [
      { rel: "canonical", href: url },
      ...languageAlternates.map((alternate) => ({
        rel: "alternate",
        hrefLang: alternate.locale,
        href: `${SITE_URL}${alternate.path}`,
      })),
      ...(languageAlternates.length > 0
        ? [
            {
              rel: "alternate",
              hrefLang: "x-default",
              href: `${SITE_URL}${languageAlternates[0]!.path}`,
            },
          ]
        : []),
      ...(markdownAlternate
        ? [
            {
              rel: "alternate",
              type: "text/markdown",
              href: `${SITE_URL}${markdownAlternate}`,
            },
          ]
        : []),
    ],
    scripts: jsonLd.map((ld) => ({
      type: "application/ld+json",
      children: JSON.stringify(ld).replace(/</g, "\\u003c"),
    })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqLd(faq: { q: string; a: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
