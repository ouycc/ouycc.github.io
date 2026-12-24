---
title: "AI Infra Bench：面向真实 AI 基础设施工程的评测基准"
category: tooling
date: 2026-10-01
tags: [AI Infra, 评测基准, LLM Evaluation, Harbor, 验证器, 开源]
link: https://github.com/ai-infra-bench/ai-infra-bench
extraLinks:
  - label: 官网
    url: https://infrabench.ai/
isOpenSource: true
badge: "🧱 开源评测基准"
featured: true
role: maintainer
featuredImage: /images/projects/ai-infra-bench.svg
---

AI Infra Bench 是一个开源的 AI 基础设施工程评测基准，面向推理引擎（vLLM）、后训练与 RL 框架（nemo-gym）以及 Agent Harness（pi）等真实工程负载评估前沿模型。我在智源系统智能研究组实习期间参与了该基准的构建与维护。

## 亮点

- 评测范围：覆盖推理引擎（vLLM）、后训练与 RL 框架（nemo-gym）及 Agent Harness（pi）等真实 AI 基础设施工程负载，新任务提案遵循 L1–L5 核心 AI 系统栈。
- 任务环境：每个任务运行在冻结、离线的 Harbor 容器中，依赖锁定到截止日期（cutoff-bounded），并配备行为级验证器以及正样本 / 负样本验证对照。
- 评测工具链：与 CI 等价的本地验证、rollout 反作弊筛查、依赖截止日期审计，以及统一的 eval_receipt/v1 统计汇总（Wilson 置信区间、McNemar、Bootstrap、Pareto）。
- 个人贡献：在智源系统智能研究组实习期间（2026.07 – 2026.10）参与 AI Infra Bench 的任务构建与维护。
