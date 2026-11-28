---
title: "Azuma–Hoeffding 不等式"
series: "鞅与集中不等式"
order: 2
date: 2026-11-24
summary: "鞅差有界，就有高斯型的尾部界。"
draft: true
---

如果鞅的每一步都有界，那么它在起点附近的集中速度，和独立有界随机变量之和一样快。

> **定理 1（Azuma–Hoeffding）。** 设 $(M_t)$ 是鞅，且几乎处处有 $|M_t - M_{t-1}| \le c_t$。则对任意 $\lambda > 0$，
> $$
> \mathbb{P}\big(|M_T - M_0| \ge \lambda\big) \le 2 \exp\!\left(-\frac{\lambda^2}{2\sum_{t=1}^T c_t^2}\right).
> $$

## 证明思路

用 Hoeffding 引理界住每个鞅差的条件矩母函数 $\mathbb{E}[e^{s D_t} \mid \mathcal{F}_{t-1}] \le e^{s^2 c_t^2 / 2}$，借助全期望公式逐层相乘，再在 Chernoff 界中对 $s$ 取最优。
