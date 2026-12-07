---
status: published
title: A post-quantum cutover plan for a purchase-approval app
description: Walk through an illustrative internal app migration with cutover checkpoints, data reconciliation, and evidence for each cryptographic boundary.
authors: [talva-team]
reviewers: []
date: "2026-12-07"
updated: "2026-12-07"
cluster: legacy-modernization
readingTime: 4 min read
---

## Short answer

Move a purchase-approval app by preserving who can submit and approve requests, deciding which system can write at each point in the cutover, and verifying every in-scope transport and signing change. Rehearse with synthetic records before moving a live request. Capture the old and new results for approval behavior, data parity, and rollback alongside the cryptographic evidence. This walkthrough is an illustrative plan.

## Start with the record the finance team depends on

In this example, a requester submits a purchase request, a different person approves it, the app records the decision, and a worker queues a notification. The company keeps its identity provider and managed database. The team plans to move the approval workflow onto a shared application platform. It wants to verify three changes in the first cutover: transport to the managed database, the app’s access-token signatures, and verification of the deployed app release.

Write down which system owns each request and which service can send the notification at each stage. If the record says “approved” while the notification worker reads a different version, the migration is incomplete even if every targeted handshake passes.

## Set up the new path without changing who owns the record

| Before cutover | During validation | After acceptance |
|---|---|---|
| Old app owns writes and handles notifications | New app runs against prepared test data or an approved isolated path. External messages remain disabled in staging. | New app owns writes. Old app stays available only in the mode required by the agreed recovery plan. |
| Record current roles, pending requests, and decision history | Exercise one new request and one representative older request. Compare who could view and approve each request and what history was retained. | Reconcile the live change window and confirm which system owns pending requests and notifications. |
| Inventory current connection, token, and release-signing behavior | Verify the new deployment and retained peers separately. | Save the per-boundary evidence and hand each remaining dependency to its owner. |

Whether you freeze writes, use an export and import window, or keep the same database depends on the system. Choose one writer for the workflow during each stage. Include a way to reconcile requests created during the change. Use the [pilot charter](/blog/first-post-quantum-migration-pilot) to agree recovery and deadlines with operations before scheduling the cutover.

## Close each acceptance check with its own evidence

| Check | Expected proof |
|---|---|
| The approval still requires a different person | Test results for a requester and an authorized approver, covering the expected permission boundary |
| Accepted requests retain the expected amount and decision history | Reconciliation for representative open and historical requests |
| The app’s database connection uses the required protection | Observed TLS negotiation for the app client and managed endpoint |
| The app’s token consumers accept the new signature | Verification by each in-scope consumer, with the trusted issuer and active key recorded |
| The release can be verified | A result tied to the exact deployed artifact or seal and the trusted signer |
| The company can recover | A rehearsed procedure with a measured recovery window and a reconciled record set |

Keep the identity provider and any unchanged notification paths in the [cryptographic inventory](/blog/cryptographic-inventory-template). If the provider still uses a classical signature for its ID tokens, record that separately from the app’s access-token result. [OpenID Connect Core][oidc]

## Where Talva fits

A Talva version of this pilot can test the documented access-token signing, app release seals, and applicable outbound transport defaults described in [Talva post-quantum security](/platform/post-quantum-security). Use the same workflow and acceptance checks for any in-place alternative.

### What your company still owns

Approve the data and permission mapping, decide when ownership of writes moves, verify external dependencies, and own the recovery decision. See [legacy modernization](/apps/legacy-modernization) for how to decide whether to move the workflow in the first place.

[oidc]: https://openid.net/specs/openid-connect-core-1_0.html
