---
title: "A6 Fairness at Random Stopping Times (stopping times and the optional stopping theorem)"
series: "Stage 2: What Structure Remains When Increments Depend on the Past (A4–A6)"
seriesOrder: 2
order: 3
date: 2026-11-30
---

## Core

**Definition 6.1 (Stopping times and $\mathcal{F}_\tau$).** Let $(\mathcal{F}_n)_{n\ge 0}$ be a filtration. A random variable $\tau$ with values in $\{0,1,2,\dots\}\cup\{\infty\}$ is a stopping time if $\{\tau\le n\}\in\mathcal{F}_n$ for every $n$. Define
$$\mathcal{F}_\tau=\big\{G\in\mathcal{F}:\ G\cap\{\tau\le n\}\in\mathcal{F}_n,\ \forall n\big\}.$$

**Theorem 6.2 (Stopped processes).** Let $(X_n)$ be a martingale and $\tau$ a stopping time. Then $(X_{n\wedge\tau})_{n\ge 0}$ is a martingale.

**Definition 6.3 (Uniform integrability).** A sequence of random variables $(X_n)$ is uniformly integrable if
$$\lim_{K\to\infty}\ \sup_n\ \mathbb{E}\big[|X_n|\,\mathbb{1}\{|X_n|>K\}\big]=0.$$

**Theorem 6.4 (Optional stopping theorem).** Let $(X_n)$ be a martingale and $\tau$ a stopping time. If any one of the following conditions holds, then $\mathbb{E}X_\tau=\mathbb{E}X_0$:
- (i) $\tau$ is bounded;
- (ii) $\mathbb{E}\tau<\infty$ and the increments $|X_n-X_{n-1}|$ are uniformly bounded;
- (iii) $\tau<\infty$ almost surely and $(X_{n\wedge\tau})_{n\ge 0}$ is uniformly integrable.

**Theorem 6.5 (Wald's identities).** Let $X_1,X_2,\dots$ be i.i.d. and integrable, $S_n=\sum_{i=1}^n X_i$, $\mathcal{F}_n=\sigma(X_1,\dots,X_n)$, and $\tau$ a stopping time with $\mathbb{E}\tau<\infty$. Then
- (i) $\mathbb{E}S_\tau=\mathbb{E}\tau\cdot\mathbb{E}X_1$;
- (ii) if moreover $\mathbb{E}X_1=0$ and $\mathbb{E}X_1^2<\infty$, then $\mathbb{E}S_\tau^2=\mathbb{E}\tau\cdot\mathbb{E}X_1^2$.

## Extensions

**Theorem 6.6 (Doob's optional sampling theorem).** Let $(X_n)$ be a martingale and $\tau_1\le\tau_2$ bounded stopping times. Then
$$\mathbb{E}[X_{\tau_2}\mid\mathcal{F}_{\tau_1}]=X_{\tau_1}.$$

**Theorem 6.7 (Wald's fundamental identity).** Let $X_1,X_2,\dots$, $S_n$, and $\mathcal{F}_n$ be as in Theorem 6.5, and $\psi(\lambda)=\log\mathbb{E}e^{\lambda X_1}<\infty$. If the stopping time $\tau$ is almost surely finite and $\big(e^{\lambda S_{n\wedge\tau}-(n\wedge\tau)\psi(\lambda)}\big)_{n\ge 0}$ is uniformly integrable, then
$$\mathbb{E}\,e^{\lambda S_\tau-\tau\psi(\lambda)}=1.$$

**Theorem 6.8 (de la Vallée-Poussin criterion).** A sequence of random variables $(X_n)$ is uniformly integrable if and only if there is a nondecreasing function $g:[0,\infty)\to[0,\infty)$ such that $\lim_{x\to\infty}g(x)/x=\infty$ and $\sup_n\mathbb{E}\,g(|X_n|)<\infty$.

**Theorem 6.9 (Vitali convergence theorem).** Let each $X_n$ be integrable and $X_n\to X$ in probability. Then $X$ is integrable and $\mathbb{E}|X_n-X|\to 0$ if and only if $(X_n)$ is uniformly integrable.
