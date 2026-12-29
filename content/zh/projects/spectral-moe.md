---
title: "Spectral MoE：面向跨域持续学习的频谱专家混合"
category: nlp
date: 2025-12-01
tags: [持续学习, 混合专家, 参数高效微调, 频谱专家, CVPR 2026]
link: https://github.com/ouycc/Spectral_MoE
isOpenSource: true
badge: "🏆 CVPR 2026"
featured: true
role: lead
featuredImage: /images/publications/spectral-moe.jpg
---

Spectral MoE 是一个面向 CLIP 跨域持续学习的参数高效微调框架：通过频谱掩码将各专家的更新限制在互不相交的频率子空间中，并借助离线重要性记忆与动态一致性投影保持跨任务路由的稳定。

## 亮点

- Spectral Experts：基于酉 DFT 与共轭对称约束构造唯一且两两不相交的频谱掩码，使专家更新满足 Frobenius 正交，从根源上消除结构干扰。
- Dual Online–Offline Router（O2Router）：共享的在线路由器保持任务无关，离线记忆持续归档跨任务的历史专家重要性。
- Dynamic Consistency Projection（DCP）：将路由器更新投影到历史输入张成的零空间，并按历史贡献自适应保护专家，抑制路由漂移与组合性遗忘。
- 在 X-TAIL 跨域任务无关持续学习基准上，以 23.5M 可训练参数取得 78.1% Average / 86.3% Last 准确率，遗忘 AUC 由 1.81 / 1.68 降至 0.91 / 0.61。
