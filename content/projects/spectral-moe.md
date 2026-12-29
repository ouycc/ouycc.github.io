---
title: "Spectral MoE: Spectral Mixture-of-Experts for Continual Learning"
category: nlp
date: 2025-12-01
tags: [Continual Learning, Mixture-of-Experts, PEFT, Spectral Experts, CVPR 2026]
link: https://github.com/ouycc/Spectral_MoE
isOpenSource: true
badge: "🏆 CVPR 2026"
featured: true
role: lead
featuredImage: /images/publications/spectral-moe.jpg
---

Spectral MoE is a parameter-efficient continual-learning framework for CLIP-based cross-domain learning. It confines each expert's updates to a disjoint frequency subspace through spectral masks, and keeps routing consistent across tasks with an offline importance memory and a dynamic consistency projection.

## Highlights

- Spectral Experts: unique, pairwise-disjoint spectral masks built on a unitary DFT with conjugate-symmetry constraints yield Frobenius-orthogonal updates, eliminating structural interference between experts.
- Dual Online–Offline Router (O2Router): a shared online router stays task-agnostic while an offline memory archives historical expert importance across tasks.
- Dynamic Consistency Projection (DCP): projects router updates into the null space of past inputs and adaptively shields experts by their past contributions, suppressing router drift and compositional forgetting.
- On the X-TAIL cross-domain task-agnostic benchmark, Spectral MoE reaches 78.1% Average and 86.3% Last accuracy with 23.5M trainable parameters, reducing forgetting AUC from 1.81 / 1.68 to 0.91 / 0.61.
