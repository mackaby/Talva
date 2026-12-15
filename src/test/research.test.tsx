import { Blob as NodeBlob } from "node:buffer";
import { QueryClient } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { reportChart } from "@/components/pqc/report-chart";
import { comparisonText } from "@/components/pqc/report-copy";
import { pqcReleases, pqcReleaseUrl, TALVA_ABOUT } from "@/lib/pqc-release";
import { routeTree } from "@/routeTree.gen";

// Consent behavior has its own tests; this suite isolates report interactions.
vi.mock("@/components/CookieConsent", () => ({ CookieConsent: () => null }));

// The D3 map requires SVG layout APIs unavailable in jsdom.
vi.mock("@/components/pqc/PqcAreaMap", () => ({ PqcAreaMap: () => null }));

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

it("reconciles the explorer header, sample and weighted confidence bounds with Skåne", async () => {
  await openPage("/pqc-index");
  const explorer = await screen.findByRole("region", {
    name: "Compare regional deployment",
  });
  const ui = within(explorer);
  expect(document.body).toHaveTextContent("12,874 reachable");
  expect(explorer).toHaveTextContent("9,048");
  expect(explorer).toHaveTextContent("5,075");
  fireEvent.click(ui.getByRole("button", { name: "Operational systems" }));
  expect(explorer).toHaveTextContent("3,826");
  expect(explorer).toHaveTextContent("1,481");
  fireEvent.change(ui.getByRole("searchbox"), { target: { value: "SE224" } });
  const table = ui.getByRole("table");
  expect(table).toHaveTextContent("44.1%");
  expect(table).toHaveTextContent("46.5%");
  expect(table).toHaveTextContent("55.9%");
  expect(table).toHaveTextContent("45.4%–66.4%");
  expect(table).not.toHaveTextContent("±6.6");
  fireEvent.click(
    ui.getByRole("button", { name: "Add Skåne län to comparison" }),
  );
  const comparison = explorer.querySelector(
    '[aria-labelledby="comparison-heading"]',
  )!;
  expect(comparison).toHaveTextContent("99 of 213");
  expect(comparison).toHaveTextContent("44.1%");
  expect(comparison).toHaveTextContent("46.5%");
});

it("keeps service type first and selected for Blekinge with its published categories and total", async () => {
  await openPage("/pqc-index/se221-blekinge-lan");
  const service = await screen.findByRole("button", { name: "Tjänstetyp" });
  expect(service).toHaveAttribute("aria-pressed", "true");
  const controls = service.parentElement!;
  expect(controls.querySelector("button")).toBe(service);
  const panel = document.getElementById("service-results")!;
  expect(panel).toHaveAttribute("data-active", "true");
  expect(panel.querySelector("tbody")).toHaveTextContent("38 av 122");
  expect(panel.querySelectorAll("tbody tr")).toHaveLength(4);
});

it("links the English newsroom to verified Swedish reports without loading sales forms", async () => {
  const requests = await openPage("/research");
  expect(
    await screen.findByRole("link", {
      name: /2 December 2026, the US National Security Agency/,
    }),
  ).toHaveAttribute("href", expect.stringContaining("www.nsa.gov/"));
  expect(
    await screen.findByRole("link", { name: "Cite finding" }),
  ).toHaveAttribute("href", "/pqc-index/se-sweden/2026-12-14/en#cite");
  expect(screen.getByRole("link", { name: "Cite Skåne län" })).toHaveAttribute(
    "href",
    "/pqc-index/se224-skane-lan/2026-12-14/en#cite",
  );
  expect(requests).not.toHaveBeenCalled();
});

it("copies one research reference with the dated link and About Talva", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
  const requests = await openPage("/pqc-index/se224-skane-lan/2026-12-14/en");
  fireEvent.click(
    await screen.findByRole("button", { name: "Copy reference + About Talva" }),
  );
  await screen.findByText("Citation copied");
  expect(writeText).toHaveBeenCalledWith(
    "Source: Talva Research, Skåne län Post-Quantum Readiness Index — 2026-12-14.\n" +
      "https://talva.dev/pqc-index/se224-skane-lan/2026-12-14/en\n\n" +
      TALVA_ABOUT.en,
  );
  const box = within(screen.getByRole("region", { name: "About Talva" }));
  expect(box.getAllByRole("button")).toHaveLength(1);
  expect(box.queryByText(/ML-KEM/)).not.toBeInTheDocument();
  expect(requests).not.toHaveBeenCalled();
});

