// Cloudflare Turnstile for the site's Talva forms.
//
// Talva checks the widget's token on every public form submit once the instance has a Turnstile
// secret configured, and reads it from the reserved body field `_talva_proof`. The site key is
// public and safe in the browser bundle. Leave VITE_TURNSTILE_SITE_KEY unset until the Talva
// release that strips `_talva_proof` is live: an older Talva refuses the unknown field.
export const TURNSTILE_SITE_KEY: string | undefined =
  (import.meta.env["VITE_TURNSTILE_SITE_KEY"] as string | undefined)?.trim() ||
  undefined;

/** The body field Talva reads the Turnstile token from. */
export const TALVA_PROOF_FIELD = "_talva_proof";

/** Turnstile tokens are at most 2048 characters. */
export const TURNSTILE_TOKEN_MAX_LENGTH = 2048;

/** Adds the Turnstile token to a Talva form body; without a token the body is unchanged. */
export function withTalvaProof<T extends Record<string, unknown>>(
  body: T,
  token: string | null | undefined,
): T | (T & { [TALVA_PROOF_FIELD]: string }) {
  return token ? { ...body, [TALVA_PROOF_FIELD]: token } : body;
}
