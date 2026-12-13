import { Blob as NodeBlob } from "node:buffer";
import { QueryClient } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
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
    await screen.findByRole("link", { name: "Cite finding" }),
  ).toHaveAttribute("href", "/pqc-index/skane-oresund/2026-12-07/en#cite");
  expect(screen.getByRole("link", { name: "Cite Sweden" })).toHaveAttribute(
    "href",
    "/pqc-index/sweden-national/2026-12-07/en#cite",
  );
  expect(requests).not.toHaveBeenCalled();
});

it("copies the dated finding and source separately from the publisher note on a rolling page", async () => {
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
  expect(writeText.mock.calls[0]?.[0]).toContain("17 of 43");
  expect(writeText.mock.calls[0]?.[0]).toContain(url);
  const source = screen.getByRole("button", { name: "Copy source" });
  await act(async () => {
    fireEvent.click(source);
  });
  expect(writeText.mock.calls[1]?.[0]).toBe(
    "Source: Talva Research, Central Texas & Austin Post-Quantum Readiness Index — 2026-12-07. " +
      url,
  );
  expect(writeText.mock.calls.flat().join(" ")).not.toContain("platform");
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
  expect(html).not.toContain("platform");
  expect(await formats["text/plain"]!.text()).toContain(url);
});
