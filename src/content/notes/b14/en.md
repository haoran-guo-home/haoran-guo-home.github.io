---
title: "B14 Fluctuations beyond the Deterministic Approximation (diffusion approximations)"
series: "Stage 4: When Relaxations Are Tight in Large Systems (B11–B14)"
seriesOrder: 9
order: 4
date: 2026-11-30
---

## Core

**Theorem B14.1 (Kurtz's diffusion limit).** In the setting of Theorem B11.1, let $F$ and each $q_\ell$ be continuously differentiable, and let $G(x)=\sum_{\ell\in L}\ell\ell^\top q_\ell(x)$. If $\sqrt{N}(X^N(0)-x_0)\to U(0)$, then $\sqrt{N}\big(X^N(t)-x(t)\big)$ converges in distribution in $D[0,T]$ to the solution of
$$dU(t)=DF(x(t))\,U(t)\,dt+G(x(t))^{1/2}\,dB(t),$$
where $B$ is a $d$-dimensional standard Brownian motion.

**Theorem B14.2 (Continuous-time martingale functional CLT).** Let $M_N$ be $\mathbb{R}^d$-valued local martingales with $M_N(0)=0$ whose expected maximal jumps tend to $0$, and suppose that for every $t$ the predictable quadratic covariation $\langle M_N\rangle_t$ converges in probability to a continuous deterministic function $C(t)$. Then $M_N$ converges in distribution to a continuous Gaussian process with independent increments and covariance $C(t)$.

**Theorem B14.3 (Ornstein–Uhlenbeck processes and the Lyapunov equation).** Let $dU=JU\,dt+\Sigma^{1/2}dB$, where all eigenvalues of $J$ have negative real parts. Then $U$ has a unique stationary distribution $N(0,S)$, where $S$ is the unique solution of $JS+SJ^\top+\Sigma=0$.

**Theorem B14.4 (Linear noise approximation; van Kampen).** In the setting of Theorem B12.4, let all eigenvalues of $J=DF(x^*)$ have negative real parts, and let $G$ be as in Theorem B14.1. Then under $\Pi^N$, $\sqrt{N}(X^N-x^*)$ converges in distribution to $N(0,S)$, where $JS+SJ^\top+G(x^*)=0$.

## Extensions

**Theorem B14.5 (Skorokhod reflection map).** For $y\in D[0,\infty)$ with $y(0)\ge 0$, let $l(t)=\sup_{s\le t}(-y(s))^+$ and $z=y+l$. Then $(z,l)$ is the unique pair such that $z\ge 0$, $l$ is nondecreasing with $l(0)=0$, and $l$ increases only when $z=0$; the map $y\mapsto z$ is $2$-Lipschitz in the sup norm.

**Theorem B14.6 (Heavy-traffic diffusion approximations; Kingman; Iglehart–Whitt).** Consider a sequence of GI/G/1 queues whose increments (service time minus interarrival time) have mean $-\delta\to 0$ and variance converging to $\sigma^2$, with uniformly integrable squares. Then the stationary waiting time $W$ satisfies that $\frac{2\delta}{\sigma^2}W$ converges in distribution to an exponential distribution with parameter $1$ (Kingman). If $\delta=\theta/\sqrt{n}$, then $\big(W_{\lfloor nt\rfloor}/\sqrt{n}\big)_{t\ge 0}$ converges in distribution to the reflected Brownian motion obtained by applying the map of Theorem B14.5 to a Brownian motion with drift $-\theta$ and variance $\sigma^2$ (Iglehart–Whitt).

**Theorem B14.7 (Halfin–Whitt theorem).** Consider an M/M/$N$ queue with service rate $1$ and arrival rate $\lambda_N$ such that $\sqrt{N}(1-\lambda_N/N)\to\beta>0$. Then the stationary probability that a customer has to wait converges to $\big(1+\beta\Phi(\beta)/\phi(\beta)\big)^{-1}$, where $\phi$ and $\Phi$ are the standard normal density and distribution function.

**Theorem B14.8 (State-space collapse; Bramson; Williams).** For a multiclass queueing network, if the set of invariant states of the fluid model is uniformly attracting, then in heavy traffic the distance between the diffusion-scaled queue-length vector and this set tends to $0$ in probability (Bramson); if, in addition, the reflection matrix is completely-$\mathcal{S}$, then the diffusion-scaled workload process converges in distribution to a semimartingale reflecting Brownian motion (Williams).

**Theorem B14.9 (The drift method in heavy traffic; Eryilmaz–Srikant).** Consider a discrete-time single queue $q_{n+1}=(q_n+A_n-U_n)^+$, where the arrivals $A_n$ and services $U_n$ are bounded and i.i.d., $\epsilon=\mathbb{E}U_n-\mathbb{E}A_n>0$, and their variances converge to $\sigma_A^2$ and $\sigma_U^2$. Then the stationary queue length satisfies
$$\lim_{\epsilon\downarrow 0}\epsilon\,\mathbb{E}q=\frac{\sigma_A^2+\sigma_U^2}{2}.$$

**Theorem B14.10 (Stein's method for steady-state diffusion approximations; Braverman–Dai–Feng).** Consider an M/M/$N$ queue in the Halfin–Whitt regime, let $\tilde X^N$ be the stationary number of customers, centered and divided by $\sqrt{N}$, and let $Y$ follow the stationary distribution of the corresponding diffusion. Then there is a constant $C$ independent of $N$ such that for every $1$-Lipschitz function $\varphi$, $|\mathbb{E}\varphi(\tilde X^N)-\mathbb{E}\varphi(Y)|\le C/\sqrt{N}$.

**Theorem B14.11 (Refined mean-field approximation; Gast–Van Houdt).** Under the conditions of Theorem B13.8, there is a vector $\Delta$, depending only on the first and second derivatives of $F$ at $x^*$ and on $G(x^*)$, such that
$$\mathbb{E}_{\Pi^N}X^N=x^*+\frac{\Delta}{N}+o\Big(\frac1N\Big).$$
