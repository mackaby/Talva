export type SignupKind = "beta" | "webinar";

interface SignupFields {
  name: string;
  email: string;
  company: string;
  companySize: string;
  role: string;
  phone: string;
}

/** Both forms collect the same details; only beta carries the webinar checkbox. */
export function buildSignupPayload(
  kind: SignupKind,
  form: SignupFields,
  webinarInvite: boolean,
  attribution: Record<string, string>,
) {
  const contact = {
    ...attribution,
    visitor_name: form.name.trim(),
    email: form.email.trim().toLowerCase(),
    consent: true,
  };
  const details = {
    ...contact,
    company: form.company.trim(),
    company_size: form.companySize,
    job_title: form.role.trim(),
    phone: form.phone.trim(),
  };
  return kind === "webinar"
    ? details
    : { ...details, webinar_invite: webinarInvite };
}

/**
 * Talva decides whether a form is currently open: its status address answers 200 while the form
 * accepts submissions. Anything else — another status, a network error or a timeout — means closed.
 * Runs in the browser only, so it never delays or blocks server rendering.
 */
export async function isTalvaFormOpen(
  url: string,
  timeoutMs = 3000,
): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      method: "GET",
      credentials: "omit",
      cache: "no-store",
      signal: controller.signal,
    });
    return response.status === 200;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
    controller.abort();
  }
}

/** Each form needs its own confirmed public Talva endpoint. Never fall back to beta for webinars. */
export async function submitTalvaSignup(
  url: string | undefined,
  payload: ReturnType<typeof buildSignupPayload>,
): Promise<boolean> {
  if (!url?.trim()) return false;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    return response.status === 202;
  } catch {
    return false;
  }
}
