---
title: "Stage 3: Adding Resource Constraints (B8–B10)"
series: "Main Line B: Stability and Control of Markov Systems"
order: 3
date: 2026-11-30
---

## B8 Decisions under Average Constraints (constrained MDPs)

### Core

**Definition B8.1 (Constrained MDPs and occupation measures).** Let a finite MDP be unichain, with reward $r(x,a)$, transition probabilities $P(y\mid x,a)$, cost vector $d(x,a)\in\mathbb{R}^m$, and bound $D\in\mathbb{R}^m$. The constrained MDP maximizes the average reward over policies whose average cost does not exceed $D$. Let $\langle r,\nu\rangle=\sum_{x,a}r(x,a)\nu(x,a)$, and let the set of occupation measures be
$$\mathcal{N}=\Big\{\nu\ge 0:\ \sum_{x,a}\nu(x,a)=1,\ \sum_a\nu(y,a)=\sum_{x,a}\nu(x,a)P(y\mid x,a),\ \forall y\Big\}.$$

**Theorem B8.2 (Optimality of stationary randomized policies; Altman).** If the constrained MDP is feasible and $\nu^*$ is an optimal solution of the linear program $\max\{\langle r,\nu\rangle:\ \nu\in\mathcal{N},\ \langle d,\nu\rangle\le D\}$, then the stationary randomized policy $\pi^*(a\mid x)=\nu^*(x,a)/\sum_{a'}\nu^*(x,a')$ is optimal.

**Theorem B8.3 (Bound on the number of randomized states).** If the constrained MDP is feasible, then there is an optimal stationary policy that randomizes in at most $m$ states.

**Theorem B8.4 (Lagrangian duality and saddle points).** Let $g_r^\pi$ and $g_d^\pi$ be the average reward and the average cost vector of a stationary randomized policy $\pi$. If some policy satisfies $g_d^\pi<D$, then
$$\max_\pi\min_{\lambda\ge 0}\big\{g_r^\pi-\lambda^\top(g_d^\pi-D)\big\}=\min_{\lambda\ge 0}\max_\pi\big\{g_r^\pi-\lambda^\top(g_d^\pi-D)\big\},$$
and there is a saddle point $(\pi^*,\lambda^*)$ in which $\pi^*$ is an optimal policy for the constrained MDP.

**Theorem B8.5 (Beutler–Ross theorem).** Let $m=1$, and suppose some policy satisfies $g_d^\pi<D$. Then there is an optimal policy that is a randomized mixture of two stationary deterministic policies differing in at most one state.

### Extensions

