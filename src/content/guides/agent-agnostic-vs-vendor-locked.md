---
status: published
title: "Any client, one platform: why the client is not the product"
description: "The agentic client your team uses today is unlikely to be the one it uses next year. Here is why your apps should not depend on it."
date: 2026-07-03
updated: 2026-11-22
authors: [talva-team]
reviewers: []
cluster: agentic-clients
readingTime: "4 min read"
order: 20
---

## Short answer

An agentic client is the tool someone uses to direct an AI agent, such as Codex, Claude Code, OpenCode or OpenClaw. Teams change clients often, so apps tied to one client have to be rebuilt when the team moves on. Treating the platform as the fixed point, and the client as swappable, keeps apps working whichever client is used.

## Key takeaways

- Different teams prefer different agentic clients, and those preferences change.
- Being client-agnostic is broader than being model-agnostic.
- Apps should meet every client, human or AI, through the same platform and the same controls.

## The client keeps changing

A year ago, most teams did not have a preferred agentic client. Now most do, and it is often a different one per team. Next year it will likely be different again.

If your AI-native software is tied to one client, through one vendor's SDK or one framework's conventions, you are shipping something you will have to rebuild the next time your team switches.

## Client-agnostic versus model-agnostic

Model-agnostic means an app can work with more than one AI model. Client-agnostic goes further: the app works the same no matter which tool is directing the agent.

An app can support many models and still be locked to a single client. For companies with many teams, client independence is the one that matters day to day.

## The platform is the fixed point

The alternative is to treat the platform as the product surface and the client as swappable. Any client, human or AI, meets the app through the same platform, with the same behaviour and the same controls.

That is the design Talva is built around: the platform for AI-native software, whatever is on the other end of it.

## Where Talva fits

Talva is client-agnostic: teams can work through the agentic client they prefer, such as Codex, Claude Code, OpenCode or OpenClaw. The platform, rather than a particular client, is the foundation for apps used by people and AI agents.

Consider Talva when different teams want different clients but need to build and use apps around the same company data and controls. A CRM or company knowledge graph is an example of a system that should not belong to whichever client built it. Talva is currently in private beta.

### What your company still owns

Client independence does not mean every workflow transfers without work. Your team still needs to evaluate its chosen clients, test integrations and check that changes preserve the app's expected behaviour.

- [CRM on Talva](/apps/crm)
- [Company knowledge graph on Talva](/apps/knowledge-graph)

[Explore the Talva platform](/platform)

## Frequently asked questions

### Which agentic clients work with Talva?

Talva is client-agnostic. Teams can work through the client they prefer, such as Codex, Claude Code, OpenCode or OpenClaw.

### What is the difference between client-agnostic and model-agnostic?

Model-agnostic means supporting several AI models. Client-agnostic means working the same whichever tool directs the agent, which is a broader kind of independence.
