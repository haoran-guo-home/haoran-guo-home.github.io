---
title: "B12 Asymptotic Optimality of Relaxation-Based Policies (fixed points and global attractors)"
series: "Stage 4: When Relaxations Are Tight in Large Systems (B11–B14)"
seriesOrder: 9
order: 2
date: 2026-11-30
---

## Core

**Theorem B12.1 (Lyapunov stability theorem).** Let $F(x^*)=0$. If there is a continuously differentiable $V$ with $V(x^*)=0$, $V(x)>0$ and $\nabla V(x)^\top F(x)<0$ for $x\ne x^*$, and $V(x)\to\infty$ as $|x|\to\infty$, then $x^*$ is a globally asymptotically stable equilibrium of $\dot x=F(x)$.

**Theorem B12.2 (LaSalle's invariance principle).** Let $\Omega$ be a positively invariant compact set of $\dot x=F(x)$, and let $V$ be continuously differentiable with $\nabla V^\top F\le 0$ on $\Omega$. Then every trajectory starting in $\Omega$ converges to the largest invariant set contained in $\{x\in\Omega:\ \nabla V(x)^\top F(x)=0\}$.

**Theorem B12.3 (Hartman–Grobman theorem).** Let $F$ be continuously differentiable, $F(x^*)=0$, and let $J=DF(x^*)$ have no eigenvalues with zero real part. Then near $x^*$ the flow of $\dot x=F(x)$ is topologically conjugate to the flow of $\dot y=Jy$. If all eigenvalues of $J$ have negative real parts, then $x^*$ is locally exponentially stable.

**Theorem B12.4 (Convergence of stationary distributions; Benaïm–Le Boudec).** In the setting of Theorem B11.1, let the state space be compact and $\Pi^N$ a stationary distribution of $X^N$. If $\dot x=F(x)$ has a globally asymptotically stable equilibrium $x^*$, then $\Pi^N$ converges weakly to $\delta_{x^*}$.

**Theorem B12.5 (Weber–Weiss theorem).** Let the $N$ arms of a restless bandit be identical and indexable, with active fraction $\alpha$; let $g^N$ be the long-run average reward per arm under the Whittle index policy, and $g^{\mathrm{LP}}$ the optimal value of the single-arm fluid LP (Definitions B10.3 and B10.5). If the fluid ODE under this policy has a globally asymptotically stable equilibrium, then $g^N\to g^{\mathrm{LP}}$; without this condition, there are counterexamples in which $g^N\not\to g^{\mathrm{LP}}$.

## Extensions

**Theorem B12.6 (Asymptotic pseudotrajectories; Benaïm–Hirsch).** Let $\Phi_s$ be the flow of $\dot x=F(x)$. A continuous function $z$ is an asymptotic pseudotrajectory if for every $T>0$, $\lim_{t\to\infty}\sup_{0\le s\le T}|z(t+s)-\Phi_s(z(t))|=0$. If $z$ is a bounded asymptotic pseudotrajectory and $\dot x=F(x)$ has a globally asymptotically stable equilibrium $x^*$, then $z(t)\to x^*$.

**Theorem B12.7 (Asymptotic optimality of LP-priority policies; Verloop).** In the setting of Theorem B12.5 (without requiring indexability), let $g^N$ be the long-run average reward per arm under an LP-priority policy. If the fluid ODE under this policy has a globally asymptotically stable equilibrium, then $g^N\to g^{\mathrm{LP}}$.

**Theorem B12.8 (Removing the global attractor assumption; Hong–Xie–Chen–Wang).** In the setting of Theorem B12.7, if the single-arm Markov chain under the optimal policy of the fluid LP is unichain and aperiodic, then there is a policy with $g^{\mathrm{LP}}-g^N=O(1/\sqrt{N})$.

**Theorem B12.9 (ODE method for stochastic approximation; Kushner–Yin; Borkar).** Let $\theta_{n+1}=\theta_n+\eta_n\big(F(\theta_n)+\varepsilon_{n+1}\big)$, where $F$ is Lipschitz, $\sum_n\eta_n=\infty$, $\sum_n\eta_n^2<\infty$, $(\varepsilon_n)$ is a martingale difference sequence with bounded conditional second moments, and $\sup_n|\theta_n|<\infty$ almost surely. If $\dot\theta=F(\theta)$ has a globally asymptotically stable equilibrium $\theta^*$, then $\theta_n\to\theta^*$ almost surely.

**Theorem B12.10 (Convergence of average-reward TD learning; Tsitsiklis–Van Roy).** Let a finite Markov chain be irreducible and aperiodic with transition matrix $P$, stationary distribution $\pi$, and one-step reward $f$; let the feature matrix $\Phi$ have linearly independent columns whose span does not contain the constant vector. Then the parameters of linear average-reward TD(0), with step sizes satisfying $\sum_n\eta_n=\infty$ and $\sum_n\eta_n^2<\infty$, converge almost surely to the unique solution of
$$\Phi\theta=\mathrm{Proj}_\pi\big(f-\pi(f)\mathbf{1}+P\Phi\theta\big),$$
where $\mathrm{Proj}_\pi$ is the orthogonal projection in $L^2(\pi)$ onto the column space of $\Phi$.

**Theorem B12.11 (The power of two choices; Vvedenskaya–Dobrushin–Karpelevich; Mitzenmacher).** Consider $N$ servers with exponential service times of mean $1$, customers arriving as a Poisson process with rate $\lambda N$ ($\lambda<1$), and each customer sampling two servers at random and joining the shorter queue. Then as $N\to\infty$, the stationary fraction of servers with queue length at least $k$ converges to $\lambda^{2^k-1}$.

**Theorem B12.12 (Dai's fluid stability theorem and the Rybko–Stolyar counterexample).** For an open multiclass queueing network, if its fluid model is stable (all fluid solutions reach $0$ in finite time), then the Markov process of the queueing network is positive Harris recurrent (Dai). There is a two-station network in which every station has load less than $1$ but which is unstable under some static priority policy (Rybko–Stolyar).
