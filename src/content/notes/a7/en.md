---
title: "A7 Maximal Deviation along the Whole Path (maximal inequalities)"
series: "Stage 3: From a Single Time to the Whole Path (A7–A8)"
seriesOrder: 3
order: 1
date: 2026-11-30
---

## Core

**Theorem 7.1 (Doob's maximal inequality).** Let $(X_n)_{n\ge 0}$ be a submartingale with respect to a filtration $(\mathcal{F}_n)_{n\ge 0}$. Then for every $t>0$,
$$t\,\mathbb{P}\Big(\max_{0\le k\le n}X_k\ge t\Big)\le \mathbb{E}X_n^+.$$

**Theorem 7.2 (Doob's $L^p$ inequality).** Let $(X_n)_{n\ge 0}$ be a martingale and $p>1$. Then
$$\Big(\mathbb{E}\max_{0\le k\le n}|X_k|^p\Big)^{1/p}\le \frac{p}{p-1}\big(\mathbb{E}|X_n|^p\big)^{1/p}.$$

**Theorem 7.3 (Ville's inequality).** Let $(X_n)_{n\ge 0}$ be a nonnegative supermartingale. Then for every $t>0$,
$$\mathbb{P}\Big(\sup_{n\ge 0}X_n\ge t\Big)\le \frac{\mathbb{E}X_0}{t}.$$

**Theorem 7.4 (Kolmogorov's maximal inequality).** Let $X_1,\dots,X_n$ be independent with $\mathbb{E}X_i=0$ and $\mathbb{E}X_i^2<\infty$, and $S_k=\sum_{i=1}^k X_i$. Then for every $t>0$,
$$\mathbb{P}\Big(\max_{1\le k\le n}|S_k|\ge t\Big)\le \frac{\mathbb{E}S_n^2}{t^2}.$$

## Extensions

**Theorem 7.5 (Doob's $L\log L$ inequality).** Let $(X_n)_{n\ge 0}$ be a submartingale and $\log^+x=\max\{\log x,0\}$. Then
$$\mathbb{E}\Big[\max_{0\le k\le n}X_k^+\Big]\le \frac{e}{e-1}\Big(1+\mathbb{E}\big[X_n^+\log^+X_n^+\big]\Big).$$

**Theorem 7.6 (Lévy's inequality).** Let $X_1,\dots,X_n$ be independent, each $X_i$ having the same distribution as $-X_i$, and $S_k=\sum_{i=1}^k X_i$. Then for every $t>0$,
$$\mathbb{P}\Big(\max_{1\le k\le n}S_k\ge t\Big)\le 2\,\mathbb{P}(S_n\ge t).$$

**Theorem 7.7 (Burkholder–Davis–Gundy inequality).** Let $(M_n)_{n\ge 0}$ be a martingale with $M_0=0$, and let $[M]_n=\sum_{k=1}^n(M_k-M_{k-1})^2$. For every $p\ge 1$ there is a constant $C_p$ depending only on $p$ such that
$$C_p^{-1}\,\mathbb{E}\big[[M]_n^{p/2}\big]\le \mathbb{E}\Big[\max_{0\le k\le n}|M_k|^p\Big]\le C_p\,\mathbb{E}\big[[M]_n^{p/2}\big].$$
