---
title: "EvoTrace：Text-to-SQL Agent 后训练"
category: nlp
date: 2026-09-01
tags: [Text-to-SQL, Agent, SFT, GRPO, VERL, vLLM, FSDP]
link: https://github.com/ouycc/EvoTrace
isOpenSource: true
badge: "🧪 +11.99pp EX"
featured: true
role: independent
---

基于 Agent Lightning、VERL、vLLM 与 FSDP 搭建的 Text-to-SQL Agent 后训练系统，以 Qwen2.5-Coder-3B 为基座，覆盖轨迹采集、只读 SQL 沙箱、执行验证、全参数 SFT 与 GRPO 的完整流程。

## Highlights

- 基于 Agent Lightning、VERL、vLLM 与 FSDP 搭建 Qwen2.5-Coder-3B 训练流程，集成轨迹采集、只读 SQL 沙箱与执行验证，完成全参数 SFT / GRPO。
- 从 24,296 条轨迹中筛得 981 条执行验证样本，以 LossMask 屏蔽错误前缀；在 BIRD 独立留出集（11 库、1,534 题）将执行准确率 EX 从 14.86% 提升至 26.86%（+11.99pp）。
- 完成 3 个随机种子、48,888 条在线轨迹的 GRPO 训练，平均 EX 达 28.40%（较 SFT +1.54pp）；以逐题配对评估识别原正确任务中 12.46% 的退化，分析能力保持边界。