**Theorem B8.6 (Carathéodory's theorem).** Every point in the convex hull of a set $\Gamma\subseteq\mathbb{R}^d$ is a convex combination of at most $d+1$ points of $\Gamma$.

**Theorem B8.7 (Sion's minimax theorem).** Let $\mathcal{U}$ be a compact convex set and $\mathcal{V}$ a convex set, and let $\ell(u,v)$ be upper semicontinuous and quasi-concave in $u$ and lower semicontinuous and quasi-convex in $v$. Then
$$\max_{u\in\mathcal{U}}\inf_{v\in\mathcal{V}}\ell(u,v)=\inf_{v\in\mathcal{V}}\max_{u\in\mathcal{U}}\ell(u,v).$$

## B9 Many Subsystems Sharing Resources (weakly coupled DPs and restless bandits)

### Core

**Definition B9.1 (Weakly coupled DPs and restless bandits; Whittle).** Consider $N$ subsystems. Subsystem $k$ chooses action $a_k$ in state $x_k$, earns reward $r_k(x_k,a_k)$, and transitions independently according to $P_k(\cdot\mid x_k,a_k)$; the subsystems are coupled only through the per-period linking constraint $\sum_{k=1}^Nd_k(x_k,a_k)\le D$, where $d_k,D\in\mathbb{R}^m$. This is called a weakly coupled DP. If $a_k\in\{0,1\}$ and the linking constraint is $\sum_{k=1}^Na_k=M$, it is called a restless bandit, and $a_k=1$ is called active.

**Theorem B9.2 (Gittins index theorem).** In a restless bandit with $M=1$, suppose passive arms do not change state and earn no reward, and the objective is the expected total discounted reward with discount factor $\beta\in(0,1)$. Define
$$G_k(x)=\sup_{\tau\ge 1}\frac{\mathbb{E}_x\sum_{t=0}^{\tau-1}\beta^tr_k(X_t,1)}{\mathbb{E}_x\sum_{t=0}^{\tau-1}\beta^t},$$
where $X_t$ is the state of arm $k$ when it is always active and $\tau$ ranges over stopping times. Then activating in each period the arm with the largest $G_k(x_k)$ is optimal.

**Theorem B9.3 (Papadimitriou–Tsitsiklis theorem).** Deciding whether the optimal average reward of a restless bandit exceeds a given threshold is PSPACE-hard.

### Extensions

**Theorem B9.4 (Retirement formulation of the Gittins index; Whittle).** In the setting of Theorem B9.2, for a single arm $k$, let $R_k(x)$ be the smallest $R$ such that, in the problem of either continuing to play or retiring permanently with a lump-sum reward $R$, retiring immediately in state $x$ is optimal. Then $G_k(x)=(1-\beta)R_k(x)$.

**Theorem B9.5 (Klimov's model).** In a multiclass M/G/1 queue, a class $i$ customer becomes a class $j$ customer with probability $p_{ij}$ upon service completion or leaves the system, and incurs holding cost $c_i$ per unit time. Then, among non-preemptive, non-idling policies, giving priority according to class indices computed by Klimov's algorithm minimizes the long-run average holding cost.

## B10 Upper Bounds and Policies from Relaxations (Lagrangian and fluid relaxations)

### Core

**Theorem B10.1 (Weak duality upper bound of the Lagrangian relaxation).** In the weakly coupled DP of Definition B9.1, let $g^*$ be the optimal average reward; for $\lambda\ge 0$, let $g_k(\lambda)$ be the optimal average reward of subsystem $k$ with reward $r_k-\lambda^\top d_k$ and no linking constraint. Then
$$g^*\le \lambda^\top D+\sum_{k=1}^Ng_k(\lambda).$$

**Theorem B10.2 (The Lagrangian dual equals the fluid LP).** In the setting of Theorem B10.1, let each subsystem be finite and unichain, and let $\mathcal{N}_k$ be the set of occupation measures of subsystem $k$ (Definition B8.1). Then
$$\min_{\lambda\ge 0}\Big\{\lambda^\top D+\sum_{k=1}^Ng_k(\lambda)\Big\}=\max\Big\{\sum_{k=1}^N\langle r_k,\nu_k\rangle:\ \nu_k\in\mathcal{N}_k,\ \sum_{k=1}^N\langle d_k,\nu_k\rangle\le D\Big\}.$$

**Definition B10.3 (Indexability and the Whittle index).** For a single arm of a restless bandit, consider the single-arm problem in which a subsidy $\lambda$ is earned whenever the arm is passive, and let $\mathcal{P}(\lambda)$ be the set of states in which being passive is optimal. If $\mathcal{P}(\lambda)$ increases monotonically from the empty set to the whole state space as $\lambda$ increases, the arm is called indexable, and $W(x)=\inf\{\lambda:\ x\in\mathcal{P}(\lambda)\}$ is called its Whittle index. The Whittle index policy activates in each period the $M$ arms with the largest $W(x_k)$.

**Theorem B10.4 (Optimal threshold policies imply indexability).** Let the state space of a single arm be totally ordered, and suppose that for every $\lambda$ there is an optimal threshold policy (active when the state exceeds a threshold $\theta(\lambda)$), with $\theta(\lambda)$ nondecreasing in $\lambda$. Then the arm is indexable.

**Definition B10.5 (Fluid LP and LP-priority policies; Verloop; Gast–Gaujal–Yan).** Let the $N$ arms of a restless bandit be identical, with active fraction $\alpha=M/N$. The single-arm fluid LP is
$$g^{\mathrm{LP}}=\max\Big\{\langle r,\nu\rangle:\ \nu\in\mathcal{N},\ \sum_x\nu(x,1)=\alpha\Big\},$$
where $\mathcal{N}$ is the set of single-arm occupation measures (as in Definition B8.1), and let $\nu^*$ be an optimal solution. Order the states so that states with $\nu^*(x,0)=0$ come first and states with $\nu^*(x,1)=0$ come last. A policy that, in each period, assigns the $M$ active slots to arms in states that come earliest in this order is called an LP-priority policy.

### Extensions

**Theorem B10.6 (Partial conservation law criterion; Niño-Mora).** If a single arm satisfies the partial conservation law (PCL) conditions, then it is indexable, and its Whittle index can be computed by the adaptive-greedy algorithm.

**Theorem B10.7 (Achievable regions and conservation laws; Bertsimas–Niño-Mora).** If the performance vector of a multiclass queueing system satisfies strong conservation laws, then its achievable region is an extended polymatroid; the optimum of any linear objective over this region is attained by a priority policy, which can be computed by the adaptive-greedy algorithm.

**Theorem B10.8 (Comparison of Lagrangian and ALP relaxations; Adelman–Mersereau).** In a discounted weakly coupled DP, let $V^*$ be the optimal value, $V^{\mathrm{LR}}$ the upper bound from the Lagrangian relaxation, and $V^{\mathrm{ALP}}$ the upper bound from the approximate LP with separable basis functions. Then $V^*\le V^{\mathrm{ALP}}\le V^{\mathrm{LR}}$.

**Theorem B10.9 (Information relaxation duality; Brown–Smith–Sun).** Consider a finite-horizon problem driven by independent exogenous noise $\xi_1,\dots,\xi_T$, with optimal value $V_0(x)$. If a penalty $z_t$ depends on $(X_t,A_t,X_{t+1})$ and satisfies $\mathbb{E}[z_t\mid X_t,A_t]=0$, then
$$V_0(x)\le \mathbb{E}_x\Big[\max_{a_0,\dots,a_{T-1}}\sum_{t=0}^{T-1}\big(r_t(X_t,a_t)-z_t\big)+r_T(X_T)\Big],$$
where the inner maximization is carried out with $\xi_1,\dots,\xi_T$ known. Equality holds for $z_t=V_{t+1}(X_{t+1})-\mathbb{E}[V_{t+1}(X_{t+1})\mid X_t,A_t]$.

**Theorem B10.10 (Deterministic LP upper bound and bid prices in network revenue management; Gallego–van Ryzin; Talluri–van Ryzin).** Let the resource capacity vector be $D$, and let product $j$ have fare $r_j$, resource consumption vector $d_j$, and total demand $\Lambda_j$. Then the optimal expected revenue is at most
$$\max_y\Big\{\sum_jr_jy_j:\ \sum_jd_jy_j\le D,\ 0\le y_j\le\mathbb{E}\Lambda_j\Big\}.$$
Let $\lambda^*$ be an optimal dual solution for the capacity constraints. The bid-price policy accepts a request for product $j$ when the remaining capacity suffices and $r_j\ge\lambda^{*\top}d_j$.
