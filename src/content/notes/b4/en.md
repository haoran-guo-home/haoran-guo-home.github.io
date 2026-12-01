---
title: "B4 Deviation of Each State from the Long-Run Average (the Poisson equation)"
series: "Stage 1: Long-Run Behavior without Decisions (B1–B4)"
seriesOrder: 6
order: 4
date: 2026-11-30
---

## Core

**Theorem B4.1 (Existence and uniqueness of solutions to the Poisson equation).** Let $P$ be an irreducible, positive recurrent transition matrix on a countable state space with stationary distribution $\pi$, $\pi(|f|)<\infty$, and $\bar f=\pi(f)$. Fix a state $z$ and let $\tau_z=\inf\{n\ge 1:\ X_n=z\}$. Then
$$h(x)=\mathbb{E}_x\sum_{k=0}^{\tau_z-1}\big(f(X_k)-\bar f\big)$$
is finite and satisfies the Poisson equation $\sum_yP(x,y)h(y)-h(x)=-\big(f(x)-\bar f\big)$. If $h_1,h_2$ are both solutions and $h_1-h_2$ is bounded, then $h_1-h_2$ is constant.

**Theorem B4.2 (Fundamental matrix).** Let $P$ be an irreducible transition matrix on a finite state space with stationary distribution $\pi$, let $\Pi$ be the matrix each of whose rows equals $\pi$, and let $\mathbf{1}$ be the all-ones vector. Then $I-P+\Pi$ is invertible, and $h=(I-P+\Pi)^{-1}(f-\bar f\,\mathbf{1})$ is the solution of the Poisson equation with $\pi h=0$.

**Theorem B4.3 (Martingale decomposition via the Poisson equation and the Markov chain CLT).** Let $h$ solve the Poisson equation of Theorem B4.1, and $Ph(x)=\sum_yP(x,y)h(y)$. Then
$$\sum_{k=0}^{n-1}\big(f(X_k)-\bar f\big)=M_n+h(X_0)-h(X_n),\qquad M_n=\sum_{k=1}^n\big(h(X_k)-Ph(X_{k-1})\big),$$
where $(M_n)$ is a martingale. If $\pi(h^2)<\infty$, then for every initial distribution ($\Rightarrow$ denotes convergence in distribution),
$$\frac{1}{\sqrt{n}}\sum_{k=0}^{n-1}\big(f(X_k)-\bar f\big)\Rightarrow N(0,\sigma^2),\qquad \sigma^2=2\,\pi\big((f-\bar f)h\big)-\pi\big((f-\bar f)^2\big).$$

**Theorem B4.4 (Glynn–Meyn theorem).** Let $P$ be irreducible, and suppose there are $V\ge 0$, $g\ge 1$, a finite set $C$, and $b<\infty$ such that $PV\le V-g+b\,\mathbb{1}_C$, and $|f|\le g$. Then the Poisson equation has a solution $h$, and there is a constant $c$ such that $|h|\le c\,(V+1)$.

## Extensions

**Theorem B4.5 (Gordin's method).** Let $(Z_k)_{k\in\mathbb{Z}}$ be a stationary ergodic sequence, with $Z_k$ $\mathcal{F}_k$-measurable, $\mathbb{E}Z_0=0$, $\mathbb{E}Z_0^2<\infty$, and
$$\sum_{k\ge 0}\big(\mathbb{E}\big[\mathbb{E}[Z_k\mid\mathcal{F}_0]^2\big]\big)^{1/2}<\infty.$$
Then $\sigma^2=\mathbb{E}Z_0^2+2\sum_{k\ge 1}\mathbb{E}[Z_0Z_k]$ converges, and $\frac{1}{\sqrt{n}}\sum_{k=1}^n Z_k\Rightarrow N(0,\sigma^2)$.
