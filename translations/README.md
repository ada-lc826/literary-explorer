# 译文对照 · 开放数据集 / Translation Comparison — Open Dataset

中文译文对照空间（译文对照）的全部数据都在 `seed-data.ts` 里，随源代码一同公开：任何人都可以直接阅读、复制、引用本文件获取全部数据，无需运行本应用。

The full dataset behind the 译文对照 (translation comparison) space lives in `seed-data.ts` and is published with the source code — anyone can read, copy and cite it directly from this file, no need to run the app.

## 内容 / Contents

- **13 部作品**：唐吉诃德、哈姆雷特、傲慢与偏见、红与黑、包法利夫人、双城记、战争与和平、安娜·卡列尼娜、飞鸟集、雪国、老人与海、百年孤独、挪威的森林
- **每部 1 段短选段**（开篇或名段），每段配 **2–4 种已出版的中文译文**，共 **34 条译文**（文件实数；此前口头曾说 33 条，以文件为准）
- 每条译文附译者姓名；每段附原文（原文语言 + 原文）、`sourceUrl` 来源链接

## 使用 / Usage

```ts
import { SEED_BOOKS } from "./seed-data.ts";
```

`SEED_BOOKS` 是 `SeedBook[]`，每部作品含书名（中文 / 原文）、作者、年份、简介，以及 `passages[]`（选段：原文 + 译文数组）。

## 收录原则 / Inclusion notes

- 每条译文都逐字核对过公开来源（学术论文、译本对照文章、出版社书摘、维基百科译本对照表等），来源链接记在每段的 `sourceUrl` 字段里。
- 只收单句或短段摘录，用于对照阅读；引用前请核对纸书。
- 无法核实第二种译文的作品宁可不收，也不凭记忆补写。
- 数据核对日期：2026-12-06。

## 许可 / License

与本仓库一致，遵循 MIT License（见仓库根目录 `LICENSE`）。
