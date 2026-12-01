---
title: "A11 Bounds Holding Uniformly over Time (time-uniform bounds)"
series: "Stage 4: Concentration of Martingales (A9–A11)"
seriesOrder: 4
order: 3
date: 2026-11-30
---

## Core

**Theorem 11.1 (Ville's inequality).** Let $(W_n)_{n\ge 0}$ be a nonnegative supermartingale with $W_0=1$. Then for every $\delta\in(0,1)$,
$$\mathbb{P}\big(\exists n:\ W_n\ge 1/\delta\big)\le \delta.$$

**Theorem 11.2 (Line-crossing inequality).** Let $(M_n)_{n\ge 0}$ be a martingale with respect to a filtration $(\mathcal{F}_n)_{n\ge 0}$, $M_0=0$, and suppose that for every $k$ and $\lambda\in\mathbb{R}$,
$$\mathbb{E}\big[e^{\lambda(M_k-M_{k-1})}\mid\mathcal{F}_{k-1}\big]\le e^{\lambda^2\sigma^2/2}.$$
Then for every $\lambda>0$ and $\delta\in(0,1)$,
$$\mathbb{P}\left(\exists n:\ M_n\ge \frac{\log(1/\delta)}{\lambda}+\frac{\lambda\sigma^2}{2}\,n\right)\le \delta.$$

**Theorem 11.3 (Method of mixtures; Robbins).** Under the conditions of Theorem 11.2, for every $\rho>0$,
$$W_n=\sqrt{\frac{\rho}{n\sigma^2+\rho}}\,\exp\left(\frac{M_n^2}{2(n\sigma^2+\rho)}\right)$$
is a nonnegative supermartingale with initial value $1$; hence for every $\delta\in(0,1)$,
$$\mathbb{P}\left(\exists n:\ |M_n|\ge \sqrt{(n\sigma^2+\rho)\log\frac{n\sigma^2+\rho}{\rho\,\delta^2}}\right)\le \delta.$$

**Theorem 11.4 (Upper half of the law of the iterated logarithm).** Let $X_1,X_2,\dots$ be i.i.d. with $\mathbb{E}X_1=0$ and $\mathbb{E}X_1^2=\sigma^2<\infty$, and $S_n=\sum_{i=1}^n X_i$. Then
$$\limsup_{n\to\infty}\frac{S_n}{\sqrt{2\sigma^2 n\log\log n}}\le 1\quad\text{almost surely}.$$

## Extensions

**Theorem 11.5 (Confidence sequences; Darling–Robbins).** Let $X_1,X_2,\dots$ be i.i.d. with $\mathbb{E}X_1=\mu$, let $X_1-\mu$ be sub-Gaussian with variance proxy $\sigma^2$, and $S_n=\sum_{i=1}^n X_i$. Then for every $\delta\in(0,1)$,
$$\mathbb{P}\left(\forall n\ge 1:\ \Big|\frac{S_n}{n}-\mu\Big|\le \frac{\sigma}{n}\sqrt{(n+1)\log\frac{n+1}{\delta^2}}\right)\ge 1-\delta.$$
This sequence of intervals is called a $(1-\delta)$ confidence sequence for $\mu$.

**Theorem 11.6 (Time-uniform Chernoff bounds; Howard–Ramdas–McAuliffe–Sekhon).** Under the conditions of Theorem 11.2, there is an absolute constant $C$ such that for every $\delta\in(0,1)$, with probability at least $1-\delta$, for all $n\ge 1$,
$$M_n\le C\sigma\sqrt{n\big(\log\log(en)+\log(2/\delta)\big)}.$$

**Theorem 11.7 (de la Peña's self-normalized inequality).** Let $(M_n)_{n\ge 0}$ be a martingale with $M_0=0$ whose increments are conditionally symmetric about $0$, and let $[M]_n=\sum_{k=1}^n(M_k-M_{k-1})^2$. Then for every $x,y>0$,
$$\mathbb{P}\big(\exists n:\ M_n\ge x,\ [M]_n\le y\big)\le e^{-x^2/(2y)}.$$

**Theorem 11.8 (Self-normalized bound for linear bandits; Abbasi-Yadkori–Pál–Szepesvári).** Let $x_k\in\mathbb{R}^d$ be $\mathcal{F}_{k-1}$-measurable, $\varepsilon_k\in\mathbb{R}$ be $\mathcal{F}_k$-measurable, and $\mathbb{E}[e^{\lambda\varepsilon_k}\mid\mathcal{F}_{k-1}]\le e^{\lambda^2\sigma^2/2}$ for every $\lambda\in\mathbb{R}$. Let $\rho>0$, $\Sigma_n=\rho I+\sum_{k=1}^n x_kx_k^\top$, and $y_n=\sum_{k=1}^n\varepsilon_kx_k$. Then for every $\delta\in(0,1)$, with probability at least $1-\delta$, for all $n\ge 0$,
$$y_n^\top\Sigma_n^{-1}y_n\le 2\sigma^2\log\frac{\det(\Sigma_n)^{1/2}}{\rho^{d/2}\,\delta}.$$

**Definition 11.9 (e-process).** Let $\mathcal{P}$ be a family of probability measures (the null hypothesis). A nonnegative adapted process $(W_n)_{n\ge 0}$ is an e-process for $\mathcal{P}$ if $\mathbb{E}_P W_\tau\le 1$ for every $P\in\mathcal{P}$ and every almost surely finite stopping time $\tau$.

**Theorem 11.10 (Testing by betting).** Let $X_n\in[0,1]$, and let the null hypothesis be $\mathbb{E}[X_n\mid\mathcal{F}_{n-1}]=\mu$ for every $n$. If $(\lambda_n)$ is predictable with $\lambda_n\in\big[-\frac{1}{1-\mu},\frac{1}{\mu}\big]$, then
$$W_n=\prod_{k=1}^n\big(1+\lambda_k(X_k-\mu)\big)$$
is a nonnegative martingale with initial value $1$ under the null; hence it is an e-process, and $\mathbb{P}\big(\exists n:\ W_n\ge 1/\delta\big)\le\delta$.

**Theorem 11.11 (Always-valid p-values for A/B testing; Johari–Koomen–Pekelis–Walsh).** Let $X_1,X_2,\dots$ be i.i.d. $N(\mu,\sigma^2)$ with $\sigma^2$ known, let the null hypothesis be $\mu=\mu_0$, and $S_n=\sum_{i=1}^n X_i$. For $\rho>0$, let
$$W_n=\sqrt{\frac{\rho}{n\sigma^2+\rho}}\,\exp\left(\frac{(S_n-n\mu_0)^2}{2(n\sigma^2+\rho)}\right),\qquad p_n=\min\Big\{1,\ \frac{1}{\max_{0\le k\le n}W_k}\Big\}.$$
Then under the null, for every stopping time $\tau$ and $\delta\in(0,1)$, $\mathbb{P}(p_\tau\le\delta)\le\delta$; that is, $(p_n)$ is an always-valid p-value.
