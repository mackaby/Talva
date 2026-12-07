---
status: published
title: "A checklist before letting employees ship AI-built apps"
description: "A practical, sourced checklist for companies whose staff build internal apps with AI tools: approved tools, data rules, a register, ownership and security checks."
date: 2026-11-21
updated: 2026-11-22
authors: [talva-team]
reviewers: []
cluster: vibe-engineering
readingTime: "8 min read"
order: 40
---

## Short answer

Give employee-built apps an approved path rather than assuming they are safe because they are internal. Register the purpose, owner, data and connections; classify the consequences; then require proportionate access checks, review and recovery arrangements. Keep experiments lightweight, but reassess an app before it gains sensitive data, wider adoption or authority over business systems.

## Key takeaways

- A register makes apps visible; it is not evidence that they are secure.
- Use a risk-based review path so experiments do not queue behind sensitive business systems.
- Company sign-in is only one check: test who can read, change, export and approve individual records.

## Which problem is this checklist solving?

A DevOps practitioner asks how to secure AI-generated internal apps built by marketing, product and sales without killing the productivity gains. The thread highlights authentication, company-controlled hosting and discovering deployments outside approved accounts. It is evidence of a real question, not a survey establishing how common the problem is.

This checklist is our practical synthesis of the guidance below, not a compliance standard. The NCSC recommends oversight proportional to risk. Talk Think Do recommends approved tools, clear data rules, a register and a route for useful tools to move into ownership and support. Organisations with sector-specific obligations should involve their security and compliance specialists.

Sources: [Audience question — r/devops][source-1] · [NCSC — The vibe coding spectrum (June 2026)][source-2] · [Talk Think Do — Governing software your staff build with AI (Nov 2026)][source-3]

## 1. Define the experiment boundary

Name the tools and business accounts employees may use, where their apps can run and which data those tools may receive. Check provider terms and settings rather than assuming a paid account means every use is approved. Prefer invented data for early experiments.

An experiment should not gain a production connection simply because the builder found a working key. Require a fresh decision before connecting customer, employee, finance or other sensitive records. The Canadian Cyber Centre identifies information leaks and supply-chain integrity among the risks organisations should assess.

Sources: [Canadian Centre for Cyber Security — Managing security risks in vibe coding][source-4]

## 2. Start an app register with these fields

A shared sheet can be a starting point if someone maintains it. Talk Think Do recommends recording purpose, owner, deputy, platform, data, users and review dates. Add the connections and fallback below so reviewers can see what the app can affect.

This is a copyable field list, not a claim that a register discovers apps automatically. Ask builders to update it when an app gains new users, data or integrations.

- Name and purpose: what job does it do, and which team needs it?
- Owner and deputy: who decides changes, and who helps when the builder is unavailable?
- Location: company-controlled account, deployment address and source-code location.
- Users and data: audience, data categories and where records are stored or sent.
- Connections and authority: systems it reads, systems it writes and credentials it uses.
- Review and fallback: risk decision, reviewer, last review, next trigger and how work continues if it fails.

Sources: [Talk Think Do — Governing software your staff build with AI (Nov 2026)][source-3]

## 3. Route reviews by consequences, not by the builder’s job title

Our suggested triage has three paths. An isolated demo with invented data can stay experimental. A team tool needs a named owner and a review of the data and access it uses. A sensitive or consequential system needs appropriately skilled review and an agreed operating plan before that use begins.

Do not let “small app” or “built by an engineer” substitute for the assessment. Webflow describes engineers deploying infrastructure faster than traditional review processes can catch. A short app with broad credentials can have more impact than a much larger read-only tool.

The trade-off is review capacity versus exposure. A single approval queue can discourage disclosure; automatic approval of every internal app can miss serious failures. Define clear escalation triggers and give lower-risk tools a short, predictable path.

Sources: [NCSC — The vibe coding spectrum (June 2026)][source-2] · [Webflow security team — Vibe coded apps are the new shadow IT][source-5]

## 4. Verify access with real user roles

Signing in establishes identity, not permission to every record. In a hypothetical purchase-request app, a requester should not be able to approve their own request or retrieve another team’s confidential request simply by changing an address. The precise rules must come from the company.

Ask a reviewer to test with separate accounts and direct requests to the underlying service. Record both allowed and denied actions. These checks should cover viewing, editing, exporting and approving, not just whether a button disappears.

