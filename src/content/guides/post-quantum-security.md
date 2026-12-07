---
status: published
title: Talva post-quantum security
description: See which signing and transport controls Talva documents, which boundaries depend on deployment, and what to verify before migrating an app.
authors: [talva-team]
reviewers: []
date: "2026-12-07"
updated: "2026-12-07"
cluster: post-quantum-migration
readingTime: 5 min read
section: platform
next: [first-post-quantum-migration-pilot, post-quantum-release-signing]
---

## Short answer

Talva gives platform teams a shared foundation for moving existing internal applications to documented post-quantum controls. Talva v0.3.1 documents ML-DSA-87 signatures for its access tokens, operational audit checkpoints, and immutable app release seals. It also documents TLS 1.3 with hybrid X25519MLKEM768 key exchange on supported outbound connections by default. Verify each deployed connection, issuer, and verifier in your own migration scope.

The coverage below describes Talva v0.3.1 self-hosted behavior. A deployment’s ingress, external providers, clients, and explicit compatibility settings determine how far that coverage extends.

## Which post-quantum controls does Talva provide?

| Boundary | Documented Talva v0.3.1 behavior | What to verify in your deployment |
|---|---|---|
| Talva-issued access tokens | Talva signs access tokens with ML-DSA-87. It publishes the public verification keys in its JSON Web Key Set (JWKS) using the RFC 9964 format. | Each gateway, service, and integration that handles the token supports its signature and size. Verify key refresh and rotation as part of the pilot. |
| Operational audit archive checkpoints | Talva signs checkpoints with a dedicated ML-DSA-87 key. The deployment can retain historical public verification keys across rotation. | A checkpoint verifies with the trusted key for its signing period. Confirm which systems retain and verify the checkpoints. |
| Immutable app release seals | Talva signs its release seals with a separate ML-DSA-87 key. | Your verification checks cover the intended app release and key. Track signatures on other build artifacts and firmware separately. |
| Documented outbound TLS clients | By default, the documented HTTPS, OIDC, SMTP STARTTLS, PostgreSQL, and S3 paths require TLS 1.3 with hybrid X25519MLKEM768 key exchange. Self-hosting settings allow an explicit classical compatibility opt-in for external peers. The documented private-target mTLS path does not fall back to classical key exchange. | Verify each actual peer and negotiated group. Record the endpoints and impact of any explicit fallback configuration. |
| External OpenID Connect ID tokens | By default, Talva’s documented OIDC verifier accepts ML-DSA-44, ML-DSA-65, and ML-DSA-87. Classical OIDC signatures require an explicit compatibility setting. | Verify the issuer, token signature, and integration path you actually use. Track the expiry of a classical compatibility decision. |
| Browser passkeys and optional communications | The documented browser passkey settings require explicit opt-in for classical WebAuthn credentials. The optional native communications feature’s browser WebRTC and SIP paths fall outside the documented post-quantum transport coverage. | Decide whether these user journeys are in scope. Give their compatibility and transport dependencies their own acceptance criteria. |

Talva uses separate keys for access tokens, audit checkpoints, and app releases. [NIST FIPS 204][fips204] defines ML-DSA. [RFC 9964][rfc9964] defines how ML-DSA is represented in JOSE and COSE. If procurement requires a validated cryptographic module, request evidence for the exact module, version, operating environment, and mode. [NIST Cryptographic Module Validation Program][cmvp]

## Does hybrid post-quantum TLS cover the server certificate?

Key exchange and certificate authentication are separate parts of TLS. X25519MLKEM768 combines classical X25519 key agreement and ML-KEM-768. A connection can use that hybrid key exchange while the server is still authenticated by a classical WebPKI certificate chain. Check the negotiated group and the certificate chain separately. [IETF RFC 10024][hybrid-rfc] · [IETF RFC 9846][tls-rfc]

If a reverse proxy terminates browser TLS, the browser-to-proxy path and the proxy-to-origin path have separate configurations. The PostgreSQL, object storage, and external API peers each add their own boundaries. For self-hosted Talva, configure and verify the ingress for your deployment in addition to the documented Talva client defaults. See [what hybrid post-quantum TLS protects](/blog/hybrid-post-quantum-tls-boundaries) for a worked connection map.

## Where Talva fits

The clearest case for Talva is an estate with multiple internal workflows to modernize. Each workflow has business rules and integrations to validate. Moving chosen workflows onto one platform lets the team evaluate common signing and transport controls against a shared acceptance checklist.

Take a purchase-approval app as an example. The pilot can verify the access token accepted by the app, the release seal for the deployed version, and the connection to the database. If the existing identity provider still issues classical ID tokens, record how that path is handled and when the team expects to revisit it. The team can then compare this scope and the engineering effort with upgrading the same application in place. See the [migration guide](/topics/post-quantum-migration) and [platform evaluation guide](/blog/post-quantum-migration-platform-evaluation).

### What your company still owns

Your team owns the migration scope and acceptance criteria. Verify the app’s authorization rules, data parity, and continuity. Check each integration the company keeps, including its identity provider, database endpoints, client credentials, ingress, and backup requirements. Plan which exceptions can stay during the transition and who will remove them. See [internal applications on Talva](/apps/internal-tools) for the workflows you can evaluate.

## Frequently asked questions

### Is Talva available for evaluation?

Talva is in private beta. The [Talva platform overview](/platform) describes the product and its intended use for internal software.

### Does moving an app to Talva migrate its external dependencies?

Each external provider still has its own software versions, cryptographic functions, and upgrade path. Include those dependencies in the inventory and keep evidence for each connection or signature that the migrated app relies on.

### How should I compare Talva with an in-place migration?

Choose the same test workflow and start from the same existing application. Measure engineer time and elapsed time through a verified cutover, including acceptance tests, required compatibility work, and recovery. Compare remaining exceptions alongside the time.

[fips204]: https://csrc.nist.gov/pubs/fips/204/final
[rfc9964]: https://www.rfc-editor.org/info/rfc9964/
[hybrid-rfc]: https://datatracker.ietf.org/doc/html/rfc10024
[tls-rfc]: https://datatracker.ietf.org/doc/html/rfc9846
[cmvp]: https://csrc.nist.gov/projects/cryptographic-module-validation-program
