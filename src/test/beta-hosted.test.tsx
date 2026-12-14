import { StrictMode, type ReactNode } from "react";
import { act, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { BetaHostedForm } from "@/components/SignupDialog";

// The browser check covers the real dialog; this test isolates script lifecycle from its focus trap.
vi.mock("@/components/ui/dialog", () => ({
  DialogHeader: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  DialogTitle: ({ children }: { children: ReactNode }) => <h2>{children}</h2>,
  DialogDescription: ({ children }: { children: ReactNode }) => <p>{children}</p>,
}));

describe("Hosted beta form lifecycle", () => {
  it("mounts once under Strict Mode, clears injected nodes, and mounts fresh on reopen", async () => {
    const first = render(<StrictMode><BetaHostedForm /></StrictMode>);
    await act(async () => { await Promise.resolve(); });
    const scripts = document.querySelectorAll<HTMLScriptElement>('script[data-talva-form="rid_eyJ2IjoxLCJtb2RlbCI6Im1hcmtldGluZ19mb3JtIiwia2luZCI6ImVudGl0eV91dWlkX3Y3IiwidmFsdWUiOiIwMWEyNjE4YS00ZjlhLTczMDAtYjUwMC00MDA0MzgyNTQzMTUifQ"]');
    expect(scripts).toHaveLength(1);
    const script = scripts[0];
    if (!script?.parentElement) throw new Error("Embed script missing");
    const container = script.parentElement;
    expect(script.src).toBe("https://sites.talva.dev/_talva/forms/embed.js");
    expect(script.async).toBe(true);
    container.appendChild(document.createElement("iframe"));
    first.unmount();
    expect(container.childElementCount).toBe(0);

    const second = render(<BetaHostedForm />);
    await act(async () => { await Promise.resolve(); });
    const fresh = document.querySelector('script[data-talva-form="rid_eyJ2IjoxLCJtb2RlbCI6Im1hcmtldGluZ19mb3JtIiwia2luZCI6ImVudGl0eV91dWlkX3Y3IiwidmFsdWUiOiIwMWEyNjE4YS00ZjlhLTczMDAtYjUwMC00MDA0MzgyNTQzMTUifQ"]');
    expect(fresh).not.toBeNull();
    expect(fresh).not.toBe(script);
    second.unmount();
  });
});