---
title: "A5 Decomposing Drift and Noise (martingales, supermartingales, and the Doob decomposition)"
series: "Stage 2: What Structure Remains When Increments Depend on the Past (A4–A6)"
seriesOrder: 2
order: 2
date: 2026-11-30
---

## Core

**Definition 5.1 (Filtrations, adapted processes, and predictable processes).** An increasing sequence of σ-algebras $\mathcal{F}_0\subseteq\mathcal{F}_1\subseteq\cdots\subseteq\mathcal{F}$ is called a filtration $(\mathcal{F}_n)_{n\ge 0}$. A process $(X_n)_{n\ge 0}$ is adapted if each $X_n$ is $\mathcal{F}_n$-measurable; a process $(H_n)_{n\ge 1}$ is predictable if each $H_n$ is $\mathcal{F}_{n-1}$-measurable.

**Definition 5.2 (Martingales, supermartingales, and submartingales).** Let $(X_n)_{n\ge 0}$ be adapted with each $X_n$ integrable. If for every $n\ge 1$,
$$\mathbb{E}[X_n\mid\mathcal{F}_{n-1}]=X_{n-1}\quad(\text{respectively}\ \le,\ \ge),$$
then $(X_n)$ is called a martingale (respectively, a supermartingale, a submartingale).

**Theorem 5.3 (Doob decomposition theorem).** Let $(X_n)_{n\ge 0}$ be adapted with each $X_n$ integrable. Then $X_n$ admits an almost surely unique decomposition $X_n=X_0+M_n+A_n$, where $(M_n)$ is a martingale with $M_0=0$, and $(A_n)$ is predictable with $A_0=0$ and
$$A_n=\sum_{k=1}^n\mathbb{E}[X_k-X_{k-1}\mid\mathcal{F}_{k-1}].$$
$(X_n)$ is a supermartingale if and only if $(A_n)$ is nonincreasing.

**Theorem 5.4 (Martingale transform).** Let $(X_n)$ be a martingale and $(H_n)_{n\ge 1}$ predictable and bounded. Then
$$(H\cdot X)_n=\sum_{k=1}^n H_k(X_k-X_{k-1})$$
is a martingale.

**Proposition 5.5 (Convex functions of martingales).** Let $(X_n)$ be a martingale, $\phi$ convex, and each $\phi(X_n)$ integrable. Then $(\phi(X_n))$ is a submartingale.

**Proposition 5.6 (Orthogonality of martingale differences).** Let $(M_n)$ be a martingale with $\mathbb{E}M_n^2<\infty$ for every $n$. Then $M_0,\ M_1-M_0,\ M_2-M_1,\dots$ are pairwise orthogonal, and hence
$$\mathbb{E}M_n^2=\mathbb{E}M_0^2+\sum_{k=1}^n\mathbb{E}\big[(M_k-M_{k-1})^2\big].$$

**Theorem 5.7 (Predictable quadratic variation).** Let $(M_n)$ be a martingale with $\mathbb{E}M_n^2<\infty$ for every $n$. Let
$$\langle M\rangle_n=\sum_{k=1}^n\mathbb{E}\big[(M_k-M_{k-1})^2\mid\mathcal{F}_{k-1}\big],\qquad \langle M\rangle_0=0.$$
Then $(\langle M\rangle_n)$ is predictable and nondecreasing, and $(M_n^2-\langle M\rangle_n)$ is a martingale.
