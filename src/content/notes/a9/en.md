---
title: "A9 Concentration of Sums of Dependent Increments (Azuma–Hoeffding and Freedman inequalities)"
series: "Stage 4: Concentration of Martingales (A9–A11)"
seriesOrder: 4
order: 1
date: 2026-11-30
---

## Core

**Lemma 9.1 (Conditional Hoeffding lemma).** Let $\mathcal{G}$ be a sub-σ-algebra, $\mathbb{E}[X\mid\mathcal{G}]=0$, and $a\le X\le b$, where $a,b$ are $\mathcal{G}$-measurable. Then for every $\lambda\in\mathbb{R}$,
$$\mathbb{E}\big[e^{\lambda X}\mid\mathcal{G}\big]\le e^{\lambda^2(b-a)^2/8}.$$

**Proposition 9.2 (Construction of exponential supermartingales).** Let $(M_n)_{n\ge 0}$ be a martingale with respect to a filtration $(\mathcal{F}_n)_{n\ge 0}$, $M_0=0$, and $\lambda\in\mathbb{R}$. If for every $k\ge 1$,
$$\log\mathbb{E}\big[e^{\lambda(M_k-M_{k-1})}\mid\mathcal{F}_{k-1}\big]\le \psi_k(\lambda),$$
where $\psi_k(\lambda)$ is $\mathcal{F}_{k-1}$-measurable, then $\big(\exp\big(\lambda M_n-\sum_{k=1}^n\psi_k(\lambda)\big)\big)_{n\ge 0}$ is a nonnegative supermartingale with initial value $1$.

**Theorem 9.3 (Azuma–Hoeffding inequality).** Let $(M_n)_{n\ge 0}$ be a martingale with $M_0=0$ and $|M_k-M_{k-1}|\le c_k$, where the $c_k$ are constants. Then for every $t>0$,
$$\mathbb{P}(M_n\ge t)\le \exp\left(-\frac{t^2}{2\sum_{k=1}^n c_k^2}\right),\qquad \mathbb{P}(|M_n|\ge t)\le 2\exp\left(-\frac{t^2}{2\sum_{k=1}^n c_k^2}\right).$$

**Theorem 9.4 (Freedman's inequality).** Let $(M_n)_{n\ge 0}$ be a martingale with respect to a filtration $(\mathcal{F}_n)_{n\ge 0}$, $M_0=0$, and $M_k-M_{k-1}\le b$ for a constant $b>0$. Let $\langle M\rangle_n=\sum_{k=1}^n\mathbb{E}\big[(M_k-M_{k-1})^2\mid\mathcal{F}_{k-1}\big]$. Then for every $t>0$ and $v>0$,
$$\mathbb{P}\big(\exists n:\ M_n\ge t,\ \langle M\rangle_n\le v\big)\le \exp\left(-\frac{t^2}{2(v+bt/3)}\right).$$

**Corollary 9.5 (Martingale Bernstein inequality).** Under the conditions of Theorem 9.4, if $\langle M\rangle_n\le v$ almost surely for a constant $v$, then for every $t>0$,
$$\mathbb{P}(M_n\ge t)\le \exp\left(-\frac{t^2}{2(v+bt/3)}\right).$$

## Extensions

**Theorem 9.6 (Rosenthal's inequality).** Let $(M_n)$ and $\langle M\rangle_n$ be as in Theorem 9.4 (no bound on the increments is needed). For every $p\ge 2$ there is a constant $C_p$ depending only on $p$ such that
$$\mathbb{E}|M_n|^p\le C_p\Big(\mathbb{E}\big[\langle M\rangle_n^{p/2}\big]+\sum_{k=1}^n\mathbb{E}|M_k-M_{k-1}|^p\Big).$$
