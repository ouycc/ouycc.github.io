---
title: "AI Infra Bench: Evaluating Frontier Models on Real-World AI Infrastructure"
category: tooling
date: 2026-10-01
tags: [AI Infrastructure, Benchmark, LLM Evaluation, Harbor, Verification, Open Source]
link: https://github.com/ai-infra-bench/ai-infra-bench
extraLinks:
  - label: Website
    url: https://infrabench.ai/
isOpenSource: true
badge: "🧱 Open-source Benchmark"
featured: true
role: maintainer
featuredImage: /images/projects/ai-infra-bench.svg
---

AI Infra Bench is an open-source benchmark that evaluates frontier models on real-world AI infrastructure engineering workloads across inference engines (vLLM), post-training and RL frameworks (nemo-gym), and agent harnesses (pi). I contributed to its task construction and maintenance during my internship at BAAI's System Intelligence Group.

## Highlights

- Scope: real-world AI infrastructure workloads across inference engines (vLLM), post-training & RL frameworks (nemo-gym), and agent harnesses (pi), following the L1–L5 Core AI System Stack.
- Task design: every task runs in a frozen, offline Harbor container with cutoff-bounded dependency locks, behavioral verifiers, and positive/negative validation controls.
- Tooling: CI-parity local validation, rollout anti-cheat screening, dependency-cutoff audits, and canonical eval_receipt/v1 statistics (Wilson CI, McNemar, Bootstrap, Pareto).
- Contribution: contributed to task construction and maintenance of AI Infra Bench during the internship at BAAI's System Intelligence Group (Jul – Oct 2026).
