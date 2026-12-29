---
id: ccbr2025-mspd-sam
title: "MSPD-SAM: A Prompt-Free Framework for Cardiac Segmentation using Multi-Scale Adapters and Parallel Decoding"
authors: ["Chen Yin", "Liwen Wang", "Xingbo Dong", "Zhe Jin"]
venue: CCBR
venueType: conference
year: 2025
status: accepted
keywords: [医学图像分割, SAM, 无提示分割]
links:
  paper: "https://doi.org/10.1007/978-981-95-6123-0_38"
specialBadges: ["First Author", "Oral"]
isFirstAuthor: true
isCorrespondingAuthor: false
emoji: "🕸️"
featuredImage: "/images/publications/mspd-sam.jpg"
---

从超声心动图中准确分割心脏腔室对于评估心脏功能至关重要。然而，由于边界模糊以及心脏结构复杂，该任务仍充满挑战。尽管 Segment Anything Model（SAM）展现出潜力，但它需要人工提示，并且在捕捉心脏复杂结构与模糊边界方面表现不佳。为克服这些局限，我们提出 MSPD-SAM——一个用于全自动心脏分割的无提示框架。具体而言，我们的方法通过多尺度适配器增强 SAM 的编码器，以捕捉心脏复杂的解剖结构。此外，我们提出了并行掩码解码器（Parallel Mask Decoder），以解决心脏超声分割中语义连贯性与边界精度之间固有的权衡。我们将这些组件集成到 MSPD-SAM 框架中，并在公开的 CAMUS 与 EchoNet-Dynamic 数据集上进行了广泛评估，取得了最先进的性能，优于领先的 CNN、Transformer 及基于 SAM 的其他改进方法。
