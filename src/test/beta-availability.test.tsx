import { QueryClient } from "@tanstack/react-query";
import {
  RouterProvider,
  createMemoryHistory,
  createRouter,
} from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Consent behavior has its own tests; this suite isolates beta availability.
vi.mock("@/components/CookieConsent", () => ({ CookieConsent: () => null }));

const BETA_STATUS_URL = "https://sites.talva.dev/f/rid_eyJ2IjoxLCJtb2RlbCI6Im1hcmtldGluZ19mb3JtIiwia2luZCI6ImVudGl0eV91dWlkX3Y3IiwidmFsdWUiOiIwMWEyNjE4YS00ZjlhLTczMDAtYjUwMC00MDA0MzgyNTQzMTUifQ";
const BETA_LABEL = "Request beta access";
const DIALOG_TITLE = "Join the Talva beta waitlist";

/**
 * Replaces the browser's fetch with one that answers the beta-open check in a fixed way. Every
 * other address (the webinar check) is answered as closed, so only beta behaviour is under test.
 */
function stubBetaStatus(answer: { status: number } | Error) {
  const fetchMock = vi.fn((url: unknown) => {
    if (String(url) !== BETA_STATUS_URL) return Promise.resolve({ status: 404 });
    return answer instanceof Error
      ? Promise.reject(answer)
      : Promise.resolve({ status: answer.status });
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

async function renderSite(path = "/") {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
    context: { queryClient: new QueryClient() },
  });
  // The router has to finish loading before it renders a page.
  await router.load();
  render(<RouterProvider router={router} />);
}

/** Waits until the check has been made and its answer has been applied to the page. */
async function settled(fetchMock: (url: unknown) => unknown) {
  await vi.waitFor(() => expect(fetchMock).toHaveBeenCalled());
  await new Promise((resolve) => setTimeout(resolve, 0));
}

/** Every entry point that opens the beta dialog: the hero link, the waitlist button, the header. */
function betaEntryPoints() {
  return [
    ...screen.queryAllByText(BETA_LABEL),
    ...screen.queryAllByRole("link", { name: "Join beta" }),
  ];
}

describe("Beta signup availability", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    vi.unstubAllGlobals();
  });

  it("asks Talva whether the beta form is open, without caching", async () => {
    const fetchMock = stubBetaStatus({ status: 200 });
    await renderSite();

    expect(fetchMock).toHaveBeenCalledWith(
      BETA_STATUS_URL,
      expect.objectContaining({ method: "GET", cache: "no-store" }),
    );
  });

  it("shows every beta entry point while the form is open", async () => {
    stubBetaStatus({ status: 200 });
    await renderSite();

    await screen.findAllByText(BETA_LABEL);
    expect(screen.getAllByText(BETA_LABEL)).toHaveLength(2);
    expect(screen.getByRole("link", { name: "Join beta" })).toBeInTheDocument();
  });

  it("hides every beta entry point when the form is not open", async () => {
    const fetchMock = stubBetaStatus({ status: 404 });
    await renderSite();

    await settled(fetchMock);
    expect(betaEntryPoints()).toHaveLength(0);
  });

  it("hides every beta entry point when the check cannot be made", async () => {
    const fetchMock = stubBetaStatus(new Error("network down"));
    await renderSite();

    await settled(fetchMock);
    expect(betaEntryPoints()).toHaveLength(0);
  });

  it("keeps the entry points hidden while the check never answers", async () => {
    const fetchMock = vi.fn((url: unknown) =>
      String(url) === BETA_STATUS_URL ? new Promise(() => {}) : Promise.resolve({ status: 404 }),
    );
    vi.stubGlobal("fetch", fetchMock);
    await renderSite();

    await settled(fetchMock);
    expect(betaEntryPoints()).toHaveLength(0);
  });

  it("does not open the dialog from a /#beta address while the form is closed", async () => {
    const fetchMock = stubBetaStatus({ status: 404 });
    await renderSite("/#beta");

    await settled(fetchMock);
    expect(screen.queryByText(DIALOG_TITLE)).toBeNull();
  });

  it("opens the dialog from a /#beta address while the form is open", async () => {
    stubBetaStatus({ status: 200 });
    await renderSite("/#beta");

    await screen.findByText(DIALOG_TITLE);
  });
});
