---
id: cvpr2026-spectral-moe
title: "Spectral Mixture-of-Experts for Continual Learning"
authors: ["Chen Yin", "Xingbo Dong", "Xuelin Shen", "Zhe Jin"]
venue: CVPR
venueType: conference
year: 2026
month: June
status: accepted
keywords: [Continual Learning, Mixture-of-Experts, Parameter-Efficient Fine-Tuning, Spectral Experts, Dynamic Consistency Projection]
links:
  paper: "https://openaccess.thecvf.com/content/CVPR2026/papers/Yin_Spectral_Mixture-of-Experts_for_Continual_Learning_CVPR_2026_paper.pdf"
  code: "https://github.com/ouycc/Spectral_MoE"
specialBadges: ["First Author"]
isFirstAuthor: true
isCorrespondingAuthor: false
emoji: "🌟"
featuredImage: "/images/publications/spectral-moe.svg"
---

While Parameter-Efficient Fine-Tuning using Mixture-of-Experts (MoE) is a promising solution for continual learning (CL), it suffers from two critical failure modes: structural interference, where expert updates interfere, and compositional forgetting, where the model's routing policy drifts. To address these issues, we introduce Spectral MoE, a novel framework built for CL from three core components. First, Spectral Experts are parameterized using unique, disjoint spectral masks to confine their learnable parameters to distinct frequency subspaces, ensuring a priori orthogonal updates that prevent structural interference. Second, a Dual-Router mechanism decouples online routing that learns new tasks from an offline memory that archives historical expert importance. Finally, this offline memory enables a Dynamic Consistency Projection, a geometric constraint that suppresses router drift and adaptively shields experts based on their past contributions, mitigating compositional forgetting. Validated on a strict cross-domain CL benchmark, our framework significantly outperforms existing methods, demonstrating superior knowledge retention and plasticity for new tasks.

On the X-TAIL cross-domain task-agnostic continual learning benchmark, Spectral MoE reaches 78.1% Average and 86.3% Last accuracy with only 23.5M trainable parameters, reducing forgetting AUC from 1.81 / 1.68 to 0.91 / 0.61.
