---
title: "A7 整条路径的最大偏离（极大不等式）"
series: "阶段三：从一个时刻到整条路径（A7–A8）"
seriesOrder: 3
order: 1
date: 2026-11-30
---

## 核心

**定理 7.1（Doob 极大不等式）** 设 $(X_n)_{n\ge 0}$ 为关于滤子 $(\mathcal{F}_n)_{n\ge 0}$ 的下鞅。则对任意 $t>0$，
$$t\,\mathbb{P}\Big(\max_{0\le k\le n}X_k\ge t\Big)\le \mathbb{E}X_n^+.$$

**定理 7.2（Doob $L^p$ 不等式）** 设 $(X_n)_{n\ge 0}$ 为鞅，$p>1$。则
$$\Big(\mathbb{E}\max_{0\le k\le n}|X_k|^p\Big)^{1/p}\le \frac{p}{p-1}\big(\mathbb{E}|X_n|^p\big)^{1/p}.$$

**定理 7.3（Ville 不等式）** 设 $(X_n)_{n\ge 0}$ 为非负上鞅。则对任意 $t>0$，
$$\mathbb{P}\Big(\sup_{n\ge 0}X_n\ge t\Big)\le \frac{\mathbb{E}X_0}{t}.$$

**定理 7.4（Kolmogorov 极大不等式）** 设 $X_1,\dots,X_n$ 独立，$\mathbb{E}X_i=0$，$\mathbb{E}X_i^2<\infty$，$S_k=\sum_{i=1}^k X_i$。则对任意 $t>0$，
$$\mathbb{P}\Big(\max_{1\le k\le n}|S_k|\ge t\Big)\le \frac{\mathbb{E}S_n^2}{t^2}.$$

## 延伸

**定理 7.5（Doob $L\log L$ 不等式）** 设 $(X_n)_{n\ge 0}$ 为下鞅，$\log^+x=\max\{\log x,0\}$。则
$$\mathbb{E}\Big[\max_{0\le k\le n}X_k^+\Big]\le \frac{e}{e-1}\Big(1+\mathbb{E}\big[X_n^+\log^+X_n^+\big]\Big).$$

**定理 7.6（Lévy 不等式）** 设 $X_1,\dots,X_n$ 独立，且每个 $X_i$ 与 $-X_i$ 同分布，$S_k=\sum_{i=1}^k X_i$。则对任意 $t>0$，
$$\mathbb{P}\Big(\max_{1\le k\le n}S_k\ge t\Big)\le 2\,\mathbb{P}(S_n\ge t).$$

**定理 7.7（Burkholder–Davis–Gundy 不等式）** 设 $(M_n)_{n\ge 0}$ 为鞅，$M_0=0$，记 $[M]_n=\sum_{k=1}^n(M_k-M_{k-1})^2$。对任意 $p\ge 1$，存在只依赖于 $p$ 的常数 $C_p$，使
$$C_p^{-1}\,\mathbb{E}\big[[M]_n^{p/2}\big]\le \mathbb{E}\Big[\max_{0\le k\le n}|M_k|^p\Big]\le C_p\,\mathbb{E}\big[[M]_n^{p/2}\big].$$
