---
status: published
title: Designing a first post-quantum migration pilot
description: Use a practical charter and acceptance checklist to validate cryptography, business behavior, and rollback on one internal app.
authors: [talva-team]
reviewers: []
date: "2026-12-07"
updated: "2026-12-07"
cluster: post-quantum-migration
readingTime: 4 min read
next: [post-quantum-purchase-approval-migration, post-quantum-migration-platform-evaluation]
---

## Short answer

Choose one internal workflow with a named owner, a realistic staging environment, and a way to restore service. Write down what has to work after the change, which cryptographic functions must be verified, and which remaining dependencies would block approval. Run the same tests before and after the migration and rehearse rollback before you ask to roll it out.

## Pick a pilot that can teach you something

An application that only displays dummy data may miss the dependencies you care about. A mission-critical application with an unknown owner gives you little room to test or recover. An internal approval workflow often sits between those extremes. It has at least two roles, a durable record, and one or more integrations you can exercise with synthetic data.

Choose an app with a dependency other teams also use, such as a shared identity provider or managed database. A successful test on that dependency gives the next team a baseline to verify in its own deployment.

## Copy this pilot charter

The purchase-approval example below describes proposed tests. It uses synthetic users, records, and outcomes.

| Charter field | Purchase-approval example |
|---|---|
| Sponsor and owners | Operations owns the workflow. The platform team owns the pilot environment. Security owns the acceptance review. |
| Workflow in scope | A requester submits one request, a different user approves it, the system writes the outcome, and a notification is queued. |
| Cryptographic boundaries | The browser-to-edge hop, app-to-database TLS key establishment, and the signer and verifier for the application’s access tokens. |
| Retained dependencies | The company identity provider, managed database, and notification relay. Record their owners and evidence in the inventory. |
| Before-and-after evidence | Representative records, expected permissions, negotiated transport, accepted token signature, error and latency observations, and recovery results. |
| Change and rollback | Change the staging workflow first. Reconcile requests after rollback. Name who can stop the rollout and how they confirm the old path is working. |
| Exit condition | Required checks pass. The business workflow remains usable. Each accepted exception has an owner, expiry, and revisit trigger. |

Add your organization’s required algorithms, versions, performance thresholds, and requirements for retaining evidence. Use the [cryptographic inventory](/blog/cryptographic-inventory-template) as the attachment to the charter.

## Run the checks in the order an operator would use them

1. **Establish the baseline.** Save the current version and deployment evidence. Run the representative user journey and record its expected result, including denied actions and recovery behavior.
2. **Change a bounded part of the workflow.** Use the [migration guide](/topics/post-quantum-migration) to choose which boundaries move in this pilot. Verify what was negotiated or signed in the actual staging path. A setting shows intent. An observed handshake or verification result shows what the participants did. [NIST NCCoE migration project][nccoe]
3. **Repeat the business tests.** Submit and approve a request with the right users. Confirm the requester still cannot approve their own request. Check that the stored record and notification agree with the approved request.
4. **Exercise compatibility and recovery.** Include a dependency that cannot meet the new requirement, using a controlled staging scenario. Observe whether it fails as intended, how the operator sees the failure, and how the team restores service. Reconcile records and document any protections the rollback would change.

Keep the evidence for the version and environment you tested. A future upgrade or a new connection can change the result. [NIST crypto agility guidance][agility]

## Decide whether to proceed, revise, or stop

| Outcome | Decision |
|---|---|
| Expected protections and business checks pass, and recovery is rehearsed | Prepare the next controlled rollout and record the conditions which made the pilot pass |
| The workflow works but an external peer or verifier fails a required check | Revise the scope or dependency plan, then repeat the affected tests before rollout |
| The change corrupts or loses records, changes authorization unexpectedly, or lacks a practicable rollback | Stop the rollout and bring the issue to the owner before changing another application |

## Where Talva fits

Run this pilot either by upgrading the existing workflow or by moving it onto Talva. In a Talva pilot, use the [post-quantum security reference](/platform/post-quantum-security) to choose which documented controls to verify. Use the same tests if you compare approaches. See [internal applications on Talva](/apps/internal-tools).

### What your company still owns

The application owner approves the business behavior and scope. The security owner accepts evidence and exceptions. The operations owner confirms recovery, restores service when needed, and preserves the verified record of what changed.

[agility]: https://csrc.nist.gov/pubs/cswp/39/upd1/considerations-for-achieving-crypto-agility/final
[nccoe]: https://www.nccoe.nist.gov/applied-cryptography/migration-to-pqc
