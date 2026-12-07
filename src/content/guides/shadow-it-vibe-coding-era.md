---
status: published
title: "The new shadow IT: what happens when everyone can build apps"
description: "AI tools let any employee build working apps in an afternoon. Here is how that changes shadow IT, what the real risks are, and what companies are doing about it."
date: 2026-11-21
updated: 2026-11-22
authors: [talva-team]
reviewers: []
cluster: vibe-engineering
readingTime: "7 min read"
order: 50
---

## Short answer

AI-assisted app building adds another form of shadow IT: software employees create and run outside the organisation’s known ownership and review processes. It can live in personal hosting accounts or inside company infrastructure. Start with discovery and consequence-based triage, then give useful tools an approved path into ownership; an inventory or shared platform alone cannot eliminate the risk.

## Key takeaways

- Unknown staff-built apps can live inside company cloud accounts as well as external services.
- Use several discovery signals: no one log or inventory gives complete visibility.
- Prioritise sensitive data and powerful connections before harmless experiments, and address the unmet need behind each tool.

## What has changed, and what has not?

Shadow IT is not new, and AI-built apps have not replaced unapproved SaaS. What has changed is that employees can also generate custom software and infrastructure to solve a local problem. A practitioner thread asks how to handle secure deployment around hundreds of vibe-coded internal tools; that question signals a concern about scale, not proof that every company has hundreds of apps.

Webflow’s security team describes an additional detection challenge: an engineer’s agent-built tool may run in the company’s own cloud account with legitimate-looking permissions and no normal review record. The authors distinguish these deployments from the familiar pattern of unauthorised SaaS sign-ups.

Sources: [Webflow security team — Vibe coded apps are the new shadow IT][source-1] · [Audience question — r/AI\_Governance][source-2]

## Why useful apps become unmanaged

A tool may start as a personal workaround and quietly become a team dependency. A register is never created, the builder remains the only maintainer and nobody reassesses the data as its purpose expands. The issue is not whether its interface looks professional; it is whether the organisation knows what it does and who is accountable.

Talk Think Do recommends a positive route into governance: approved tools and data rules, a register, and escalation when the business begins to depend on a tool. Its guidance argues that bans can push the work out of sight. This is practitioner advice, not a controlled study proving a ban always fails.

Sources: [Talk Think Do — Governing software your staff build with AI (Nov 2026)][source-3]

## How do you find apps that are not registered?

Start by asking teams what they use, including local scripts, small web apps and automations. Explain that the initial goal is to understand their work and risks, not to punish helpful experimentation. Then compare those answers with the systems the organisation already controls.

Talk Think Do identifies platform inventories, connected applications in identity systems, code repositories and expenses as useful traces. Webflow adds cloud signals such as new roles or public resources outside normal deployment activity. Treat signals as leads to investigate, not automatic evidence of wrongdoing.

- Identity connections can reveal an app that requested work-account access, but miss tools that never use company sign-in.
- Hosting and cloud inventories can reveal resources in controlled accounts, but miss personal accounts and local scripts.
- Repositories can reveal code, but a repository alone does not tell you whether it is deployed.
- Expenses can reveal paid builders or hosting, but free plans and unpaid tools may leave no charge.
- Team conversations reveal workflow dependencies that technical inventories may not explain.

Sources: [Talk Think Do — Governing software your staff build with AI (Nov 2026)][source-3] · [Webflow security team — Vibe coded apps are the new shadow IT][source-1]

## Worked example: three different customer records

This is hypothetical, not a measured company outcome. Sales builds a follow-up tool using a customer export. Operations builds a delivery dashboard with another export. Finance adds a payment-status view. Each is useful, but each now keeps a different copy of the customer name and account status.

When a customer changes its details, one tool is updated and the others are not. An agent drafting a follow-up reads the older record. The problem is more than insecure hosting: the organisation cannot say which copy is authoritative or how corrections reach the other tools.

A practical response is to name the authoritative customer system, identify what each tool needs to read or write and minimise unnecessary copies. A shared platform can be one architectural option. Existing systems with governed interfaces may be another. Assess the migration effort and continuity of working processes before consolidating everything.

## Which unknown app should you review first?

