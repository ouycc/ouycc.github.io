---
id: prcv2025-csp-sam
title: "CSP-SAM: CNN-Enhanced and Self-Prompting SAM for Ultrasound Anatomical Structure Segmentation"
authors: ["Chen Yin", "Xingbo Dong", "Ying Tan", "Bocheng Liang", "Bin Pu", "Zhe Jin"]
venue: PRCV
venueType: conference
year: 2025
status: accepted
keywords: [医学图像分割, SAM, 提示工程]
links:
  paper: "https://doi.org/10.1007/978-981-95-5634-2_7"
  code: "https://github.com/ouycc/CSP-SAM"
specialBadges: ["First Author"]
isFirstAuthor: true
isCorrespondingAuthor: false
emoji: "📝"
featuredImage: "/images/publications/csp-sam.jpg"
---

在胎儿心脏超声切面中准确分割解剖结构，对于胎儿先天性心脏病（CHD）的诊断至关重要。然而，由于胎儿心脏体积小、形态复杂，加之超声成像固有的高噪声与边界模糊，该任务仍极具挑战性。现有方法通常依赖产科专家提供的精确标注，既耗时又昂贵。为应对这些挑战，我们提出 CSP-SAM——一种专为胎儿心脏超声图像分析设计的新型 SAM 分割框架。具体而言，我们设计了一个 CNN 适配器分支，以增强图像编码器与掩码解码器的空间表征能力，使模型能够更好地捕捉胎儿心脏复杂的解剖特征。为降低对专家标注的依赖，我们提出了一种自提示策略，能够自主生成高质量的点、框与掩码提示，为分割过程提供有效引导。通过将上述组件集成到 CSP-SAM 框架中，我们在两个公开胎儿心脏超声数据集和一个私有临床数据集上进行了广泛评估，结果表明该方法相比现有模型取得了最先进的性能。
