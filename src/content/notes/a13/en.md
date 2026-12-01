---
title: "A13 Exact Scale of Fluctuations (martingale central limit theorems)"
series: "Stage 5: Whether the Bounds Are Tight, and the Exact Scale of Fluctuations (A12–A13)"
seriesOrder: 5
order: 2
date: 2026-11-30
---

## Core

**Theorem 13.1 (Lindeberg–Feller central limit theorem).** Let $\Rightarrow$ denote convergence in distribution. For each $n$, let $X_{n,1},\dots,X_{n,n}$ be independent with $\mathbb{E}X_{n,k}=0$ and $\sum_{k=1}^n\mathbb{E}X_{n,k}^2\to\sigma^2$. If for every $\varepsilon>0$,
$$\sum_{k=1}^n\mathbb{E}\big[X_{n,k}^2\,\mathbb{1}\{|X_{n,k}|>\varepsilon\}\big]\to 0,$$
then $\sum_{k=1}^n X_{n,k}\Rightarrow N(0,\sigma^2)$. If $\max_k\mathbb{E}X_{n,k}^2\to 0$, the Lindeberg condition above is also necessary.

**Theorem 13.2 (Martingale central limit theorem; Brown; McLeish; Hall–Heyde).** For each $n$, let $(\mathcal{F}_{n,k})_{0\le k\le n}$ be a filtration, and let $X_{n,k}$ be $\mathcal{F}_{n,k}$-measurable and square-integrable with $\mathbb{E}[X_{n,k}\mid\mathcal{F}_{n,k-1}]=0$. If
- (i) conditional variances converge: $\sum_{k=1}^n\mathbb{E}\big[X_{n,k}^2\mid\mathcal{F}_{n,k-1}\big]\to\sigma^2$ in probability;
- (ii) the conditional Lindeberg condition holds: for every $\varepsilon>0$, $\sum_{k=1}^n\mathbb{E}\big[X_{n,k}^2\,\mathbb{1}\{|X_{n,k}|>\varepsilon\}\mid\mathcal{F}_{n,k-1}\big]\to 0$ in probability,

then $\sum_{k=1}^n X_{n,k}\Rightarrow N(0,\sigma^2)$.

