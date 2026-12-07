import { readFileSync } from "node:fs";
import MarkdownIt, { type Token } from "markdown-it";
import anchor from "markdown-it-anchor";
import footnote from "markdown-it-footnote";
import type { Plugin } from "vite";
import { parse as parseYaml } from "yaml";
import { z } from "zod";
import { contributors, type ContributorId } from "../src/content/contributors";

const contributorId = z.custom<ContributorId>(
  (id) => typeof id === "string" && Object.hasOwn(contributors, id),
  { message: "Expected an ID from src/content/contributors.ts" },
);
const frontMatter = z
  .object({
    status: z.literal("published"),
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    date: z.string().date(),
    updated: z.string().date(),
    authors: z.array(contributorId).nonempty(),
    reviewers: z.array(contributorId).default([]),
    cluster: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    section: z.enum(["blog", "topics", "platform"]).default("blog"),
    next: z.array(z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)).default([]),
    readingTime: z.string().trim().min(1),
    order: z.number().int().nonnegative().optional(),
  })
  .strict()
  .refine(({ date, updated }) => updated >= date, {
    path: ["updated"],
    message: "Must be on or after the publication date",
  });

export type GuideMetadata = Omit<z.output<typeof frontMatter>, "status"> & {
  slug: string;
};

const sectionIds = new Map([
  ["key-takeaways", "takeaways"],
  ["where-talva-fits", "talva-fit"],
  ["frequently-asked-questions", "faq"],
]);

const markdown = new MarkdownIt({ html: false }).use(footnote).use(anchor, {
  level: [2, 3, 4, 5, 6],
  tabIndex: false,
  slugify(title: string) {
    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^\p{L}\p{M}\p{N}\s_-]/gu, "")
      .replace(/\s+/g, "-");
    return sectionIds.get(slug) ?? (slug || "section");
  },
});

markdown.renderer.rules["table_open"] = (
  tokens,
  index,
  options,
  _env,
  renderer,
) => `<div class="guide-table">${renderer.renderToken(tokens, index, options)}`;
markdown.renderer.rules["table_close"] = (
  tokens,
  index,
  options,
  _env,
  renderer,
) => `${renderer.renderToken(tokens, index, options)}</div>\n`;

function inlineText(token: Token | undefined) {
  return (token?.children ?? [])
    .map((child) => {
      if (child.type === "softbreak" || child.type === "hardbreak") return " ";
      if (
        child.type === "text" ||
        child.type === "code_inline" ||
        child.type === "image"
      ) {
        return child.content;
      }
      return "";
    })
    .join("")
    .trim();
}

function readFaq(tokens: Token[]) {
  const start = tokens.findIndex(
    (token) =>
      token.level === 0 && token.tag === "h2" && token.attrGet("id") === "faq",
  );
  if (start === -1) return [];

  const faq: { q: string; a: string }[] = [];
  let question: string | undefined;
  let answer: string[] = [];
  function addAnswer() {
    if (question === undefined) return;
    if (!question || answer.length === 0)
      throw new Error("Every FAQ question needs an answer");
    faq.push({ q: question, a: answer.join("\n\n") });
  }

  for (let i = start + 3; i < tokens.length; i++) {
    const token = tokens[i]!;
    const topLevelHeading = token.level === 0 && token.type === "heading_open";
    if (
      token.type === "footnote_block_open" ||
      (topLevelHeading && token.tag === "h2")
    )
      break;
    if (topLevelHeading && token.tag === "h3") {
      addAnswer();
      question = inlineText(tokens[i + 1]);
      answer = [];
      i += 2;
    } else if (question !== undefined && token.type === "inline") {
      const text = inlineText(token);
      if (text) answer.push(text);
    }
  }
  addAnswer();
  if (!faq.length)
    throw new Error("Use level-three headings for FAQ questions");
  return faq;
}

export function compileGuideBody(body: string) {
  const env = {};
  const tokens = markdown.parse(body, env);
  if (
    tokens.some((token) => token.type === "heading_open" && token.tag === "h1")
  ) {
    throw new Error(
      "The title comes from front matter. Use level-two or deeper headings in the body.",
    );
  }
  return {
    html: markdown.renderer.render(tokens, markdown.options, env),
    faq: readFaq(tokens),
  };
}

export type GuideBody = ReturnType<typeof compileGuideBody>;

export function guideContent(): Plugin {
  return {
    name: "talva-guide-content",
    enforce: "pre",
    load(id) {
      const guide =
        /^(.*\/src\/content\/guides\/([^/]+)\.md)\?(guide-meta|guide-body)$/.exec(
          id,
        );
      if (!guide) return;

      const [, file, slug, part] = guide;
      if (!file || !slug || !part) return;
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        this.error(`${file} must use a lowercase, hyphen-separated guide slug`);
      }
      this.addWatchFile(file);
      const source = readFileSync(file, "utf8");
      const document =
        /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)([\s\S]*)$/.exec(source);
      if (!document?.[1] || !document[2]?.trim()) {
        this.error(
          `${file} must contain YAML front matter and a Markdown body`,
        );
      }

      try {
        const { status, ...metadata } = frontMatter.parse(
          parseYaml(document[1], { maxAliasCount: 0 }),
        );
        const output =
          part === "guide-meta"
            ? { ...metadata, slug }
            : compileGuideBody(document[2]);
        return `export default ${JSON.stringify(output)};`;
      } catch (error) {
        this.error(
          `${file}: ${error instanceof Error ? error.message : String(error)}`,
        );
      }
    },
  };
}
