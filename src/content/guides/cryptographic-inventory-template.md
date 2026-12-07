---
status: published
title: Cryptographic inventory template for internal apps
description: Copy a practical template for tracking cryptographic functions, evidence, owners, and migration blockers across internal applications.
authors: [talva-team]
reviewers: []
date: "2026-12-07"
updated: "2026-12-07"
cluster: cryptographic-inventory
readingTime: 4 min read
next: [post-quantum-legacy-app-decision, hybrid-post-quantum-tls-boundaries]
---

## Short answer

A cryptographic inventory records where an application uses cryptography, what each use protects, who can change it, and how the team knows what is deployed. Use one row per cryptographic function and environment. For example, record the browser-to-gateway connection, login-token signature, and database connection as three rows even when they belong to the same application.

## Download the inventory template

[Download the cryptographic inventory CSV](/downloads/cryptographic-inventory.csv). It includes a blank row and an illustrative purchase-approval workflow. Copy the file to your organization’s approved workspace, replace the example rows, and give someone responsibility for keeping it current.

| What to record | Why it belongs in the inventory |
|---|---|
| Record ID, application, and environment | Give the row a stable reference and keep development, staging, and production evidence separate |
| Business and technical owners | Identify who can accept risk and who can change or verify the deployed component |
| From component, to component, and function | Identify the exact connection, issuer and verifier, or signer and signed artifact |
| Data or artifact, and how long it needs protection | Distinguish the need for confidentiality from the need to verify an artifact or identity over time |
| Current and target mechanisms | Capture the protocol, algorithm or group, and relevant version. Use “Unknown” until you have evidence |
| Evidence status, reference, and observation date | Keep a test result, configuration record, or supplier statement attached to each claim |
| Priority, next action, and review date | Turn discovery into an owned decision and make exceptions visible |

Use the evidence reference to point to a controlled record. Keep private keys, live tokens, and sensitive customer data out of the worksheet.

## Worked example: one purchase-approval workflow

These illustrative rows show why an inventory needs more detail than “the app uses TLS.” A production row should include the actual environment, version, owner, and evidence.

| Record | Boundary and function | Evidence status | Next decision |
|---|---|---|---|
| PA-01 | Browser to public edge, TLS key establishment | Observed TLS 1.3. Negotiated group still unknown | Capture the negotiated group using a supported client |
| PA-02 | Browser to public edge, server certificate authentication | Observed classical public certificate chain | Record the certificate-chain owner and the applicable transition plan |
| PA-03 | Identity provider to application, ID-token signature verification | Observed RS256 in this example | Ask the provider for a supported path and verify the application can consume it |
| PA-04 | Application to database, TLS key establishment | Supplier says the target version supports hybrid key exchange | Verify the actual managed endpoint with the intended app client |
| PA-05 | Release signer to deployment verifier, artifact signature | Algorithm and key ownership unknown | Find the signing configuration and identify the verifier that accepts the release |
| PA-06 | Worker to notification relay, TLS key establishment | Assumed to follow vendor defaults | Ask which protocol and groups the endpoint actually supports |

The managed database claim is a good test of the template. The supplier’s statement justifies scheduling a test. The verified connection belongs in a different evidence category, with the environment, endpoints, and date attached.

## How to collect evidence

1. **Walk a workflow from the user’s first action to its last dependency.** Ask the people who operate the system where certificates are terminated, credentials are issued, releases are signed, and data leaves the application.
2. **Look at the deployment.** Source and dependency inventories can help find relevant libraries. Pair them with deployed configuration or observed behavior so you can distinguish software that is present from cryptography that is active. [NIST NCCoE cryptographic discovery project][nccoe]
3. **Record each supplier claim with its scope.** Request the product, version, function, supported mode, and endpoint to which the claim applies. Record the evidence your team can independently obtain. [NSA, ASD’s ACSC, and CISA vendor questions][vendor]
4. **Turn uncertainty into an action.** Use evidence states such as observed, configuration only, supplier stated, and unknown. Give every high-impact unknown an owner and review date.

An application’s dependencies can change with a release, a renewed certificate, or a switch to a different provider. Review the relevant rows during those changes and after a migration wave. [NIST crypto agility guidance][agility]

## How to use the inventory to choose your first migration

Start with the intersection of impact and lead time. A connection carrying sensitive material for years deserves a different priority discussion from a low-impact service with an easy upgrade. A shared signer with many consumers warrants early coordination even when the signing change looks small. Keep the priority and its reason together so another team can see why the work was sequenced that way. [NIST IR 8547, section 3][nist-ir]

Take the highest-priority row your team can actually test and include it in a [first migration pilot](/blog/first-post-quantum-migration-pilot). The inventory tells you where to test. The pilot tells you whether the expected protection and business workflow work together.

## Where Talva fits

For applications you choose to move to Talva, use the [Talva post-quantum security reference](/platform/post-quantum-security) to identify platform-controlled signing and transport functions worth verifying.

### What your company still owns

Carry the same inventory across both environments and keep rows for any external systems, providers, and dependencies you retain. See [internal apps on Talva](/apps/internal-tools) when deciding which workflows to migrate.

[nccoe]: https://www.nccoe.nist.gov/applied-cryptography/migration-to-pqc
[agility]: https://csrc.nist.gov/pubs/cswp/39/upd1/considerations-for-achieving-crypto-agility/final
[vendor]: https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/article/4641375/nsa-joins-asds-acsc-and-cisa-to-provide-practical-questions-to-evaluate-third-p/
[nist-ir]: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf
