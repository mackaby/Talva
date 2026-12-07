---
status: published
title: How to assess a post-quantum migration platform
description: Compare Talva, in-place upgrades, and specialist tools using the same workflow, boundaries, and migration evidence.
authors: [talva-team]
reviewers: []
date: "2026-12-07"
updated: "2026-12-07"
cluster: post-quantum-assurance
readingTime: 4 min read
next: [post-quantum-legacy-app-decision, post-quantum-purchase-approval-migration]
---

## Short answer

Compare migration platforms by running the same internal workflow through each path and measuring the time to a verified cutover. Use the same starting app, business checks, required cryptographic boundaries, and recovery criteria. Count work for retained providers and compatibility exceptions. A platform earns a speed claim when the team can reproduce the result and explain what the comparison included.

## Compare the same job

An application team wants to move its internal purchase-approval workflow, retain the managed database, and keep sign-in working. Its choices may include an in-place upgrade, replatforming the workflow, and using specialist tools for inventory or individual cryptographic dependencies. Inventory tools can establish where work is needed. A platform or in-place change can make the relevant implementation changes. Evaluate each option against the part of the job it actually owns.

Freeze the acceptance criteria before any demo. For the approval workflow, two different user roles must still work, the stored record must match the approved request, the in-scope transport and signing controls must pass, and the team must be able to recover from a failed cutover. Use the [pilot charter](/blog/first-post-quantum-migration-pilot) as a starting point.

## A scorecard you can use in a pilot

Record a result, evidence reference, and owner for each row. Mark items as verified, supplier stated, open, or outside the agreed scope. Use business-critical rows as gates alongside any cost or schedule score. [NIST NCCoE migration project][nccoe] · [NSA, ASD’s ACSC, and CISA vendor questions][vendor]

| Dimension | Ask each team or vendor to show |
|---|---|
| Coverage | The exact endpoint or artifact, the function it performs, and the product version and deployment mode that cover it |
| Business parity | A real user journey with expected permissions, retained records, and integrations behaving as agreed |
| Cryptographic evidence | Negotiated groups and authentication evidence for each transport hop, plus trusted verification results for in-scope signatures |
| Compatibility | How the same identity provider, database, network peers, and agent clients work with the change |
| Exceptions | Which older paths remain, whether fallback is explicit, how an operator sees failures, and who will remove each exception |
| Recovery | A rehearsed rollback with acceptable service recovery and reconciled records |
| Speed and effort | Engineer hours, elapsed time, downtime, and work required from external owners |
| Repeatability | Which parts of the work the next app can reuse and what evidence it must collect for itself |

## Measure time through verification

Agree on when the clock starts. Record if a team already has a configured platform, inventory, test environment, or migration tool. Count the engineering work needed to prepare the workflow, migrate data and integrations where relevant, run the acceptance checks, and rehearse rollback. Track calendar time separately from engineering hours, so a supplier delay stays visible even when it consumes little hands-on time.

An option that verifies three controls while leaving a fourth open has delivered a different result from one that verifies all four. Publish or circulate the two scopes alongside the timings. Use a second representative workflow before inferring wider savings.

## Where Talva fits

Talva is a candidate when several internal applications could reuse the same platform controls and the team is already modernizing the workflows. For a first comparison, take the same application and test an in-place upgrade against moving the chosen workflow to Talva. The [Talva post-quantum security reference](/platform/post-quantum-security) gives you specific documented signing and transport controls to verify.

### What your company still owns

Your team defines the workflow and required coverage, confirms provider compatibility, and decides whether the result justifies a platform migration. If the existing application meets those criteria through a supported component upgrade, include that path in the comparison. See the [legacy modernization overview](/apps/legacy-modernization).

[vendor]: https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/article/4641375/nsa-joins-asds-acsc-and-cisa-to-provide-practical-questions-to-evaluate-third-p/
[nccoe]: https://www.nccoe.nist.gov/applied-cryptography/migration-to-pqc
