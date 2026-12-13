import { Blob as NodeBlob } from "node:buffer";
import { QueryClient } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { reportChart } from "@/components/pqc/report-chart";
import { comparisonText } from "@/components/pqc/report-copy";
import { pqcReleases, pqcReleaseUrl } from "@/lib/pqc-release";
import { routeTree } from "@/routeTree.gen";

async function openPage(path: string) {
  const fetchMock = vi.fn(async () => ({ status: 200 }));
  vi.stubGlobal("fetch", fetchMock);
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
    context: { queryClient: new QueryClient() },
  });
  await router.load();
  render(<RouterProvider router={router} />);
  return fetchMock;
}
afterEach(() => vi.unstubAllGlobals());

it("links the English newsroom to English reports without loading sales forms", async () => {
  const requests = await openPage("/research");
  expect(
    await screen.findByRole("link", {
      name: /2 December 2026, the US National Security Agency/,
    }),
  ).toHaveAttribute("href", expect.stringContaining("www.nsa.gov/"));
  expect(
    await screen.findByRole("link", { name: "Cite finding" }),
  ).toHaveAttribute("href", "/pqc-index/skane-oresund/2026-12-07/en#cite");
  expect(screen.getByRole("link", { name: "Cite Sweden" })).toHaveAttribute(
    "href",
    "/pqc-index/sweden-national/2026-12-07/en#cite",
  );
  expect(requests).not.toHaveBeenCalled();
});

it("includes the platform credit and dated URL on both copy paths from a rolling page", async () => {
  const writeText = vi
    .fn<(value: string) => Promise<void>>()
    .mockResolvedValue(undefined);
  vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
  const requests = await openPage("/pqc-index/us-texas");
  const quote = await screen.findByRole("button", {
    name: "Copy finding + link",
  });
  fireEvent.click(quote);
  await screen.findByText("Citation copied");
  const url = "https://talva.dev/pqc-index/us-texas/2026-12-07";
  expect(writeText.mock.calls[0]?.[0]).toContain("17 of 43 online services");
  expect(writeText.mock.calls[0]?.[0]).toContain("exploratory snapshot");
  expect(writeText.mock.calls[0]?.[0]).toContain(url);
  const source = screen.getByRole("button", { name: "Copy source" });
  await act(async () => {
    fireEvent.click(source);
  });
  expect(writeText.mock.calls[1]?.[0]).toBe(
    "Source: Talva Research, Central Texas & Austin Post-Quantum Readiness Index — 2026-12-07. " +
      "Talva is an app platform for building AI-driven systems with post-quantum security. " +
      url,
  );
  for (const [value] of writeText.mock.calls)
    expect(value).toContain(
      "Talva is an app platform for building AI-driven systems with post-quantum security",
    );
  expect(
    screen.getByText(/next generation of AI-driven apps/),
  ).toBeInTheDocument();
  expect(requests).not.toHaveBeenCalled();
});

it("leaves source text selectable when clipboard access fails", async () => {
  vi.stubGlobal("navigator", {
    ...navigator,
    clipboard: { writeText: vi.fn().mockRejectedValue(new Error("denied")) },
  });
  await openPage("/pqc-index/skane-oresund/2026-12-07/en");
  fireEvent.click(await screen.findByRole("button", { name: "Copy source" }));
  expect(await screen.findByText(/Copy unavailable/)).toBeInTheDocument();
  expect(screen.getByText(/Source: Talva Research, Skåne/)).toBeVisible();
});

it("links Talva Research to the dated report when pasting into rich text", async () => {
  vi.stubGlobal("Blob", NodeBlob);
  let formats: Record<string, Blob> = {};
  vi.stubGlobal(
    "ClipboardItem",
    class {
      constructor(payload: Record<string, Blob>) {
        formats = payload;
      }
    },
  );
  const write = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal("navigator", { ...navigator, clipboard: { write } });
  await openPage("/pqc-index/skane-oresund/2026-12-07/en");
  fireEvent.click(
    await screen.findByRole("button", { name: "Copy finding + link" }),
  );
  await vi.waitFor(() => expect(write).toHaveBeenCalledOnce());
  const html = await formats["text/html"]!.text();
  const url = "https://talva.dev/pqc-index/skane-oresund/2026-12-07/en";
  expect(html).toContain(`<a href="${url}">Talva Research</a>`);
  expect(html).toContain("Skåne &amp; Öresund");
  expect(html).toContain(
    "Talva is an app platform for building AI-driven systems with post-quantum security",
  );
  expect(await formats["text/plain"]!.text()).toContain(url);
});

