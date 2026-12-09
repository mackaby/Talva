import { afterEach, describe, expect, it, vi } from "vitest";
import { buildSignupPayload, submitTalvaSignup } from "@/lib/signup";

const details = {
  name: " Test Visitor ",
  email: " VISITOR@EXAMPLE.COM ",
  company: " Example Company ",
  companySize: "size_1_10",
  role: " Owner ",
  phone: "",
};

afterEach(() => vi.unstubAllGlobals());

describe("Separate Talva signups", () => {
  it("webinar invitations collect the same details as beta access", () => {
    const payload = buildSignupPayload("webinar", details, true, {});
    expect(payload).toEqual({
      visitor_name: "Test Visitor",
      email: "visitor@example.com",
      consent: true,
      company: "Example Company",
      company_size: "size_1_10",
      job_title: "Owner",
      phone: "",
    });
    expect(payload).not.toHaveProperty("webinar_invite");
  });

  it("beta requests retain company details and explicit webinar interest", () => {
    const payload = buildSignupPayload("beta", details, true, {});
    expect(payload).toMatchObject({
      company: "Example Company",
      company_size: "size_1_10",
      job_title: "Owner",
      webinar_invite: true,
    });
    expect(buildSignupPayload("beta", details, false, {})).toHaveProperty(
      "webinar_invite",
      false,
    );
  });

  it("does not send a form or report success without its own destination", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    expect(
      await submitTalvaSignup(
        undefined,
        buildSignupPayload("webinar", details, false, {}),
      ),
    ).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends to the supplied destination and only confirms Talva's accepted response", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ status: 202 })
      .mockResolvedValueOnce({ status: 400 });
    vi.stubGlobal("fetch", fetchMock);
    const payload = buildSignupPayload("webinar", details, false, {});
    const url = "https://forms.example.com/webinar";
    expect(await submitTalvaSignup(url, payload)).toBe(true);
    expect(fetchMock).toHaveBeenCalledWith(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    expect(await submitTalvaSignup(url, payload)).toBe(false);
  });

  it("does not report success when delivery fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Offline")));
    expect(
      await submitTalvaSignup(
        "https://forms.example.com/webinar",
        buildSignupPayload("webinar", details, false, {}),
      ),
    ).toBe(false);
  });
});
