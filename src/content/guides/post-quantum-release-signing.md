---
status: published
title: How to verify post-quantum release signing
description: Check the release artifact, the signature, and the trusted signer, then rehearse verification through a key rotation.
authors: [talva-team]
reviewers: []
date: "2026-12-07"
updated: "2026-12-07"
cluster: post-quantum-signing
readingTime: 3 min read
next: [post-quantum-purchase-approval-migration]
---

## Short answer

To verify post-quantum release signing, identify exactly what was signed, verify the signature against the expected trusted public key, and record the verifier and policy that accepted it. Test the same release through the promotion or deployment path that will rely on the result. If your organization retains old releases, include historical verification in the rotation plan.

## Ask what the signature actually covers

A release can contain an image, application package, manifest, and deployment metadata. A signer may cover the bytes of a package or sign a manifest that binds one or more artifacts by digest. Find the object the verifier checks and confirm that it identifies what the deployment will use. A signature on a separately stored manifest is useful when the verifier also checks the artifact binding that matters to the deployment.

| What to capture | Why it matters |
|---|---|
| Release identifier and signed object | Identifies the exact package, manifest, or seal under review |
| Signature algorithm and parameter set | Establishes the expected scheme, such as ML-DSA-87 where your policy calls for it |
| Signer identity and trust source | Shows how the verifier knows the public key belongs to an authorized signer |
| Artifact identifier or digest | Ties the signed record to the artifact that will run |
| Verifier, policy, environment, and result | Shows whether the relying deployment accepted the right release under its own rules |

[FIPS 204][fips204] defines ML-DSA. A team still needs to know which release format it uses, how the signer is trusted, and where the result will be enforced.

## Rehearse a release and a key rotation

Use an ordinary staging release and a synthetic artifact for tests of the rejection path. Verify that the approved release passes, that an artifact which differs from the signed release is rejected, and that a signature from an untrusted key is rejected. Capture the evidence at the deployment boundary alongside the signing result.

When a signing key rotates, verify a new release with the new key and an older retained release with its trusted historical key. Write down when historical keys should remain trusted and how the team would handle a compromise. A routine rotation and an emergency revocation can have different consequences for older release artifacts. [NIST key management guidance][key-management]

## Where Talva fits

Talva v0.3.1 documents ML-DSA-87 signing for immutable app release seals, using a key dedicated to that function. The documented deployment can retain historical public verification keys. Use the [Talva post-quantum security reference](/platform/post-quantum-security) to distinguish app release seals from access-token signatures and operational audit checkpoints.

### What your company still owns

Define your artifact trust policy. Verify the app package or release evidence on your supported deployment path and track any separate signatures used by container registries, build systems, or firmware. Tie the results to the [first migration pilot](/blog/first-post-quantum-migration-pilot) for the application you are moving. See [internal apps on Talva](/apps/internal-tools).

[fips204]: https://csrc.nist.gov/pubs/fips/204/final
[key-management]: https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final