it("shows the two observed rates and difference before the citation, with details collapsed", async () => {
  await openPage("/pqc-index/skane-oresund/2026-12-07/en");
  const heading = await screen.findByRole("heading", { level: 1 });
  expect(heading.textContent).toMatch(/six in ten services tested in Skåne/i);
  const article = heading.closest("article")!;
  const purpose = article.querySelector("#purpose")!;
  expect(purpose).toHaveTextContent("baseline for future measurements");
  expect(purpose).toHaveTextContent(
    "operators of US National Security Systems",
  );
  expect(purpose).toHaveTextContent(
    "cannot establish whether an organization meets NSA requirements",
  );
  expect(purpose.querySelector("a")).toHaveAttribute(
    "href",
    expect.stringContaining("/4662430/"),
  );
  expect(article.querySelector('a[href="#purpose"]')).toBeTruthy();
  const chart = article.querySelector("figure")!;
  expect(chart).toHaveTextContent("149 of 249");
  expect(chart).toHaveTextContent("198 of 457");
  expect(chart).toHaveTextContent("59.8%");
  expect(chart).toHaveTextContent("43.3%");
  expect(chart).toHaveTextContent("16.5 percentage points");
  const press = article.querySelector("#press-charts-heading")!;
  const graphic = chart.querySelector("a[download]")!.getAttribute("href");
  expect(press.querySelector("img")).toHaveAttribute("src", graphic);
  expect(press.querySelector("a[download]")).toHaveAttribute("href", graphic);
  expect(press.querySelector("a[href$='chart_en.svg']")).toBeTruthy();
  expect(press).toHaveTextContent("Original files");
  expect(article.querySelector('a[href="#cite"]')).toHaveTextContent(
    "Cite Talva Research",
  );
  expect(
    article.querySelector('#cite a[href="mailto:research@talva.dev"]'),
  ).toBeTruthy();
  expect(article.querySelectorAll("details[open]")).toHaveLength(0);
  const results = chart.closest("#primary-results")!;
  expect(results.querySelectorAll("table")).toHaveLength(3);
  expect(article.querySelectorAll("details table")).toHaveLength(1);
  expect(
    article.querySelector('#cite a[href="/platform/post-quantum-security"]'),
  ).toHaveTextContent("Talva is an app platform");
  expect(article.querySelector("#cite blockquote")).not.toHaveTextContent(
    "platform",
  );
  expect(
    article.querySelector("details#methodology-panel-heading"),
  ).toHaveTextContent("BigPicture");
  expect(article.querySelector("details#release-archive a")).toHaveAttribute(
    "href",
    "/pqc-index/skane-oresund/2026-12-07/en",
  );
  expect(article.querySelector("details#release-archive")).toHaveTextContent(
    "7 December 2026",
  );
});

it.each([
  [
    "/pqc-index/sweden-national",
    "sv",
    "20,1 procentenheter",
    "Citera Talva Research",
    "53 av 70",
  ],
  [
    "/pqc-index/de-munich/2026-12-07",
    "de",
    "11,8 Prozentpunkte",
    "Talva Research zitieren",
    "24 von 43",
  ],
  [
    "/pqc-index/us-texas",
    "en",
    "18.7 percentage points",
    "Cite Talva Research",
    "17 of 43",
  ],
])(
  "localizes the comparison and attribution for %s",
  async (path, lang, gap, cite, count) => {
    await openPage(path!);
    const article = (await screen.findByRole("heading", { level: 1 })).closest(
      "article",
    )!;
    expect(article.lang).toBe(lang);
    expect(article.querySelector("#purpose a")).toHaveAttribute(
      "href",
      expect.stringContaining("www.nsa.gov/"),
    );
    expect(article.querySelector("figure")).toHaveTextContent(gap!);
    expect(article.querySelector("figure")).toHaveTextContent(count!);
    expect(article.querySelector('a[href="#cite"]')).toHaveTextContent(cite!);
    expect(article.querySelector("#cite")).toHaveTextContent(
      /app platform|appplattform|App-Plattform/i,
    );
  },
);

it("reopens the sample panel when following the same citation link again", async () => {
  await openPage("/pqc-index/us-texas");
  const link = await screen.findByRole("link", { name: "Sample details" });
  const panel = document.querySelector<HTMLDetailsElement>(
    "#methodology-panel-heading",
  )!;
  // Keep jsdom from scheduling hash navigation into the next test.
  link.addEventListener("click", (event) => event.preventDefault());
  panel.scrollIntoView = vi.fn();
  fireEvent.click(link);
  expect(panel.open).toBe(true);
  panel.open = false;
  fireEvent.click(link);
  expect(panel.open).toBe(true);
});

it("credits the dated edition on each localized comparison chart", () => {
  for (const release of pqcReleases) {
    for (const locale of release.region.locales) {
      const doc = new DOMParser().parseFromString(
        reportChart(release, locale),
        "image/svg+xml",
      );
      expect(doc.querySelector("parsererror")).toBeNull();
      const credit = doc.querySelector("a")!;
      const url = pqcReleaseUrl(release, locale);
      expect(credit.getAttribute("href")).toBe(url);
      expect(credit.textContent).toContain("Talva Research");
      expect(credit.textContent).toContain(url);
      expect(doc.querySelectorAll("g")).toHaveLength(
        release.region.operationalSummary ? 2 : 1,
      );
    }
  }
});

