import { QueryClient } from "@tanstack/react-query";
import {
  RouterProvider,
  createMemoryHistory,
  createRouter,
} from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Consent behavior has its own tests; this suite isolates webinar availability.
vi.mock("@/components/CookieConsent", () => ({ CookieConsent: () => null }));

const HEADLINE = "See Talva in 30 minutes";
const STATUS_URL = "https://sites.talva.dev/f/webinar";
const WEBINAR_PAGE_URL = "https://sites.talva.dev/webinar/";

/** Replaces the browser's fetch with one that answers the webinar-open check in a fixed way. */
function stubWebinarStatus(answer: { status: number } | Error) {
  const fetchMock = vi.fn(() =>
    answer instanceof Error ? Promise.reject(answer) : Promise.resolve({ status: answer.status }),
  );
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

async function renderSite() {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ["/"] }),
    context: { queryClient: new QueryClient() },
  });
  // The router has to finish loading before it renders a page.
  await router.load();
  render(<RouterProvider router={router} />);
}

/** Waits until the check has been made and its answer has been applied to the page. */
async function settled(fetchMock: () => unknown) {
  await vi.waitFor(() => expect(fetchMock).toHaveBeenCalled());
  await new Promise((resolve) => setTimeout(resolve, 0));
}

describe("Webinar banner", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    vi.unstubAllGlobals();
  });

  it("shows the banner and links to the webinar page while the signup is open", async () => {
    const fetchMock = stubWebinarStatus({ status: 200 });
    await renderSite();

    expect(fetchMock).toHaveBeenCalledWith(
      STATUS_URL,
      expect.objectContaining({ credentials: "omit" }),
    );
    await screen.findByText(HEADLINE);
    expect(screen.getByRole("link", { name: /Get a webinar invitation/ })).toHaveAttribute(
      "href",
      WEBINAR_PAGE_URL,
    );
  });

  it("keeps the banner hidden when the signup is not open", async () => {
    const fetchMock = stubWebinarStatus({ status: 404 });
    await renderSite();

    await settled(fetchMock);
    expect(screen.queryByText(HEADLINE)).toBeNull();
  });

  it("keeps the banner hidden when the check cannot be made", async () => {
    const fetchMock = stubWebinarStatus(new Error("network down"));
    await renderSite();

    await settled(fetchMock);
    expect(screen.queryByText(HEADLINE)).toBeNull();
  });

  it("keeps the banner hidden while the check never answers", async () => {
    const fetchMock = vi.fn(() => new Promise(() => {}));
    vi.stubGlobal("fetch", fetchMock);
    await renderSite();

    await settled(fetchMock);
    expect(screen.queryByText(HEADLINE)).toBeNull();
  });

  it("can be dismissed for the rest of the visit", async () => {
    stubWebinarStatus({ status: 200 });
    await renderSite();
    await screen.findByText(HEADLINE);

    fireEvent.click(screen.getByRole("button", { name: "Dismiss this banner" }));

    expect(screen.queryByText(HEADLINE)).toBeNull();
    expect(window.sessionStorage.getItem("talva-webinar-banner-dismissed")).toBe("1");
  });
});
