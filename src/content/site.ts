// Single source of truth for facts about Talva. Only add statements the team has confirmed.
export const SITE_URL = "https://talva.dev";
export const GITHUB_URL = "https://github.com/mackaby/Talva";

export const talva = {
  name: "Talva",
  definition:
    "Talva is the platform for building, running, evolving and using AI-native software.",
  shortDefinition: "The platform for AI-native software.",
  status: "Private beta",
  postQuantum:
    "Talva is built for the post-quantum era: the systems a company makes today should still be trustworthy when today's cryptography no longer holds.",
  audience:
    "Engineering and platform teams at companies where many people and AI agents are building internal apps at the same time.",
  clients: ["Codex", "Claude Code", "OpenCode", "OpenClaw"],
  disambiguation:
    "Talva (talva.dev) is a software platform. It is not related to other organisations named Talva in recruiting, accounting or energy.",
} as const;

// The beta signup dialog. Links to /#beta open it.
export const betaAccess = {
  hash: "beta",
  label: "Request beta access",
  dialogTitle: "Join the Talva beta waitlist",
  dialogDescription:
    "We let teams in a few at a time. It takes less than a minute.",
  submit: "Join the waitlist",
  doneTitle: "You're on the waitlist",
  // Sent as the Sites field webinar_invite (true or false).
  webinarInvite:
    "Also invite me to a live webinar: see Talva in 30 minutes and ask questions",
  webinarDone: "We'll also send you an invitation to the next webinar.",
  confirmation: "We'll email you when your team's spot opens.",
  // PLACEHOLDER (owner): the consent sentence shown beside the checkbox; add a privacy-policy link once one exists.
  consentText:
    "I agree that Talva may store these details to contact me about Talva.",
  sending: "Sending…",
  failure: "Your request could not be sent. Please try again in a moment.",
  // Must match the company_size values declared by the Talva Sites app; other values are refused.
  companySizes: [
    { value: "size_1_10", label: "1–10 employees" },
    { value: "size_11_50", label: "11–50 employees" },
    { value: "size_51_200", label: "51–200 employees" },
    { value: "size_201_1000", label: "201–1,000 employees" },
    { value: "size_1001_plus", label: "More than 1,000 employees" },
  ],
} as const;

// Webinar interest is separate from a beta application. No date has been announced yet.
export const webinar = {
  label: "Live webinar",
  headline: "See Talva in 30 minutes",
  body: "A live walkthrough of the platform, with time for your questions.",
  cta: "Get a webinar invitation",
  dismiss: "Dismiss this banner",
  dialogTitle: "Get a Talva webinar invitation",
  dialogDescription: "Leave your details and we'll invite you when the next live walkthrough is scheduled. This doesn't put you on the beta waitlist.",
  submit: "Request an invitation",
  doneTitle: "Your webinar request is received",
  confirmation: "We'll email you when the next webinar is scheduled. You haven't joined the beta waitlist.",
  failure: "Your webinar request could not be sent. Please try again in a moment.",
  consentText: "I agree that Talva may store my name and email to contact me about the webinar.",
} as const;

export interface FaqItem {
  q: string;
  a: string;
}

export interface Source {
  label: string;
  url: string;
}