it("compares the displayed percentages even for lower or matching service rates", () => {
  expect(comparisonText(25.1, 26.3, "en")).toContain(
    "1.2 percentage points lower",
  );
  expect(comparisonText(25.1, 25.1, "en")).toContain("same rate");
});

it("shows local counts by sector, organization type and service without mixing denominators", async () => {
  await openPage("/pqc-index/skane-oresund/2026-12-07/en");
  const section = await screen.findByRole("region", {
    name: "The local sample",
  });
  expect(
    screen.getByText(/89 of 149 online services and 126 of 291 homepages/),
  ).toBeVisible();
  expect(section).toHaveTextContent("500 records for Skåne & Öresund");
  expect(section).toHaveTextContent("457");
  expect(section).toHaveTextContent("43 were unreachable");
  expect(section).toHaveTextContent("Education & research");
  expect(section).toHaveTextContent("schools");
  expect(section).not.toHaveTextContent("Universities & research");
  expect(section).toHaveTextContent(
    "249 online services linked to 146 records",
  );
  const visibleTable = () =>
    section.querySelector("[data-breakdown][data-active=true] table")!;
  const row = (selector: string) =>
    visibleTable().querySelector("tbody tr:" + selector)!;

  // Service type leads the tab bar and is the tab selected by default.
  expect(
    Array.from(section.querySelectorAll('[role="group"] button')).map(
      (tab) => tab.textContent,
    ),
  ).toEqual(["Service type", "Industry", "Organization type"]);
  expect(screen.getByRole("button", { name: "Service type" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  expect(visibleTable().querySelector("thead")).not.toHaveTextContent(
    "Homepages",
  );
  for (const count of [
    "Auth & Login (SSO / IdP)",
    "15",
    "8 of 15",
    "7 of 15",
    "46.7%",
  ])
    expect(row("first-child")).toHaveTextContent(count);
  expect(row("last-child")).toHaveTextContent("Total");
  expect(row("last-child")).toHaveTextContent("100 of 249");
  expect(row("last-child")).toHaveTextContent("149 of 249");

  fireEvent.click(screen.getByRole("button", { name: "Organization type" }));
  for (const count of ["Large enterprise", "18", "8 of 17", "3 of 9", "33.3%"])
    expect(row("first-child")).toHaveTextContent(count);

  fireEvent.click(screen.getByRole("button", { name: "Industry" }));
  expect(row("last-child")).toHaveTextContent("198 of 457");
  expect(row("last-child")).toHaveTextContent("149 of 249");
  expect(row("nth-child(5)")).toHaveTextContent("Education & research");
  for (const count of ["87", "32 of 78", "30 of 46"])
    expect(row("nth-child(5)")).toHaveTextContent(count);
  for (const count of [
    "40",
    "21 of 38",
    "17 of 38",
    "44.7%",
    "17 of 25",
    "68.0%",
  ])
    expect(row("first-child")).toHaveTextContent(count);
});

it("describes the curated sample as domains without inferring organization size", async () => {
  await openPage("/pqc-index/us-texas");
  const section = await screen.findByRole("region", {
    name: "The local sample",
  });
  expect(section).toHaveTextContent("24 domains");
  expect(section).toHaveTextContent("university count");
  fireEvent.click(screen.getByRole("button", { name: "Organization type" }));
  expect(section).toHaveTextContent("Other sectors");
  expect(section).toHaveTextContent("employee counts");
  expect(section).not.toHaveTextContent("Large enterprise");
});

it("keeps all three Swedish breakdowns in the primary results with their original anchors", async () => {
  await openPage("/pqc-index/skane-oresund");
  const card = (await screen.findByRole("heading", { level: 1 }))
    .closest("article")!
    .querySelector("#primary-results")!;
  for (const [label, id, heading] of [
    ["Bransch", "sectors-heading", "Fördelning per bransch / sektor"],
    ["Organisationstyp", "tiers-heading", "Fördelning per organisationstyp"],
    ["Tjänstetyp", "op-categories-heading", "Operativa system per tjänstetyp"],
  ] as const) {
    fireEvent.click(screen.getByRole("button", { name: label }));
    const target = card.querySelector("#" + id)!;
    expect(target).toHaveTextContent(heading);
    expect(target.closest("[data-breakdown]")).toHaveAttribute(
      "data-active",
      "true",
    );
    expect(card.querySelector("figure")).toBeVisible();
    expect(
      card.querySelectorAll("[data-breakdown][data-active=true] table"),
    ).toHaveLength(1);
    expect(
      card.querySelector("[data-breakdown][data-active=true] table [role=img]"),
    ).toBeVisible();
  }
});
