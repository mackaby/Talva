---
status: published
title: Post-quantum migration for an internal AI agent
description: Trace an agent’s client, credential, tool call, and database connection to see which protections and permissions need verification.
authors: [talva-team]
reviewers: []
date: "2026-12-07"
updated: "2026-12-07"
cluster: post-quantum-ai-agents
readingTime: 4 min read
next: [post-quantum-oauth-oidc-token-migration, cryptographic-inventory-template]
---

## Short answer

Migrate an internal AI agent by tracing one allowed action from the client through its credential, tool endpoint, and the service that reads or changes data. Verify transport and signing where your policy requires them. Separately test that the agent still has only the intended authority. An application can pass a cryptographic check while the agent’s permissions still need work.

## Start with one action people can describe

Suppose a finance manager asks an internal agent to summarize open purchase requests for their own team. The agent may read an approved view and has no authority to approve requests. Use synthetic records to test both the expected summary and the permission boundary.

The team uses Model Context Protocol (MCP) to connect the client to a tool that queries the approved records. The example uses an HTTP-based deployment. Other MCP transports, including local standard input and output, have different boundaries. Map the one your company actually runs. [Model Context Protocol transports][mcp-transport]

| Boundary in the workflow | What the owner verifies |
|---|---|
| User and client authorization | The intended user or service identity, the authorized client, the target resource, and the approved scope |
| Agent client to hosted tool endpoint | The deployed endpoint and proxy chain, the negotiated transport, and how the endpoint validates the credential |
| Tool to business data | The allowed query and record scope, the application or connector identity, and the transport to the actual database endpoint |
| Tool output to client or model service | Which data can leave the company boundary, who controls the recipient, and how that separate path is protected |
| Application and audit records | What decision or activity is captured and how the team will verify any in-scope signed record |

## Verify permissions alongside transport

Run a representative request within the agent’s read scope. Then verify that requests outside the authorized team or operation remain denied under the organization’s policy. Record the expected outcomes for a revoked credential and for an unavailable downstream dependency. Use the smallest permission set that lets the workflow succeed. [Model Context Protocol authorization][mcp-auth]

Collect transport evidence for the actual client, tool, proxy, and database versions in the test. A hybrid negotiation between the agent and the public edge only establishes key exchange for that connection if the edge terminates TLS. See [what hybrid post-quantum TLS protects](/blog/hybrid-post-quantum-tls-boundaries).

## Where Talva fits

Talva supports a scoped runtime MCP path for approved clients and a semantic access layer for working with existing data. For an evaluation, choose the runtime access appropriate to the workflow and verify how it interacts with the application’s permissions. The [Talva post-quantum security reference](/platform/post-quantum-security) lists documented token signing and applicable outbound transport controls. Map those controls to the verified hops before drawing any conclusion about an agent’s full data path.

### What your company still owns

Decide which clients and model providers may receive information, what the agent may read or change, and who reviews remaining external connections. Use [semantic access on Talva](/apps/semantic-access-layer) to identify what the pilot should cover.

[mcp-transport]: https://modelcontextprotocol.io/specification/2026-07-28/basic/transports
[mcp-auth]: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization
