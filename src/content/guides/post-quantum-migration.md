---
status: published
title: How to migrate internal systems to post-quantum cryptography
description: A step-by-step guide to inventorying cryptography, choosing a migration path, verifying one pilot, and repeating the work across internal apps.
authors: [talva-team]
reviewers: []
date: "2026-12-07"
updated: "2026-12-07"
cluster: post-quantum-migration
readingTime: 5 min read
section: topics
---

## Short answer

To migrate internal systems to post-quantum cryptography (PQC), inventory the cryptographic functions an application depends on, prioritize by risk and upgrade lead time, and validate one bounded workflow before scaling. For each connection or signed artifact, record the expected protection, how you verified it, who owns it, and any dependencies that still need to move. Use that evidence to choose between upgrading components in place and moving selected workflows onto a shared platform.

## 1. Inventory cryptographic functions one boundary at a time

Start with one user action. A manager approves a purchase request in a browser. The browser connects to a gateway, an identity provider signs a token, the app writes to a database, and a worker sends a notification. Follow the workflow through those handoffs. Each connection that terminates TLS is its own item. A token issuer, a release signer, and the system that verifies an audit checkpoint are separate items as well.

Record which function each item performs. [FIPS 203][fips203] defines ML-KEM for establishing a shared secret. [FIPS 204][fips204] defines ML-DSA for digital signatures. Your application can use one at a connection boundary and the other to verify who signed an artifact. Document them separately so a transport upgrade does not get counted as a signing upgrade.

An application diagram shows where to look. A configuration export, a controlled handshake observation, a verification result, or a supplier’s versioned documentation tells you what you have. Use the [cryptographic inventory template](/blog/cryptographic-inventory-template) to capture both. [NIST NCCoE migration project][nccoe]

## 2. Prioritize by exposure, impact, and lead time

Consider how long data must stay confidential and how long it may take to change the systems that protect it. A connection carrying sensitive contracts can warrant early attention because encrypted traffic collected today could be readable in the future. A verifier for a long-lived device or software release can also be urgent because replacement or rotation is slow. Those two risks call for different changes. [NIST IR 8547, section 3][nist-ir]

| If you find… | Decide… |
|---|---|
| A connection handling data that must remain confidential for years | Who controls both ends and when they can adopt compatible key establishment |
| A shared signer or identity provider used by many applications | Which consumers can verify the new signatures and what needs to change first |
| A service controlled by a vendor | Which product version and endpoint the vendor can verify, and when |
| An older component that needs replacement | Whether to upgrade surrounding controls, isolate the dependency, or change the workflow while replacement proceeds |

Use the [NSA advisory explainer](/blog/nsa-post-quantum-advisory-december-2026) if you need to distinguish National Security Systems guidance from the broader enterprise planning case.

## 3. Choose an upgrade path for the first application

An in-place upgrade can be the shortest route when the existing application meets business needs and supported components cover the affected functions. Replatforming can make sense when several workflows already need modernization and can reuse the same authentication, release, or audit controls. Isolation can buy time when an essential dependency cannot move yet. Give any temporary boundary an owner and a deadline for reassessment.

Suppose your purchase workflow depends on a managed database you plan to keep. Compare the work required to upgrade the application’s existing TLS client and deployment edge with the work required to rebuild the workflow on a shared platform. In both paths, the database endpoint still has to negotiate the required protection. If it cannot, record the exception explicitly and decide whether the workflow can meet its risk criteria with that exception. [NSA, ASD’s ACSC, and CISA vendor questions][vendors]

Use the [legacy app decision guide](/blog/post-quantum-legacy-app-decision) to compare the cost and remaining dependencies of each path.

## 4. Prove the workflow and the cryptography

Choose a workflow with a named owner, realistic test data, and a recovery path. Write acceptance criteria before implementation. This example shows what the purchase-approval team would ask to see in a staging environment.

| What must work | Evidence to collect |
|---|---|
| A requester can submit a purchase request, and only the appropriate approver can approve it | Two role-based tests and a record of the expected allowed and denied outcomes |
| The application-to-database path negotiates its required key exchange | Observed TLS version and negotiated group for the intended endpoints |
| Each token consumer verifies the new signature | A successful verification result from each in-scope consumer plus evidence that its key set can be refreshed |
| A signed release or audit checkpoint can be verified | A verification result that identifies the artifact, signer, and trusted key |
| A failed cutover can be recovered | A rehearsed rollback, data reconciliation result, and a record of which protections would change during rollback |

These are example acceptance criteria. The [pilot charter](/blog/first-post-quantum-migration-pilot) shows how to turn them into a project the application owner can approve.

## 5. Repeat the checks across similar applications

Use the pilot to build a repeatable checklist, then group applications by shared dependencies. Several apps may depend on the same identity provider or gateway. Schedule the common change once where you can, and retest the business workflows that rely on it. Track exceptions with an owner, a reason, a review date, and an exit condition. If a team enabled an existing compatibility path for a supplier, the wave is complete only to the scope that the acceptance criteria allow. [NIST crypto agility guidance][agility]

## Where Talva fits

Talva gives teams a shared foundation for internal workflows they choose to modernize. The [post-quantum security reference](/platform/post-quantum-security) explains the signing functions and transport paths documented for Talva, along with the compatibility and deployment boundaries. Assess those controls against the same tests you would use for an in-place migration.

### What your company still owns

Your organization sets the acceptance criteria, verifies its deployment and external providers, validates business behavior and migrated data, and owns any exceptions. See [legacy modernization](/apps/legacy-modernization) for the application work around those controls.

[nist-ir]: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf
[agility]: https://csrc.nist.gov/pubs/cswp/39/upd1/considerations-for-achieving-crypto-agility/final
[nccoe]: https://www.nccoe.nist.gov/applied-cryptography/migration-to-pqc
[fips203]: https://csrc.nist.gov/pubs/fips/203/final
[fips204]: https://csrc.nist.gov/pubs/fips/204/final
[vendors]: https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/article/4641375/nsa-joins-asds-acsc-and-cisa-to-provide-practical-questions-to-evaluate-third-p/
