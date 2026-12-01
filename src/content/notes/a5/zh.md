---
title: "A5 漂移与噪声的分解（鞅、上鞅与 Doob 分解）"
series: "阶段二：增量依赖历史时还剩什么结构（A4–A6）"
seriesOrder: 2
order: 2
date: 2026-11-30
---

## 核心

**定义 5.1（滤子、适应过程与可料过程）** 称 σ-代数列 $\mathcal{F}_0\subseteq\mathcal{F}_1\subseteq\cdots\subseteq\mathcal{F}$ 为滤子 $(\mathcal{F}_n)_{n\ge 0}$。若每个 $X_n$ 是 $\mathcal{F}_n$-可测的，称 $(X_n)_{n\ge 0}$ 是适应的；若每个 $H_n$ 是 $\mathcal{F}_{n-1}$-可测的，称 $(H_n)_{n\ge 1}$ 是可料的。

**定义 5.2（鞅、上鞅与下鞅）** 设 $(X_n)_{n\ge 0}$ 适应且每个 $X_n$ 可积。若对任意 $n\ge 1$，
$$\mathbb{E}[X_n\mid\mathcal{F}_{n-1}]=X_{n-1}\quad(\text{相应地}\ \le,\ \ge),$$
称 $(X_n)$ 为鞅（相应地，上鞅、下鞅）。

**定理 5.3（Doob 分解定理）** 设 $(X_n)_{n\ge 0}$ 适应且每个 $X_n$ 可积。则 $X_n$ 可以几乎处处唯一地分解为 $X_n=X_0+M_n+A_n$，其中 $(M_n)$ 为鞅，$M_0=0$；$(A_n)$ 可料，$A_0=0$，且
$$A_n=\sum_{k=1}^n\mathbb{E}[X_k-X_{k-1}\mid\mathcal{F}_{k-1}].$$
$(X_n)$ 为上鞅当且仅当 $(A_n)$ 非增。

**定理 5.4（鞅变换）** 设 $(X_n)$ 为鞅，$(H_n)_{n\ge 1}$ 可料且有界。则
$$(H\cdot X)_n=\sum_{k=1}^n H_k(X_k-X_{k-1})$$
为鞅。

**命题 5.5（凸函数作用于鞅）** 设 $(X_n)$ 为鞅，$\phi$ 为凸函数，且每个 $\phi(X_n)$ 可积。则 $(\phi(X_n))$ 为下鞅。

**命题 5.6（鞅差的正交性）** 设 $(M_n)$ 为鞅，且每个 $\mathbb{E}M_n^2<\infty$。则 $M_0,\ M_1-M_0,\ M_2-M_1,\dots$ 两两正交，从而
$$\mathbb{E}M_n^2=\mathbb{E}M_0^2+\sum_{k=1}^n\mathbb{E}\big[(M_k-M_{k-1})^2\big].$$

**定理 5.7（可料二次变差）** 设 $(M_n)$ 为鞅，且每个 $\mathbb{E}M_n^2<\infty$。记
$$\langle M\rangle_n=\sum_{k=1}^n\mathbb{E}\big[(M_k-M_{k-1})^2\mid\mathcal{F}_{k-1}\big],\qquad \langle M\rangle_0=0.$$
则 $(\langle M\rangle_n)$ 可料、非减，且 $(M_n^2-\langle M\rangle_n)$ 为鞅。