it("leaves source text selectable when clipboard access fails", async () => {
  vi.stubGlobal("navigator", {
    ...navigator,
    clipboard: { writeText: vi.fn().mockRejectedValue(new Error("denied")) },
  });
  await openPage("/pqc-index/se224-skane-lan/2026-12-14/en");
  fireEvent.click(
    await screen.findByRole("button", { name: "Copy reference + About Talva" }),
  );
  expect(await screen.findByText(/Copy unavailable/)).toBeInTheDocument();
  expect(screen.getByText(/Source: Talva Research, Skåne län/)).toBeVisible();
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
  await openPage("/pqc-index/se224-skane-lan/2026-12-14/en");
  fireEvent.click(
    await screen.findByRole("button", { name: "Copy reference + About Talva" }),
  );
  await vi.waitFor(() => expect(write).toHaveBeenCalledOnce());
  const html = await formats["text/html"]!.text();
  const url = "https://talva.dev/pqc-index/se224-skane-lan/2026-12-14/en";
  expect(html).toContain(`<a href="${url}">Talva Research</a>`);
  expect(html).toContain("Skåne län");
  expect(html).toContain(TALVA_ABOUT.en);
  expect(await formats["text/plain"]!.text()).toContain(url);
});

it("shows the two weighted estimates, cluster-robust CI and Overture frame for Skåne län", async () => {
  await openPage("/pqc-index/se224-skane-lan/2026-12-14/en");
  const heading = await screen.findByRole("heading", { level: 1 });
  expect(heading.textContent).toBe("Post-Quantum Readiness in Skåne län");
  expect(heading.parentElement).toHaveTextContent(
    "469 homepages and 213 online services",
  );
  const article = heading.closest("article")!;
  const purpose = article.querySelector("#purpose")!;
  expect(purpose).toHaveTextContent("baseline for future measurements");
  const chart = article.querySelector("figure")!;
  expect(chart).toHaveTextContent("99 of 213");
  expect(chart).toHaveTextContent("99 of 213 in the sample (46.5%)");
  expect(chart).toHaveTextContent("53.5% without");
  expect(chart).toHaveTextContent("55.9% without");
  expect(article.querySelector("#tier-results")).toHaveTextContent(
    "included in the total",
  );
  expect(chart).toHaveTextContent("273 of 469");
  expect(chart).toHaveTextContent("44.1%");
  expect(chart).toHaveTextContent("54.8%");
  expect(chart).toHaveTextContent("10.7 percentage points lower");
  const press = article.querySelector("#press-charts-heading")!;
  expect(press.querySelector("a[href$='chart_en.svg']")).toBeTruthy();
  expect(article.querySelector('a[href="#cite"]')).toHaveTextContent(
    "Cite Talva Research",
  );
  expect(article.querySelectorAll("details[open]")).toHaveLength(0);
  expect(
    article.querySelector("details#methodology-panel-heading"),
  ).toHaveTextContent("Overture Maps Places");
  expect(article.querySelector("details#confidence-heading")).toHaveTextContent(
    "Cluster-robust operational estimate",
  );
  expect(article.querySelector("details#release-archive a")).toHaveAttribute(
    "href",
    "/pqc-index/se224-skane-lan/2026-12-14/en",
  );
});

it("localizes Sweden national and Värmland county reports cleanly with small-cell disclosure", async () => {
  await openPage("/pqc-index/se311-varmlands-lan");
  const article = (await screen.findByRole("heading", { level: 1 })).closest(
    "article",
  )!;
  expect(article.lang).toBe("sv");
  expect(article.querySelector("figure")).toHaveTextContent("32,5 %");
  expect(article.querySelector("figure")).toHaveTextContent("51,4 %");
  const section = await screen.findByRole("region", {
    name: "Det lokala urvalet",
  });
  expect(section).toHaveTextContent(
    "Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl.",
  );
});