**Theorem 13.3 (Donsker's invariance principle).** A continuous process $(B_t)_{t\ge 0}$ is a standard Brownian motion if $B_0=0$, its increments are independent, and $B_t-B_s\sim N(0,t-s)$ for $s<t$. Let $X_1,X_2,\dots$ be i.i.d. with $\mathbb{E}X_1=0$ and $\mathbb{E}X_1^2=\sigma^2\in(0,\infty)$, and $S_n=\sum_{i=1}^n X_i$. Then in $D[0,1]$ (with the Skorokhod topology),
$$\Big(\frac{S_{\lfloor nt\rfloor}}{\sigma\sqrt{n}}\Big)_{t\in[0,1]}\Rightarrow (B_t)_{t\in[0,1]}.$$

**Theorem 13.4 (Martingale functional central limit theorem).** Let $X_{n,k}$ and $\mathcal{F}_{n,k}$ be as in Theorem 13.2, satisfy the conditional Lindeberg condition, and suppose that for every $t\in[0,1]$,
$$\sum_{k=1}^{\lfloor nt\rfloor}\mathbb{E}\big[X_{n,k}^2\mid\mathcal{F}_{n,k-1}\big]\to\sigma^2 t\quad\text{in probability}.$$
Then in $D[0,1]$, $\big(\sum_{k=1}^{\lfloor nt\rfloor}X_{n,k}\big)_{t\in[0,1]}\Rightarrow(\sigma B_t)_{t\in[0,1]}$.

## Extensions

**Theorem 13.5 (Berry–Esseen theorem).** Let $X_1,X_2,\dots$ be i.i.d. with $\mathbb{E}X_1=0$, $\mathbb{E}X_1^2=\sigma^2>0$, and $\mathbb{E}|X_1|^3<\infty$; let $S_n=\sum_{i=1}^n X_i$ and let $\Phi$ be the standard normal distribution function. Then there is an absolute constant $C$ such that
$$\sup_{x\in\mathbb{R}}\Big|\mathbb{P}\Big(\frac{S_n}{\sigma\sqrt{n}}\le x\Big)-\Phi(x)\Big|\le \frac{C\,\mathbb{E}|X_1|^3}{\sigma^3\sqrt{n}}.$$

**Theorem 13.6 (Slutsky's theorem, the Cramér–Wold device, and the continuous mapping theorem).**
- (i) Slutsky: if $Z_n\Rightarrow Z$ and $Y_n\to a$ in probability for a constant $a$, then $Z_n+Y_n\Rightarrow Z+a$ and $Y_nZ_n\Rightarrow aZ$.
- (ii) Cramér–Wold: for random vectors in $\mathbb{R}^d$, $Z_n\Rightarrow Z$ if and only if $\langle w,Z_n\rangle\Rightarrow\langle w,Z\rangle$ for every $w\in\mathbb{R}^d$.
- (iii) Continuous mapping: if $Z_n\Rightarrow Z$ in a metric space, $g$ is measurable, and $Z$ lies in the set of continuity points of $g$ with probability $1$, then $g(Z_n)\Rightarrow g(Z)$.

**Theorem 13.7 (Prohorov's theorem).** On a complete separable metric space, a sequence of probability measures $(Q_n)$ is tight if for every $\varepsilon>0$ there is a compact set $K$ with $\inf_n Q_n(K)\ge 1-\varepsilon$. Then $(Q_n)$ is tight if and only if every subsequence has a weakly convergent further subsequence.

**Theorem 13.8 (Bahadur–Rao exact asymptotics).** Let $X_1,X_2,\dots$ be i.i.d. and non-lattice, $S_n=\sum_{i=1}^n X_i$, $\psi(\lambda)=\log\mathbb{E}e^{\lambda X_1}$, and $\psi^*(x)=\sup_{\lambda}\{\lambda x-\psi(\lambda)\}$. Let $x>\mathbb{E}X_1$, and suppose there is $\lambda>0$ in the interior of $\{\psi<\infty\}$ with $\psi'(\lambda)=x$. Then
$$\mathbb{P}(S_n\ge nx)=\frac{1+o(1)}{\lambda\sqrt{2\pi n\,\psi''(\lambda)}}\,e^{-n\psi^*(x)}.$$

**Theorem 13.9 (Skorokhod embedding and Strassen's invariance principle).**
- (i) Let $\mathbb{E}X=0$, $\mathbb{E}X^2=\sigma^2<\infty$, and let $(B_t)$ be a standard Brownian motion. Then there is a stopping time $\tau$ for $(B_t)$ such that $B_\tau$ has the same distribution as $X$ and $\mathbb{E}\tau=\sigma^2$.
- (ii) Let $X_1,X_2,\dots$ be i.i.d. with $\mathbb{E}X_1=0$ and $\mathbb{E}X_1^2=\sigma^2<\infty$, and $S_n=\sum_{i=1}^n X_i$. Then a copy of $(S_n)$ and a standard Brownian motion $(B_t)$ can be constructed on a common probability space such that
$$S_n-\sigma B_n=o\big(\sqrt{n\log\log n}\big)\quad\text{almost surely}.$$

**Theorem 13.10 (KMT strong approximation; Komlós–Major–Tusnády).** Let $X_1,X_2,\dots$ be i.i.d. with $\mathbb{E}X_1=0$ and $\mathbb{E}X_1^2=\sigma^2$, let $\mathbb{E}e^{\lambda X_1}$ be finite in a neighborhood of $0$, and $S_n=\sum_{i=1}^n X_i$. Then a copy of $(S_n)$ and a standard Brownian motion $(B_t)$ can be constructed on a common probability space such that
$$\max_{1\le k\le n}|S_k-\sigma B_k|=O(\log n)\quad\text{almost surely}.$$

**Theorem 13.11 (Girsanov's theorem).** Let $(B_t)_{t\in[0,1]}$ be a standard Brownian motion and $\lambda\in\mathbb{R}$. Define the probability measure $\mathbb{Q}$ by
$$\frac{d\mathbb{Q}}{d\mathbb{P}}=e^{\lambda B_1-\lambda^2/2}.$$
Then $(B_t-\lambda t)_{t\in[0,1]}$ is a standard Brownian motion under $\mathbb{Q}$.
