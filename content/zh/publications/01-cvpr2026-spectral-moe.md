---
id: cvpr2026-spectral-moe
title: "Spectral Mixture-of-Experts for Continual Learning"
authors: ["Chen Yin", "Xingbo Dong", "Xuelin Shen", "Zhe Jin"]
venue: CVPR
venueType: conference
year: 2026
month: June
status: accepted
keywords: [持续学习, 混合专家, 参数高效微调, 频谱专家, 动态一致性投影]
links:
  paper: "https://openaccess.thecvf.com/content/CVPR2026/papers/Yin_Spectral_Mixture-of-Experts_for_Continual_Learning_CVPR_2026_paper.pdf"
  code: "https://github.com/ouycc/Spectral_MoE"
specialBadges: ["First Author"]
isFirstAuthor: true
isCorrespondingAuthor: false
emoji: "🌟"
featuredImage: "/images/publications/spectral-moe.svg"
---

基于混合专家（MoE）的参数高效微调为持续学习（CL）提供了一条有前景的路径，但它面临两种关键失效模式：结构干扰（专家更新相互干扰）与组合性遗忘（模型的路由策略发生漂移）。为解决这些问题，我们提出了 Spectral MoE——一个由三个核心组件构建、专为持续学习设计的新框架。首先，Spectral Experts 使用唯一且互不相交的频谱掩码对参数进行参数化，将其可学习参数限制在互不相同的频率子空间中，从而保证先验正交的更新，避免结构干扰。其次，双路由机制（Dual-Router）将学习新任务的在线路由与归档历史专家重要性的离线记忆解耦。最后，该离线记忆进一步支持动态一致性投影（Dynamic Consistency Projection）：这一几何约束能够抑制路由漂移，并根据专家过去的贡献自适应地保护专家，从而缓解组合性遗忘。在严格的跨域持续学习基准上的验证表明，我们的框架显著优于现有方法，展现出对新任务更优的知识保持能力与可塑性。

在 X-TAIL 跨域任务无关持续学习基准上，Spectral MoE 仅以 23.5M 可训练参数取得 78.1% 的 Average 与 86.3% 的 Last 准确率，并将遗忘 AUC 从 1.81 / 1.68 降至 0.91 / 0.61。
