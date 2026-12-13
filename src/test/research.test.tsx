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

it("keeps service type first and selected when Blekinge's category breakdowns are withheld", async () => {
  await openPage("/pqc-index/se221-blekinge-lan");
  const service = await screen.findByRole("button", { name: "Tjänstetyp" });
  expect(service).toHaveAttribute("aria-pressed", "true");
  const controls = service.parentElement!;
  expect(controls.querySelector("button")).toBe(service);
  const panel = document.getElementById("service-results")!;
  expect(panel).toHaveAttribute("data-active", "true");
  expect(panel.querySelector("tbody")).toHaveTextContent("8 av 27");
  expect(panel.querySelectorAll("tbody tr")).toHaveLength(1);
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
  ).toHaveAttribute("href", "/pqc-index/se-sweden/2026-12-13/en#cite");
  expect(screen.getByRole("link", { name: "Cite Skåne län" })).toHaveAttribute(
    "href",
    "/pqc-index/se224-skane-lan/2026-12-13/en#cite",
  );
  expect(requests).not.toHaveBeenCalled();
});

it("includes the platform credit and dated URL on both copy paths from a rolling page", async () => {
  const writeText = vi
    .fn<(value: string) => Promise<void>>()
    .mockResolvedValue(undefined);
  vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
  const requests = await openPage("/pqc-index/se224-skane-lan/2026-12-13/en");
  const quote = await screen.findByRole("button", {
    name: "Copy finding + link",
  });
  fireEvent.click(quote);
  await screen.findByText("Citation copied");
  const url = "https://talva.dev/pqc-index/se224-skane-lan/2026-12-13/en";
  expect(writeText.mock.calls[0]?.[0]).toContain("153 of 246 online services");
  expect(writeText.mock.calls[0]?.[0]).toContain("62.2%");
  expect(writeText.mock.calls[0]?.[0]).toContain(url);
  const source = screen.getByRole("button", { name: "Copy source" });
  await act(async () => {
    fireEvent.click(source);
  });
  expect(writeText.mock.calls[1]?.[0]).toBe(
    "Source: Talva Research, Skåne län Post-Quantum Readiness Index — 2026-12-13. " +
      "Talva is an app platform for building AI-driven systems with post-quantum security. " +
      url,
  );
  for (const [value] of writeText.mock.calls)
    expect(value).toContain(
      "Talva is an app platform for building AI-driven systems with post-quantum security",
    );
  expect(
    within(screen.getByRole("region", { name: "About Talva" })).getByText(
      /next generation of AI-driven apps/,
    ),
  ).toBeInTheDocument();
  expect(requests).not.toHaveBeenCalled();
});

it("copies reusable About boilerplate with the platform link, not a regional finding", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
  await openPage("/pqc-index/se224-skane-lan/2026-12-13/en");
  fireEvent.click(
    await screen.findByRole("button", { name: "Copy About Talva + link" }),
  );
  await screen.findByText("Citation copied");
  expect(writeText).toHaveBeenCalledWith(
    `${TALVA_ABOUT.en}\nhttps://talva.dev`,
  );
});

it("leaves source text selectable when clipboard access fails", async () => {
  vi.stubGlobal("navigator", {
    ...navigator,
    clipboard: { writeText: vi.fn().mockRejectedValue(new Error("denied")) },
  });
  await openPage("/pqc-index/se224-skane-lan/2026-12-13/en");
  fireEvent.click(await screen.findByRole("button", { name: "Copy source" }));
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
  await openPage("/pqc-index/se224-skane-lan/2026-12-13/en");
  fireEvent.click(
    await screen.findByRole("button", { name: "Copy finding + link" }),
  );
  await vi.waitFor(() => expect(write).toHaveBeenCalledOnce());
  const html = await formats["text/html"]!.text();
  const url = "https://talva.dev/pqc-index/se224-skane-lan/2026-12-13/en";
  expect(html).toContain(`<a href="${url}">Talva Research</a>`);
  expect(html).toContain("Skåne län");
  expect(html).toContain(
    "Talva is an app platform for building AI-driven systems with post-quantum security",
  );
  expect(await formats["text/plain"]!.text()).toContain(url);
});

it("shows the two observed rates, cluster-robust CI and Overture frame for Skåne län", async () => {
  await openPage("/pqc-index/se224-skane-lan/2026-12-13/en");
  const heading = await screen.findByRole("heading", { level: 1 });
  expect(heading.textContent).toMatch(
    /62\.2% of services tested in Skåne län/i,
  );
  const article = heading.closest("article")!;
  const purpose = article.querySelector("#purpose")!;
  expect(purpose).toHaveTextContent("baseline for future measurements");
  const chart = article.querySelector("figure")!;
  expect(chart).toHaveTextContent("153 of 246");
  expect(chart).toHaveTextContent("201 of 479");
  expect(chart).toHaveTextContent("62.2%");
  expect(chart).toHaveTextContent("42.0%");
  expect(chart).toHaveTextContent("20.2 percentage points");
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
    "/pqc-index/se224-skane-lan/2026-12-13/en",
  );
});

it("localizes Sweden national and Värmland county reports cleanly with small-cell disclosure", async () => {
  await openPage("/pqc-index/se311-varmlands-lan");
  const article = (await screen.findByRole("heading", { level: 1 })).closest(
    "article",
  )!;
  expect(article.lang).toBe("sv");
  expect(article.querySelector("figure")).toHaveTextContent("76,3 %");
  expect(article.querySelector("figure")).toHaveTextContent("55,1 %");
  const section = await screen.findByRole("region", {
    name: "Det lokala urvalet",
  });
  expect(section).toHaveTextContent(
    "Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl.",
  );
});

it("reopens the sample panel when following the same citation link again", async () => {
  await openPage("/pqc-index/se224-skane-lan/2026-12-13/en");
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
  await openPage("/pqc-index/se224-skane-lan/2026-12-13/en");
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

it("renders the 4-step sample funnel infographic explaining 500 sampled orgs vs 263 online services in Stockholm", async () => {
  await openPage("/pqc-index/se110-stockholms-lan/2026-12-13/en");
  const funnel = await screen.findByRole("figure", {
    name: /How the numbers connect/i,
  });
  expect(funnel).toHaveTextContent("6,239");
  expect(funnel).toHaveTextContent("500");
  expect(funnel).toHaveTextContent("8% of frame");
  expect(funnel).toHaveTextContent("488");
  expect(funnel).toHaveTextContent("263");
  expect(funnel).toHaveTextContent("across 164 of 500 sampled orgs (33%)");
  const section = await screen.findByRole("region", {
    name: "The local sample",
  });
  expect(section).toHaveTextContent("Total (online services)");
});

it("explains county aggregation in the funnel when a NUTS-2 or national rollup exceeds 500 sampled orgs", async () => {
  await openPage("/pqc-index/se22-sydsverige");
  const funnel = await screen.findByRole("figure", {
    name: /Så hänger siffrorna ihop/i,
  });
  expect(funnel).toHaveTextContent("551");
  expect(funnel).toHaveTextContent("Sammanlagt länsurval");
  expect(funnel).toHaveTextContent("varje län begränsat till max 500 & ≤70 %");
});

it("discloses Methodology v2 partial sampling, anonymity caps and small-cell suppression", async () => {
  await openPage("/research/methodology");
  const heading = await screen.findByRole("heading", { level: 1 });
  const article = heading.closest("article")!;
  expect(article).toHaveTextContent("Methodology v2");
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
