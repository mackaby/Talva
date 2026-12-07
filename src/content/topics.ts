// Topic clusters that are not tied to a single app type.
export interface Topic {
  slug: string;
  parentTopic?: typeof migrationTopic;
  name: string;
  definition: string;
  intro: string;
  questions: string[];
}

export const migrationTopic = "post-quantum-migration" as const;

export const topics: Topic[] = [
  {
    slug: "post-quantum-standards",
    parentTopic: migrationTopic,
    name: "Post-quantum standards and advisories",
    definition:
      "Find which post-quantum guidance applies to your systems and what it asks you to do.",
    intro:
      "Start with the system owner and the relevant contract or program. National Security Systems guidance, U.S. federal agency requirements, and enterprise planning guidance have different scopes.",
    questions: ["Who does the December 2 NSA advisory cover?"],
  },
  {
    slug: "cryptographic-inventory",
    parentTopic: migrationTopic,
    name: "Cryptographic inventory",
    definition:
      "Map the cryptography your internal apps use and identify the dependencies that determine migration order.",
    intro:
      "Record one cryptographic function per environment. Give each row an owner, the evidence you have, and the next decision.",
    questions: ["What should a cryptographic inventory include?"],
  },
  {
    slug: migrationTopic,
    name: "Post-quantum migration",
    definition:
      "Plan, verify, and repeat post-quantum migration for existing internal workflows.",
    intro:
      "Follow an existing workflow from sign-in through its business action. Use that map to choose what to migrate and what to verify.",
    questions: ["How do you choose a first migration pilot?"],
  },
  {
    slug: "post-quantum-transport",
    parentTopic: migrationTopic,
    name: "Post-quantum transport",
    definition:
      "Verify hybrid key exchange, certificate authentication, and separate connections through proxies.",
    intro:
      "Trace each connection that a request crosses. Where a proxy terminates TLS, check the negotiated group and peer authentication on both sides.",
    questions: ["What does hybrid post-quantum TLS protect?"],
  },
  {
    slug: "post-quantum-identity",
    parentTopic: migrationTopic,
    name: "Post-quantum identity",
    definition:
      "Plan signature and verification changes for internal access tokens and external identity providers.",
    intro:
      "List who issues or verifies each token. Test actual clients and gateways before changing the signing algorithm or published keys.",
    questions: ["How do you verify that token consumers support ML-DSA?"],
  },
  {
    slug: "post-quantum-signing",
    parentTopic: migrationTopic,
    name: "Post-quantum release signing",
    definition:
      "Trace the signed artifact, trusted key, and verifier in a release pipeline.",
    intro:
      "For one release, identify what the signature binds, where verification is enforced, and what evidence you retain after rotating the key.",
    questions: ["How can you prove what a release signature covers?"],
  },
  {
    slug: "post-quantum-assurance",
    parentTopic: migrationTopic,
    name: "Post-quantum evaluation and assurance",
    definition:
      "Compare migration approaches using a shared workflow and the same evidence requirements.",
    intro:
      "Set a common finish line for each approach. Include the same business checks, cryptographic verification, and rollback rehearsal.",
    questions: [
      "How do you compare a platform-based migration with an in-place upgrade?",
    ],
  },
  {
    slug: "post-quantum-ai-agents",
    parentTopic: migrationTopic,
    name: "Post-quantum migration for AI agents",
    definition:
      "Trace one action through the agent client, credential, tool endpoint, and business data.",
    intro:
      "Start with an action users can describe, such as looking up a purchase order. Check identity, authorization, transport, and audit evidence along the full request path.",
    questions: [
      "What do you check when an agent reads from a system you already run?",
    ],
  },
  {
    slug: "ai-native-software",
    name: "Consistency in AI-built company software",
    definition:
      "AI-native software is software built with AI agents and used by both people and agents. The main challenge for companies is keeping it consistent as more of it gets built.",
    intro:
      "When many teams and agents build internal apps in different ways, companies end up with duplicated data, different access rules and no shared history. These guides cover what should stay the same across every app, and how to get there.",
    questions: [
      "What should stay consistent across apps built by AI?",
      "Why does a shared platform matter more than the choice of model?",
      "How do people and agents work in the same app safely?",
    ],
  },
  {
    slug: "agentic-clients",
    name: "Agentic clients and client independence",
    definition:
      "An agentic client is the tool someone uses to direct an AI agent, such as Codex, Claude Code, OpenCode or OpenClaw.",
    intro:
      "Teams pick different agentic clients and change them often. These guides explain why the client should be swappable, and why the platform underneath should not depend on any one of them.",
    questions: [
      "What is the difference between being client-agnostic and model-agnostic?",
      "What happens to your apps when your team changes agentic client?",
    ],
  },
  {
    slug: "vibe-engineering",
    name: "Vibe engineering: when everyone in the company builds apps",
    definition:
      "Vibe engineering is building software with AI tools at vibe-coding speed while keeping review, ownership and shared rules for data and access.",
    intro:
      "AI tools now let employees across a company build working internal apps in an afternoon. That solves real problems and creates new ones: unowned apps, inconsistent data handling and a new kind of shadow IT. These guides cover what changes, the risks security agencies and practitioners point to, and how companies can govern it without banning it.",
    questions: [
      "What is the difference between vibe coding and vibe engineering?",
      "How should a company govern apps its employees build with AI?",
      "How does vibe coding change shadow IT?",
    ],
  },
];

export const getTopic = (slug: string) => topics.find((t) => t.slug === slug);