Use consequences to order the work. The NCSC distinguishes low-exposure prototypes from code handling authentication, sensitive personal data or credentials. That provides a better starting point than reviewing tools by age, size or the department that built them.

Our recommended first pass asks whether an app is publicly reachable, has sensitive data, can change a core system or supports a process the business cannot readily do without. Restrict a clearly dangerous connection while arranging review; do not assume completing an inventory makes continued exposure acceptable.

Avoid treating every unknown app as equally urgent. That can swamp reviewers and make harmless experiments look as dangerous as a tool with broad production credentials. Conversely, popularity is not evidence that a heavily used tool is safe.

Sources: [NCSC — The vibe coding spectrum (June 2026)][source-4]

## Retire, support or consolidate?

Talk Think Do suggests reviewing and supporting a suitable tool, rebuilding it on better foundations, or replacing it. Apply that choice to the business need revealed by the app, not just to the generated code.

Retire unused tools only after checking who depends on them and arranging appropriate data retention or deletion. Support useful tools that can meet the company’s requirements. Consolidate duplicated workflows when the benefit of shared data and ownership outweighs the migration cost.

A common platform can reduce variation for apps that actually use it. It does not discover every existing deployment, select the correct customer record, or guarantee appropriate permissions in each app. Those remain explicit governance and engineering tasks.

Sources: [Talk Think Do — Governing software your staff build with AI (Nov 2026)][source-3]

## How do you know the response is working?

Measure what the process can demonstrate. Track discovered apps with an owner and documented data flow, unresolved high-impact connections, tools with a tested fallback and repeated unmet needs that create new workarounds. These are suggested operating measures, not external benchmarks.

An increasing app count can mean better discovery rather than deteriorating security. A decreasing count can mean retirement, but can also mean people stopped reporting. Pair counts with risk decisions and conversations with teams. Start with one department, map its useful tools and resolve the most consequential unknown connection.

## Where Talva fits

Talva is a shared platform for AI-native software, not a tool for discovering unknown apps. Its relevance to shadow IT is giving teams a common foundation for the internal apps they choose to build, instead of letting every app create its own isolated data and access conventions.

Consider Talva when the company wants an approved foundation for internal tools that people and agents both use. A company knowledge graph is another example of shared context that can be built on the platform instead of recreated inside each tool. Talva is currently in private beta.

### What your company still owns

Your company still needs to find and register existing apps, assess their risks and data flows, assign owners and decide which should be retired or moved. Using a shared platform does not automatically eliminate shadow IT or make every app compliant.

- [Internal company apps on Talva](/apps/internal-tools)
- [Company knowledge graph on Talva](/apps/knowledge-graph)

[Explore the Talva platform](/platform)

## Frequently asked questions

### Is every employee-built AI app shadow IT?

No. A known app with appropriate ownership and review is not unknown software merely because AI helped build it. Registration alone still does not establish security.

### Can we find all apps from company sign-in logs?

No. Those logs help find connected apps but can miss local tools, personal hosting accounts and software deployed without company sign-in. Combine several discovery methods.

### Are AI-built apps always less secure?

No blanket comparison is established here. Assess the actual code, permissions and exposure. The NCSC recommends risk-appropriate oversight rather than rejecting AI assistance as a category.

### Does moving tools to one platform solve shadow IT?

It can provide a common foundation for tools moved there. Discovery, ownership, data decisions and app-specific review still need to happen.

## Sources

- [NCSC — The vibe coding spectrum (June 2026)][source-4]
- [Webflow security team — Vibe coded apps are the new shadow IT][source-1]
- [Talk Think Do — Governing software your staff build with AI (Nov 2026)][source-3]
- [Audience question — r/AI\_Governance][source-2]

[source-1]: https://webflow.com/blog/vibe-coded-apps-security-baseline
[source-2]: https://www.reddit.com/r/AI_Governance/comments/1xf4xgv/how_are_people_handling_secure_deployment_around/
[source-3]: https://talkthinkdo.com/guides/ai-and-code/governing-software-staff-build-with-ai/
[source-4]: https://www.ncsc.gov.uk/blogs/the-vibe-coding-spectrum-approach-to-ai-assisted-software-development
