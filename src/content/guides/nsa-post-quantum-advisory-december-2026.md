---
status: published
title: What the December 2 NSA post-quantum advisory means for enterprise IT
description: Understand who the NSA advisory covers, how it differs from NIST’s guidance, and what enterprise teams can do first.
authors: [talva-team]
reviewers: []
date: "2026-12-07"
updated: "2026-12-07"
cluster: post-quantum-standards
readingTime: 4 min read
next: [first-post-quantum-migration-pilot]
---

## Short answer

On December 2, 2026, the NSA urged owners, operators, and vendors of U.S. National Security Systems to accelerate their transition to post-quantum cryptography. NIST followed on December 3 with broader guidance for public and private organizations to move faster on high-risk and critical systems. [NSA advisory announcement][nsa] · [NIST December 3 statement][nist-dec]

For an enterprise team, the first useful step is to identify where sensitive applications depend on public-key cryptography and who controls each dependency.

## Who does the advisory cover?

A company can serve a federal customer without every application it runs being a National Security System. Start with the system and the applicable contract or program. The December advisory, the federal agency migration memo, and NIST’s broader guidance answer different scope questions.

| If you operate or supply… | Start here | What to check |
|---|---|---|
| A U.S. National Security System | NSA’s December advisory and CNSA 2.0 guidance | Which systems and acquisitions are in scope, which protections apply, and who owns the transition. [CNSA 2.0 guidance][cnsa] |
| A U.S. federal agency system outside that scope | OMB Memorandum M-26-15 | The agency’s prioritized migration plan, system classification, and deadlines that apply to the agency or contract. The memo expressly excludes National Security Systems. [OMB M-26-15, sections 1 and 3][omb] |
| Internal applications at a private company | NIST’s December statement and migration guidance | Which systems protect long-lived sensitive information, which systems are critical, and what sector rules or customer contracts require. |

CNSA 2.0 is the NSA’s algorithm suite for National Security Systems. It gives that community a phased transition path. NIST’s PQC standards define individual cryptographic algorithms, and its migration report addresses a broader technology audience. When planning a deadline, record the authority, the system in scope, and the requirement you are relying on.

## What changed in December?

- **December 2.** The NSA called for faster migration of National Security Systems. It pointed operators toward inventory, risk assessment, supplier readiness, and a plan for equipment that may be difficult to upgrade. In a separate statement that day, ONCD, NSA, and CISA said their current assessment was that the disclosed advances did not pose an immediate, widespread threat to deployed cryptography. [Joint U.S. government statement][joint-us]
- **December 3.** NIST reaffirmed confidence in its post-quantum standards, urged organizations to prioritize high-risk applications, and said it was preparing a more aggressive timeline for deprecating vulnerable cryptography. Check the latest NIST publication before using an algorithm deadline in an acquisition or project plan. [NIST December 3 statement][nist-dec]
- **December 5.** OpenAI and Anthropic said they were bringing their own migration forward to the first half of 2027, with critical systems moving earlier. That is a timetable those companies announced for their own systems. [OpenAI and Anthropic joint statement][labs-dec]

## What should an enterprise IT team do first?

1. **Pick a workflow people depend on.** For a purchase-approval app, follow a request from browser sign-in through the application, its database, and its notification service. Write down who owns each connection and which credentials or signatures the workflow relies on.
2. **Find the dependencies that set the schedule.** A vendor-managed identity provider, an appliance with a fixed firmware verifier, or an older database client can determine when an otherwise straightforward app can move. Ask suppliers for supported versions and deployment evidence. [NSA, ASD’s ACSC, and CISA vendor questions][vendor]
3. **Prioritize by exposure, service impact, and lead time.** Data that needs to remain confidential for years and software that depends on a hard-to-replace signing chain may justify early work for different reasons. Give each gap an owner and a next decision. [NIST IR 8547, section 3][nist-ir]

Start with the [cryptographic inventory template](/blog/cryptographic-inventory-template), then use the [internal systems migration guide](/topics/post-quantum-migration) to choose a pilot.

## Where Talva fits

A company with several internal apps due for modernization can evaluate Talva as a shared foundation for the workflows it chooses to move. The [Talva post-quantum security reference](/platform/post-quantum-security) describes the platform’s documented signing and transport controls and what each deployment still needs to verify.

### What your company still owns

Your team decides which obligations apply, sets its risk priorities, verifies external dependencies, and accepts the evidence for each migrated system. Start with [legacy application modernization](/apps/legacy-modernization) if you are deciding which workflows to keep or move.

## Frequently asked questions

### Does the December advisory set a deadline for all companies?

Its immediate direction is addressed to owners, operators, and vendors of U.S. National Security Systems. A commercial team should identify obligations through its contracts and applicable rules, then use NIST’s broader guidance to inform its risk-based plan.

### What should a supplier send when asked for proof of post-quantum readiness?

Ask for the supported product and version, the specific protocol and function covered, available deployment evidence, and a dated plan for remaining dependencies. Use the same questions when the supplier only controls one part of the system.

[nsa]: https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/
[cnsa]: https://www.nsa.gov/Resources/CNSA-Suite/
[omb]: https://www.whitehouse.gov/wp-content/uploads/2026/06/M-26-15-Execution-of-the-Migration-to-Post-Quantum-Cryptography.pdf
[nist-dec]: https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security
[nist-ir]: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf
[joint-us]: https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/
[labs-dec]: https://openai.com/index/joint-statement-recent-advances-cryptography/
[vendor]: https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/article/4641375/nsa-joins-asds-acsc-and-cisa-to-provide-practical-questions-to-evaluate-third-p/
