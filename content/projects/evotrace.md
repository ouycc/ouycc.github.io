---
title: "EvoTrace: Post-training a Text-to-SQL Agent"
category: nlp
date: 2026-09-01
tags: [Text-to-SQL, Agent, SFT, GRPO, VERL, vLLM, FSDP]
link: https://github.com/ouycc/EvoTrace
isOpenSource: true
badge: "🧪 +11.99pp EX"
featured: true
role: independent
---

An end-to-end post-training pipeline for a Text-to-SQL agent built on Agent Lightning, VERL, vLLM, and FSDP with Qwen2.5-Coder-3B, covering trajectory collection, a read-only SQL sandbox, execution verification, full-parameter SFT, and GRPO.

## Highlights

- Built the Qwen2.5-Coder-3B training stack on Agent Lightning, VERL, vLLM, and FSDP, integrating trajectory collection, a read-only SQL sandbox, and execution verification for full-parameter SFT and GRPO.
- Curated 981 execution-verified samples from 24,296 trajectories and masked erroneous prefixes with a loss mask; on the BIRD held-out set (11 databases, 1,534 questions), execution accuracy rose from 14.86% to 26.86% (+11.99pp).
- Ran GRPO across 3 random seeds and 48,888 online trajectories, reaching 28.40% average EX (+1.54pp over SFT); paired per-question evaluation identified 12.46% degradation on previously correct tasks and characterized the boundary of capability retention.
