---
status: published
title: Should you upgrade, isolate, replatform, or replace a legacy app for PQC?
description: A decision guide for choosing what to change in an existing internal application and verifying the remaining dependencies.
authors: [talva-team]
reviewers: []
date: "2026-12-07"
updated: "2026-12-07"
cluster: legacy-modernization
readingTime: 4 min read
---

## Short answer

Upgrade a legacy app in place when it still meets the business need and supported components can change the cryptographic functions in scope. Replatform a workflow when it needs modernization anyway and can benefit from shared controls. Isolate a dependency when it needs a temporary boundary while you upgrade or replace it. Replace or retire the app when its remaining business value cannot justify keeping it operational. Document the dependencies that remain in every option. [NIST crypto agility guidance][agility]

## Start with the function that has to change

“The app needs PQC” tells an engineer very little. “The app’s database client must negotiate the approved key exchange with the managed database endpoint” gives one team a test it can run. “The service must verify new release signatures while preserving access to older artifacts” is a separate job. Define those boundaries before estimating the size of the migration. [NIST IR 8547][nist-ir]

For each boundary, name the component you control, the peers or verifiers your change depends on, and the evidence you expect to see. Use the [cryptographic inventory template](/blog/cryptographic-inventory-template) to capture the starting point.

## Choose the smallest change that meets the acceptance criteria

| Option | Choose it when… | Check before committing |
|---|---|---|
| Upgrade in place | The workflow and data model work, and maintained components can cover the change | Supported versions, endpoint compatibility, and a rollback that preserves records and access |
| Isolate or wrap temporarily | The dependency is essential and its vendor or replacement cannot move yet | Which boundary improves, which older behavior remains, who owns the exception, and when it expires |
| Replatform the workflow | Several apps need modernization or shared signing, identity, release, or audit controls would remove repeat work | Feature and data parity, required integrations, what the platform actually covers, and adoption effort |
| Replace or retire | The current product cannot meet the acceptance criteria on a credible schedule, or another system already does the job | Data retention, access to records, dependency removal, operational continuity, and a verified shutdown |

When a proxy wraps an older service, draw both sides. A protected connection to the proxy can be useful while the inner connection remains on an older mechanism. Keep both rows visible until the owner can verify the remaining hop.

## Worked decision: keep the expense-reporting application

Consider a small expense-reporting app with a supported runtime, an actively maintained identity provider, and an external reporting database. Assume the runtime’s current client can support the target TLS group after an upgrade. The database supplier has confirmed support on the target version, and the team can schedule a staging test.

In this example, the right first move is to upgrade and test the database connection in place. Migrating the entire workflow would add permission, reporting, and data reconciliation work before addressing the same database endpoint. Verify the upgraded connection, run the critical user journeys, and retain the supplier and test evidence. Review the identity and signing rows separately.

Now change the scenario. Four teams run related approval apps with incompatible release and audit practices, two are already due to be replaced, and all depend on the same business data. A bounded replatforming pilot becomes worth comparing with multiple in-place upgrades. Keep the same acceptance tests in both estimates and charge each path for the same provider dependencies and rollout work.

## What goes into the decision record

| Field | Example entry for a decision review |
|---|---|
| Scope | Expense reporting, application-to-database TLS |
| Preferred path | Upgrade the existing runtime and test the managed endpoint in staging |
| Why | The current workflow meets user needs, and the affected dependency has a supported upgrade path |
| Acceptance evidence | Negotiated protocol and group, representative report results, and rollback rehearsal |
| Remaining work | External sign-in and release signing tracked as separate inventory records |
| Revisit trigger | Supplier support slips, the test fails, or the workflow enters a broader modernization program |

Use the [first migration pilot guide](/blog/first-post-quantum-migration-pilot) to turn the preferred path into an approved change.

## Where Talva fits

Evaluate Talva when a workflow needs modernization and several internal apps could reuse a shared platform. The [Talva post-quantum security reference](/platform/post-quantum-security) explains the documented platform controls you can test. The [platform evaluation guide](/blog/post-quantum-migration-platform-evaluation) gives you a scorecard to weigh that approach against an in-place upgrade.

### What your company still owns

Your team decides which workflows to keep, verifies integrations and data migration, accepts any temporary exceptions, and proves that a retired workflow can be taken offline. See [legacy app modernization](/apps/legacy-modernization).

[agility]: https://csrc.nist.gov/pubs/cswp/39/upd1/considerations-for-achieving-crypto-agility/final
[nist-ir]: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf
