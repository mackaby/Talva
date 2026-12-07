import { describe, expect, it } from "vitest";
import { compileGuideBody } from "../../build/guide-content";
import { loadArticle } from "@/content/articles";

describe("guide Markdown", () => {
  it("renders headings, tables, code, reference links and footnotes as navigable HTML", () => {
    const body = compileGuideBody(`
## Short answer

Start with the [standard][standard].[^scope]

## What to verify?

| Boundary | Evidence |
| --- | --- |
| Client | Negotiated protocol |

> Record the observed result.

1. Check the client.
2. Record the version.

~~~text
sample output
~~~

## What to verify?

See the [earlier section](#what-to-verify).

[standard]: https://example.com/standard
[^scope]: The example covers one connection.
`);
    const doc = new DOMParser().parseFromString(body.html, "text/html");

    expect(doc.querySelector("h2#short-answer")?.textContent).toBe(
      "Short answer",
    );
    expect(doc.querySelector("#what-to-verify-1")).not.toBeNull();
    expect(doc.querySelector('a[href="#what-to-verify"]')).not.toBeNull();
    expect(
      doc.querySelector('a[href="https://example.com/standard"]')?.textContent,
    ).toBe("standard");
    expect(doc.querySelector("table thead th")?.textContent).toBe("Boundary");
    expect(doc.querySelector("table tbody td")?.textContent).toBe("Client");
    expect(doc.querySelector("blockquote p")?.textContent).toBe(
      "Record the observed result.",
    );
    expect(doc.querySelectorAll("ol > li:first-child").length).toBe(2);
    expect(doc.querySelector("pre code")?.textContent).toBe("sample output\n");
    const footnote = doc.querySelector(".footnote-ref a")?.getAttribute("href");
    expect(footnote).toMatch(/^#/);
    expect(doc.getElementById(footnote!.slice(1))?.textContent).toContain(
      "The example covers one connection.",
    );
  });

  it("uses the visible Markdown FAQ for structured answers while escaping raw tags", () => {
    const body = compileGuideBody(`
<em>literal markup</em>

## Frequently asked questions

### Does this cover \`ML-KEM\`?

Read the **scope** in the [standard](https://example.com).[^scope]

[^scope]: The example is illustrative.
`);
    expect(body.html).toContain("&lt;em&gt;literal markup&lt;/em&gt;");
    expect(body.html).toContain('<h2 id="faq">');
    expect(body.faq).toEqual([
      { q: "Does this cover ML-KEM?", a: "Read the scope in the standard." },
    ]);
  });

  it("loads the existing guides by slug with their published credits and section citations", async () => {
    const guide = await loadArticle("governing-employee-built-ai-apps");
    expect(guide?.article.authors).toEqual(["talva-team"]);
    expect(guide?.article.reviewers).toEqual([]);
    expect(guide?.body.html).toContain(
      'id="4-verify-access-with-real-user-roles"',
    );
    expect(guide?.body.html).toContain("https://www.cyber.gc.ca/");
    expect(guide?.body.faq).toHaveLength(4);
    expect(await loadArticle("unknown-guide")).toBeUndefined();
  });
});
