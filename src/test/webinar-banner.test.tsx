import { QueryClient } from "@tanstack/react-query";
import {
  RouterProvider,
  createMemoryHistory,
  createRouter,
} from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// The webinar banner is the site-wide promotion; the waitlist modal keeps the webinar checkbox.
describe("Webinar banner", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  it("promotes the webinar and can be dismissed for the rest of the visit", async () => {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ["/"] }),
      context: { queryClient: new QueryClient() },
    });
    // The router has to finish loading before it renders a page.
    await router.load();
    render(<RouterProvider router={router} />);

    await screen.findByText("See Talva in 30 minutes");
    expect(screen.getByRole("button", { name: /Get a webinar invitation/ })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Dismiss this banner" }));

    expect(screen.queryByText("See Talva in 30 minutes")).not.toBeInTheDocument();
    expect(window.sessionStorage.getItem("talva-webinar-banner-dismissed")).toBe("1");
  });
});
