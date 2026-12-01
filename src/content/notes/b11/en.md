---
title: "B11 Deterministic Approximation of Large Systems (mean-field limits, Kurtz's theorem)"
series: "Stage 4: When Relaxations Are Tight in Large Systems (B11–B14)"
seriesOrder: 9
order: 1
date: 2026-11-30
---

## Core

**Theorem B11.1 (Kurtz's theorem).** Let $L\subseteq\mathbb{R}^d$ be a finite set of jump vectors, and let $X^N$ be a continuous-time Markov chain that jumps from $x$ to $x+\ell/N$ at rate $Nq_\ell(x)$, where each $q_\ell$ is bounded and the drift $F(x)=\sum_{\ell\in L}\ell\,q_\ell(x)$ is Lipschitz. If $X^N(0)\to x_0$ in probability and $x(t)$ solves $\dot x=F(x)$, $x(0)=x_0$, then for every $T>0$,
$$\sup_{0\le t\le T}|X^N(t)-x(t)|\to 0\quad\text{in probability}.$$

**Lemma B11.2 (Grönwall's inequality).** Let $u$ be bounded and measurable on $[0,T]$, let $a,L\ge 0$, and suppose $u(t)\le a+L\int_0^tu(s)\,ds$. Then $u(t)\le a\,e^{Lt}$.

**Theorem B11.3 (Picard–Lindelöf theorem).** If $F$ is Lipschitz, then for every $x_0$, $\dot x=F(x)$ with $x(0)=x_0$ has a unique solution on $[0,\infty)$.

**Proposition B11.4 (Controlling the martingale part with a maximal inequality).** In the setting of Theorem B11.1, $X^N(t)=X^N(0)+\int_0^tF(X^N(s))\,ds+M^N(t)$, where $M^N$ is a martingale and
$$\mathbb{E}\sup_{0\le t\le T}|M^N(t)|^2\le \frac{4T}{N}\sup_x\sum_{\ell\in L}|\ell|^2q_\ell(x).$$

## Extensions

**Theorem B11.5 (Martingale problem approach; Ethier–Kurtz).** Let the Markov process $X^N$ have generator $\mathcal{A}_N$. A process $X$ solves the martingale problem for an operator $\mathcal{A}$ if $\varphi(X(t))-\int_0^t\mathcal{A}\varphi(X(s))\,ds$ is a martingale for every $\varphi$ in a function class $\mathcal{C}$. If $\{X^N\}$ is tight, $\sup_x|\mathcal{A}_N\varphi(x)-\mathcal{A}\varphi(x)|\to 0$ for every $\varphi\in\mathcal{C}$, $X^N(0)$ converges in distribution, and the martingale problem for $\mathcal{A}$ has a unique solution, then $X^N$ converges in distribution to that solution.

**Theorem B11.6 (Discrete-time mean-field models; Benaïm–Le Boudec).** Let $X^N_k$ be a discrete-time Markov chain, $\epsilon_N\to 0$, and
$$\mathbb{E}[X^N_{k+1}-X^N_k\mid X^N_k=x]=\epsilon_NF(x)+o(\epsilon_N),\qquad \mathbb{E}\big[|X^N_{k+1}-X^N_k|^2\mid X^N_k\big]=O(\epsilon_N^2),$$
uniformly in $x$, with $F$ Lipschitz. If $X^N_0\to x_0$, then for every $T>0$, $\sup_{0\le t\le T}\big|X^N_{\lfloor t/\epsilon_N\rfloor}-x(t)\big|\to 0$ in probability.

**Theorem B11.7 (Propagation of chaos; Sznitman).** Let $(Z^N_1,\dots,Z^N_N)$ be exchangeable and $\mu$ a probability measure. Then $\frac1N\sum_{i=1}^N\delta_{Z^N_i}$ converges in distribution to $\mu$ if and only if, for every fixed $k$, the distribution of $(Z^N_1,\dots,Z^N_k)$ converges weakly to $\mu^{\otimes k}$.

**Theorem B11.8 (Differential inclusions under discontinuous drift; Gast–Gaujal).** In the setting of Theorem B11.1, if $F$ is bounded but discontinuous, then the limit points of $X^N$ are almost surely solutions of the differential inclusion
$$\dot x\in\bigcap_{\delta>0}\overline{\mathrm{conv}}\,F\big(\{y:\ |y-x|<\delta\}\big),$$
where $\overline{\mathrm{conv}}$ denotes the closed convex hull.