If an agent will use the app, define its allowed actions explicitly. In our example it might draft a request but not approve it. Do not give it a shared administrator credential merely to make the demonstration work. This is recommended review practice, not a statement that Talva supplies any particular control.

## 5. Review credentials, dependencies and deployment

Webflow’s baseline separates platform defaults, automated checks and security-informed review. The Canadian Cyber Centre also highlights supply-chain and information-leak risks. A successful screen demonstration does not verify these boundaries.

- Credentials: no privileged secrets in browser code or shared prompts; identify how they are stored, scoped and revoked.
- Dependencies: identify the libraries and services the app relies on and who handles updates.
- Deployment: confirm the organisation controls the account and deliberately approves any public exposure.
- Data flow: identify external destinations, unnecessary copies and deletion requirements.
- Failure: test invalid input, duplicate submissions and a lost connection to an important system.

Sources: [Webflow security team — Vibe coded apps are the new shadow IT][source-5] · [Canadian Centre for Cyber Security — Managing security risks in vibe coding][source-4]

## 6. Agree support and prove recovery

Before the tool becomes something the team relies on, have the deputy follow the instructions to operate it. For persisted data, test the chosen recovery method rather than merely confirming that a backup setting exists. Record who can disable a malfunctioning integration.

Talk Think Do distinguishes experiments, team tools and supported business systems, with controls increasing as dependence grows. Match the support arrangement to the actual consequence of downtime. A manual fallback may be enough for a small reporting tool; an approval system affecting spending needs a more deliberate plan.

Sources: [Talk Think Do — Governing software your staff build with AI (Nov 2026)][source-3]

## Worked handover: purchase requests

This illustrative handover records the business purpose first: collecting requests, not executing payments. It names an operations owner and deputy, uses a company-controlled deployment and identifies the requester and approver roles. The reviewer checks cross-team visibility and records what happens when approval or a connection fails.

The owner keeps a manual request process available while the team adopts the app. A later proposal to initiate payments is a new review trigger, not a minor screen change. The next step is to fill in the register for one existing tool and test its most consequential action before expanding it.

## Where Talva fits

Talva addresses one part of the governance problem: the foundation on which internal apps are built and used. It is designed for companies where many people and agents build apps that need consistent company data and controls, rather than a different setup for every tool.

Consider Talva when your governance checklist calls for a shared platform for internal tools. People and agents are first-class users, company data remains company-owned, and the agentic client is a choice rather than the foundation. Talva is currently in private beta; evaluate its capabilities against each requirement on your checklist.

### What your company still owns

A platform does not supply your governance programme. Your company still needs approved-tool policies, an app register, named owners, training, security reviews and a process for supporting important apps. This guide does not claim Talva automates those tasks.

- [Internal company apps on Talva](/apps/internal-tools)

[Explore the Talva platform](/platform)

## Frequently asked questions

### Should we ban employees from building apps with AI?

A prohibition alone may not meet the underlying need. Offer an approved experimental path and escalation process. Some tools or data uses may still need to be prohibited under company policy.

### Does every prototype need the same security review?

No. The NCSC recommends calibrating oversight to risk. Keep isolated experiments lightweight and escalate sensitive data, credentials, important decisions and production connections.

### Is single sign-on enough for an internal app?

No. Sign-in identifies the user. You also need to verify which records and actions that user can access, including direct requests to the underlying service.

### What can a small company do first?

Inventory one useful tool, assign an owner and deputy, document its data and connections, and verify its highest-impact action. A simple maintained register is better than an elaborate unused process.

## Sources

- [NCSC — The vibe coding spectrum (June 2026)][source-2]
- [Canadian Centre for Cyber Security — Managing security risks in vibe coding][source-4]
- [Webflow security team — Vibe coded apps are the new shadow IT][source-5]
- [Talk Think Do — Governing software your staff build with AI (Nov 2026)][source-3]
- [Audience question — r/devops][source-1]

[source-1]: https://www.reddit.com/r/devops/comments/1td7mxp/how_are_you_securing_aigenerated_vibecoded/
[source-2]: https://www.ncsc.gov.uk/blogs/the-vibe-coding-spectrum-approach-to-ai-assisted-software-development
[source-3]: https://talkthinkdo.com/guides/ai-and-code/governing-software-staff-build-with-ai/
[source-4]: https://www.cyber.gc.ca/en/guidance/managing-security-risks-vibe-coding-itsm60043
[source-5]: https://webflow.com/blog/vibe-coded-apps-security-baseline
