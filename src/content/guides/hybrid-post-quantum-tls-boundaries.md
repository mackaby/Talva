---
status: published
title: What hybrid post-quantum TLS protects
description: Understand TLS 1.3 key exchange, certificate authentication, and how to verify each connection through a proxy or service chain.
authors: [talva-team]
reviewers: []
date: "2026-12-07"
updated: "2026-12-07"
cluster: post-quantum-transport
readingTime: 4 min read
next: [post-quantum-internal-ai-agent-migration, post-quantum-oauth-oidc-token-migration]
---

## Short answer

Hybrid post-quantum TLS combines a post-quantum mechanism and a classical mechanism to establish session keys for a particular connection. The TLS group X25519MLKEM768 combines X25519 and ML-KEM-768. [IETF RFC 10024][hybrid-rfc] Verify the negotiated group, the server’s certificate authentication, and any separate connections after a TLS-terminating proxy. Each is a different part of the application’s security.

## What does a hybrid TLS handshake tell you?

A successful handshake using X25519MLKEM768 tells you which key agreement group the two participants used for that handshake. TLS derives traffic keys from the handshake. The server’s certificate chain and how the server proves possession of its authentication key are separate checks. A service can use hybrid key exchange on a connection that still authenticates with a classical certificate chain. [IETF RFC 9846, section 4][tls-rfc]

| What you see | What the evidence supports |
|---|---|
| Client or server configuration lists X25519MLKEM768 | The configured endpoint supports or offers the group within the scope of that setting |
| A fresh handshake negotiates X25519MLKEM768 | The tested endpoints used hybrid key agreement on that connection |
| The public certificate chain validates | The chain passed the client’s trust checks for that connection. Its public keys and signatures need their own cryptographic review |
| The application can query a managed database | The business path works. Verify the database connection’s TLS separately to establish which group it used |

Use the negotiated group name in the evidence record. RFC 10024 distinguishes the standardized ML-KEM groups from earlier experimental Kyber group identifiers. [IETF RFC 10024, section 7][hybrid-iana]

## Trace a request through a TLS-terminating proxy

Assume a browser reaches a public gateway, the gateway terminates TLS and opens a second connection to the application, and the application opens a third connection to a database. The sample below is an illustration of evidence interpretation, using no production measurements.

| Connection | Example observation | Conclusion |
|---|---|---|
| Browser to public gateway | TLS 1.3 negotiated X25519MLKEM768. The browser accepted a classical public certificate chain. | Hybrid key exchange on this hop. Classical certificate authentication. |
| Gateway to app origin | The gateway configuration requires TLS, but the negotiated group has not been recorded. | TLS is configured. The hybrid result is unverified. |
| App to managed database | The vendor lists hybrid support in its documentation for a newer product version. | Target-version support is a supplier statement. Verify the deployed endpoint with the app’s actual client. |

This is why “hybrid TLS enabled on the website” is too broad for a migration acceptance test. Write down the exact host or service boundary and the expected observation for each hop. A proxy that passes the encrypted connection through has a different boundary from one that terminates it.

## What to collect in a controlled test

1. **Identify the peers.** Record the client build, endpoint, deployment environment, and time. Use an approved test path.
2. **Verify the expected negotiation.** Use a client or service telemetry that reports the negotiated group for a fresh handshake. Keep the protocol and group in the output.
3. **Record authentication separately.** Identify the trust chain and the relevant authentication algorithms.
4. **Verify the policy for an incompatible peer.** Determine whether the connection should fail or use an approved compatibility path. Record which behavior occurred and who owns any exception.
5. **Repeat on the remaining hops.** Include connections to providers the team plans to retain. Link the evidence to the corresponding [inventory records](/blog/cryptographic-inventory-template).

## Where Talva fits

The [Talva post-quantum security reference](/platform/post-quantum-security) describes the platform’s documented hybrid key exchange on supported outbound connections, along with compatibility settings. For an internal app connected to an existing database or API, use the [semantic access overview](/apps/semantic-access-layer) to identify the relevant connection path and verify it in the chosen deployment.

### What your company still owns

Your team verifies its ingress, proxy, client versions, and providers. If one of those boundaries remains classical, keep it in the [migration plan](/topics/post-quantum-migration) with a named owner and a review trigger.

## Frequently asked questions

### Does a TLS 1.3 connection always use post-quantum key exchange?

TLS 1.3 can negotiate different key agreement groups. Check the actual negotiated group to establish whether a particular connection used a hybrid post-quantum group.

### Does enabling hybrid TLS at the CDN also protect the origin connection?

If the CDN terminates TLS and starts a new TLS connection to the origin, the origin connection negotiates its own protection. Verify the CDN-to-origin hop independently.

[hybrid-rfc]: https://datatracker.ietf.org/doc/html/rfc10024
[hybrid-iana]: https://datatracker.ietf.org/doc/html/rfc10024#section-7
[tls-rfc]: https://datatracker.ietf.org/doc/html/rfc9846#section-4