it("reopens the sample panel when following the same citation link again", async () => {
  await openPage("/pqc-index/se224-skane-lan/2026-12-14/en");
  fireEvent.click(await screen.findByText("Downloads and research details"));
  const link = await screen.findByRole("link", { name: "Sample details" });
  const panel = document.querySelector<HTMLDetailsElement>(
    "#methodology-panel-heading",
  )!;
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

it("selects the Service type tab by default and places it first", async () => {
  await openPage("/pqc-index/se224-skane-lan/2026-12-14/en");
  const section = await screen.findByRole("region", {
    name: "The local sample",
  });
  expect(
    Array.from(section.querySelectorAll('[role="group"] button')).map(
      (tab) => tab.textContent,
    ),
  ).toEqual(["Service type", "Industry", "Organization type"]);
  expect(screen.getByRole("button", { name: "Service type" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

it("keeps all three Swedish breakdowns in the primary results with their original anchors", async () => {
  await openPage("/pqc-index/se-sweden");
  const card = (await screen.findByRole("heading", { level: 1 }))
    .closest("article")!
    .querySelector("#primary-results")!;
  for (const [label, id, heading] of [
    ["Bransch", "sectors-heading", "Fördelning per bransch"],
    ["Organisationstyp", "tiers-heading", "Fördelning per organisationstyp"],
    ["Tjänstetyp", "op-categories-heading", "Resultat per tjänstetyp"],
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

it("renders the 4-step sample funnel infographic explaining 500 sampled orgs vs 338 online services in Stockholm", async () => {
  await openPage("/pqc-index/se110-stockholms-lan/2026-12-14/en");
  const funnel = await screen.findByRole("figure", {
    name: /How we selected the sample/i,
  });
  expect(funnel).toHaveTextContent("13,797");
  expect(funnel).toHaveTextContent("500");
  expect(funnel).toHaveTextContent("4% of eligible organizations");
  expect(funnel).toHaveTextContent("468");
  expect(funnel).toHaveTextContent("250");
  expect(funnel).toHaveTextContent("from 133 of 500 organizations (27%)");
  const section = await screen.findByRole("region", {
    name: "The local sample",
  });
  expect(section).toHaveTextContent("Total (online services)");
});

it("explains county aggregation in the funnel when a NUTS-2 or national rollup exceeds 500 sampled orgs", async () => {
  await openPage("/pqc-index/se22-sydsverige");
  const funnel = await screen.findByRole("figure", {
    name: /Så gjorde vi urvalet/i,
  });
  expect(funnel).toHaveTextContent("845");
  expect(funnel).toHaveTextContent("Samlat urval");
  expect(funnel).toHaveTextContent(
    "Från varje område ingår högst 500 organisationer",
  );
});

it("discloses Methodology v2 partial sampling, anonymity caps and small-cell suppression", async () => {
  await openPage("/research/methodology");
  const heading = await screen.findByRole("heading", { level: 1 });
  const article = heading.closest("article")!;
  expect(article).toHaveTextContent("Methodology v4");
  expect(article).toHaveTextContent("Overture Maps Places");
  expect(article).toHaveTextContent("both 500 organizations and at most 70%");
  expect(article).toHaveTextContent("50 sampled organizations");
  expect(article).toHaveTextContent("15 reachable organizations or endpoints");
  expect(article).toHaveTextContent("Horvitz-Thompson");
  expect(article).toHaveTextContent(
    "Taylor-linearized stratified cluster ratio",
  );
  expect(article.querySelector("#sampling-and-anonymity")).toBeTruthy();
  expect(article.querySelector("#local-counts")).toBeTruthy();
  expect(article.querySelector("#corrections")).toBeTruthy();
});

it("distinguishes weighted estimates and sample counts in Swedish reports and downloads", async () => {
  await openPage("/pqc-index/se122-sodermanlands-lan/2026-12-14");
  const title = await screen.findByRole("heading", { level: 1 });
  expect(title).toHaveTextContent("Postkvantskydd i Södermanlands län");
  expect(title.parentElement).toHaveTextContent(
    "inloggningssidor, kundportaler och webbmejl",
  );
  expect(title.closest("article")).not.toHaveTextContent(/startsid/i);
  const chart = title.closest("article")!.querySelector("figure")!;
  expect(chart).toHaveTextContent("57 av 151 i urvalet");
  expect(chart).toHaveTextContent("Viktad uppskattning");
  expect(chart).toHaveTextContent("38,3 %");
  const svg = decodeURIComponent(chart.querySelector("a")!.href);
  expect(svg).toContain("Viktad uppskattning");
  expect(svg).toContain("57 av 151 i urvalet");
  expect(svg).toContain("Hemsidor");
  expect(document.querySelector("#service-results")).toHaveTextContent(
    "62,3 %",
  );
});

it("lets journalists copy the full AI Markdown report at the top and inspect both with/without & TLS 1.3/1.2 figures", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
  await openPage("/pqc-index/se-sweden/2026-12-14");
  const copyBtn = await screen.findByRole("button", {
    name: "Kopiera hela rapporten för AI",
  });
  const mdLink = screen.getByRole("link", { name: "Öppna AI-version (.md)" });
  expect(mdLink).toHaveAttribute(
    "href",
    "/pqc-index/releases/se-sweden/2026-12-14/report_sv.md",
  );
  const topPngLink = screen.getByRole("link", {
    name: "Pressgrafik (2× PNG)",
  });
  expect(topPngLink).toHaveAttribute(
    "href",
    "/pqc-index/releases/se-sweden/2026-12-14/chart_sv.png",
  );
  const visiblePressCard = document.querySelector(
    'section[aria-labelledby="visible-press-graphic-heading"]',
  )!;
  expect(
    visiblePressCard.querySelector(
      'img[src="/pqc-index/releases/se-sweden/2026-12-14/chart_sv.png"]',
    ),
  ).toBeTruthy();

  // Top primary chart leads with with-protection % (matching LocalSample & press charts) + shows without-protection complement
  const chart = document.querySelector("article figure")!;
  expect(chart).toHaveTextContent("57,4 %");
  expect(chart).toHaveTextContent("44,4 %");
  expect(chart).toHaveTextContent("42,6 % utan skydd");
  expect(chart).toHaveTextContent("55,6 % utan skydd");

  // Service type breakdown shows with-protection %, classical TLS 1.3 %, and legacy TLS <=1.2 %
  const serviceTable = document.querySelector("#service-results")!;
  expect(serviceTable).toHaveTextContent("21,7 %");
  expect(serviceTable).toHaveTextContent("TLS 1.3 49,5 %");
  expect(serviceTable).toHaveTextContent("≤1.2 28,8 %");

  fireEvent.click(copyBtn);
  await screen.findByText(/Kopierad — klistra in i din AI/);
  expect(writeText).toHaveBeenCalledOnce();
  const copied = writeText.mock.calls[0]![0] as string;
  expect(copied).toContain("# Postkvantskydd i Sverige (2026-12-14)");
  expect(copied).toContain("57,4 %");
  expect(copied).toContain("44,4 %");
  expect(copied).toContain("49,5 %");
  expect(copied).toContain("28,8 %");
  expect(copied).toContain("51,8 % – 59,4 %");
  expect(copied).toContain("Microsoft 365: 45,6 %");
  expect(copied).toContain("Föreslagen källhänvisning vid citering:");
  expect(copied).not.toContain("Till AI-assistenten");
  expect(copied).not.toContain("Ta med faktarutan");
  expect(copied).toContain(
    "[Källa: Talva Research, Postkvantindex för Sverige — 2026-12-14.](https://talva.dev/pqc-index/se-sweden/2026-12-14)",
  );
  expect(copied).toContain(`> **Om Talva**\n>\n> ${TALVA_ABOUT.sv}`);
  const summary = screen.getByText("Förhandsgranska AI-underlag");
  fireEvent.click(summary);
  await screen.findByText(/Föreslagen källhänvisning vid citering:/, {
    selector: "pre",
  });
  expect(summary.parentElement?.querySelector("pre")?.textContent).toBe(copied);
});
