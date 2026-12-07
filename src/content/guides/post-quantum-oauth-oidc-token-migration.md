---
status: published
title: How to migrate an OAuth or OIDC token path to ML-DSA
description: Separate ID-token and access-token changes, check verifier support, and plan signing-key rotation and fallback.
authors: [talva-team]
reviewers: []
date: "2026-12-07"
updated: "2026-12-07"
cluster: post-quantum-identity
readingTime: 4 min read
next: [post-quantum-internal-ai-agent-migration]
---

## Short answer

List every issuer and verifier before changing a token signature to ML-DSA. An OpenID Connect ID token and a JWT access token serve different purposes and can have different issuers, consumers, and rollout schedules. Before making a key active, confirm that required verifiers can parse the key and accept the intended algorithm, and that the request fits through every intermediary.

## Identify who signs and who verifies

An application may accept an ID token from its identity provider at sign-in and issue its own access token to call a resource. Ask which team can change each signer and which clients, resource servers, gateways, or libraries actually verify its output. Some intermediaries simply carry the credential, but their HTTP header limits can still affect the rollout. [OpenID Connect Core][oidc] · [RFC 9068][jwt-access]

| Boundary | What to verify |
|---|---|
| External ID token | The exact issuer and client are configured for the chosen algorithm, and the relying party validates the signature and claims |
| Application or authorization-server access token | Every resource server or verifier required by the deployment understands the algorithm and trusted key |
| JSON Web Key Set (JWKS) refresh | Each verifier retrieves or otherwise receives the new key and handles cache updates as planned |
| Proxies and gateways | A representative signed token passes through each real request path within its header or message-size limits |
| Rotation and recovery | The documented old and new token cases behave as expected, and the team can restore an approved configuration |

[RFC 9964][ml-dsa-jose] specifies the ML-DSA values and the Algorithm Key Pair key representation used with JOSE. Confirm support in the deployed version of each relevant component. A library’s support for one ML-DSA parameter set or one serialization cannot establish compatibility for the entire path.

## Plan rotation with the actual verifiers

In a routine rotation where verifiers accept both keys, publish the incoming public key before issuing tokens with it, allow for cache propagation, and keep the outgoing public key available for the agreed lifetime of the tokens it signed. Confirm that verifiers refresh their key sets and that both token cases behave as intended. A migration from an unsupported algorithm may require a coordinated cutover or planned reauthentication. [NIST key management guidance][key-management]

For example, one internal app might handle a correctly signed access token while an older job runner rejects the key format. Count the job runner as an open dependency. Identify who can upgrade it and whether the business workflow can meet its acceptance criteria without it. Keep the [migration pilot](/blog/first-post-quantum-migration-pilot) evidence tied to the client and endpoint versions.

## Where Talva fits

In the documented Talva v0.3.1 configuration, Talva-issued access tokens use ML-DSA-87. The external OIDC verifier is a separate boundary, with documented ML-DSA support and an explicit compatibility setting for classical signature algorithms. An old Talva bearer from the classical-signing upgrade path may need to be reacquired. Confirm the transition procedure for the exact release and issuer. See [Talva’s signing and OIDC coverage](/platform/post-quantum-security).

### What your company still owns

Verify the external issuer and consuming services, plan key refresh and sign-in continuity, and approve any temporary compatibility choice. For an internal workflow evaluation, start with [internal apps on Talva](/apps/internal-tools).

[oidc]: https://openid.net/specs/openid-connect-core-1_0.html
[jwt-access]: https://datatracker.ietf.org/doc/html/rfc9068
[ml-dsa-jose]: https://www.rfc-editor.org/info/rfc9964/
[key-management]: https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final
