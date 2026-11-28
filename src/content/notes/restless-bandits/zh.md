---
title: "Restless Bandit 与 Whittle 指数"
series: "大规模随机控制"
order: 1
date: 2026-11-26
summary: "把硬预算约束松弛成价格，然后逐个臂求解。"
draft: true
---

Restless bandit 有 $N$ 个臂，无论是否被选中，每个臂都按各自的马尔可夫链演化。每期最多激活 $\alpha N$ 个臂。

## 松弛

把每期约束换成时间平均约束，并引入拉格朗日乘子 $\nu$，可以理解为对"不激活"的补贴。这样问题就分解成 $N$ 个单臂问题。
