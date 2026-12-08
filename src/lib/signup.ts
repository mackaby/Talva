export type SignupKind = "beta" | "webinar";

interface SignupFields {
  name: string;
  email: string;
  company: string;
  companySize: string;
  role: string;
  phone: string;
}

/** Keep company/application fields out of webinar-only requests. */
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
  return kind === "webinar"
    ? contact
    : {
        ...contact,
        company: form.company.trim(),
        company_size: form.companySize,
        job_title: form.role.trim(),
        phone: form.phone.trim(),
        webinar_invite: webinarInvite,
      };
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
