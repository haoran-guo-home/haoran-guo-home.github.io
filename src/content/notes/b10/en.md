---
title: "B10 Upper Bounds and Policies from Relaxations (Lagrangian and fluid relaxations)"
series: "Stage 3: Adding Resource Constraints (B8–B10)"
seriesOrder: 8
order: 3
date: 2026-11-30
---

## Core

**Theorem B10.1 (Weak duality upper bound of the Lagrangian relaxation).** In the weakly coupled DP of Definition B9.1, let $g^*$ be the optimal average reward; for $\lambda\ge 0$, let $g_k(\lambda)$ be the optimal average reward of subsystem $k$ with reward $r_k-\lambda^\top d_k$ and no linking constraint. Then
$$g^*\le \lambda^\top D+\sum_{k=1}^Ng_k(\lambda).$$

**Theorem B10.2 (The Lagrangian dual equals the fluid LP).** In the setting of Theorem B10.1, let each subsystem be finite and unichain, and let $\mathcal{N}_k$ be the set of occupation measures of subsystem $k$ (Definition B8.1). Then
$$\min_{\lambda\ge 0}\Big\{\lambda^\top D+\sum_{k=1}^Ng_k(\lambda)\Big\}=\max\Big\{\sum_{k=1}^N\langle r_k,\nu_k\rangle:\ \nu_k\in\mathcal{N}_k,\ \sum_{k=1}^N\langle d_k,\nu_k\rangle\le D\Big\}.$$

**Definition B10.3 (Indexability and the Whittle index).** For a single arm of a restless bandit, consider the single-arm problem in which a subsidy $\lambda$ is earned whenever the arm is passive, and let $\mathcal{P}(\lambda)$ be the set of states in which being passive is optimal. If $\mathcal{P}(\lambda)$ increases monotonically from the empty set to the whole state space as $\lambda$ increases, the arm is called indexable, and $W(x)=\inf\{\lambda:\ x\in\mathcal{P}(\lambda)\}$ is called its Whittle index. The Whittle index policy activates in each period the $M$ arms with the largest $W(x_k)$.

**Theorem B10.4 (Optimal threshold policies imply indexability).** Let the state space of a single arm be totally ordered, and suppose that for every $\lambda$ there is an optimal threshold policy (active when the state exceeds a threshold $\theta(\lambda)$), with $\theta(\lambda)$ nondecreasing in $\lambda$. Then the arm is indexable.

**Definition B10.5 (Fluid LP and LP-priority policies; Verloop; Gast–Gaujal–Yan).** Let the $N$ arms of a restless bandit be identical, with active fraction $\alpha=M/N$. The single-arm fluid LP is
$$g^{\mathrm{LP}}=\max\Big\{\langle r,\nu\rangle:\ \nu\in\mathcal{N},\ \sum_x\nu(x,1)=\alpha\Big\},$$
where $\mathcal{N}$ is the set of single-arm occupation measures (as in Definition B8.1), and let $\nu^*$ be an optimal solution. Order the states so that states with $\nu^*(x,0)=0$ come first and states with $\nu^*(x,1)=0$ come last. A policy that, in each period, assigns the $M$ active slots to arms in states that come earliest in this order is called an LP-priority policy.

## Extensions

**Theorem B10.6 (Partial conservation law criterion; Niño-Mora).** If a single arm satisfies the partial conservation law (PCL) conditions, then it is indexable, and its Whittle index can be computed by the adaptive-greedy algorithm.

**Theorem B10.7 (Achievable regions and conservation laws; Bertsimas–Niño-Mora).** If the performance vector of a multiclass queueing system satisfies strong conservation laws, then its achievable region is an extended polymatroid; the optimum of any linear objective over this region is attained by a priority policy, which can be computed by the adaptive-greedy algorithm.

**Theorem B10.8 (Comparison of Lagrangian and ALP relaxations; Adelman–Mersereau).** In a discounted weakly coupled DP, let $V^*$ be the optimal value, $V^{\mathrm{LR}}$ the upper bound from the Lagrangian relaxation, and $V^{\mathrm{ALP}}$ the upper bound from the approximate LP with separable basis functions. Then $V^*\le V^{\mathrm{ALP}}\le V^{\mathrm{LR}}$.

**Theorem B10.9 (Information relaxation duality; Brown–Smith–Sun).** Consider a finite-horizon problem driven by independent exogenous noise $\xi_1,\dots,\xi_T$, with optimal value $V_0(x)$. If a penalty $z_t$ depends on $(X_t,A_t,X_{t+1})$ and satisfies $\mathbb{E}[z_t\mid X_t,A_t]=0$, then
$$V_0(x)\le \mathbb{E}_x\Big[\max_{a_0,\dots,a_{T-1}}\sum_{t=0}^{T-1}\big(r_t(X_t,a_t)-z_t\big)+r_T(X_T)\Big],$$
where the inner maximization is carried out with $\xi_1,\dots,\xi_T$ known. Equality holds for $z_t=V_{t+1}(X_{t+1})-\mathbb{E}[V_{t+1}(X_{t+1})\mid X_t,A_t]$.

**Theorem B10.10 (Deterministic LP upper bound and bid prices in network revenue management; Gallego–van Ryzin; Talluri–van Ryzin).** Let the resource capacity vector be $D$, and let product $j$ have fare $r_j$, resource consumption vector $d_j$, and total demand $\Lambda_j$. Then the optimal expected revenue is at most
$$\max_y\Big\{\sum_jr_jy_j:\ \sum_jd_jy_j\le D,\ 0\le y_j\le\mathbb{E}\Lambda_j\Big\}.$$
Let $\lambda^*$ be an optimal dual solution for the capacity constraints. The bid-price policy accepts a request for product $j$ when the remaining capacity suffices and $r_j\ge\lambda^{*\top}d_j$.
