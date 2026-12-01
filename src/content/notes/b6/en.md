---
title: "B6 Optimal Decisions under Long-Run Average Reward (average-reward MDPs)"
series: "Stability and Control of Markov Systems"
seriesOrder: 2
order: 6
date: 2026-11-30
---

## Core

**Theorem B6.1 (Banach fixed-point theorem and the discounted optimality equation).** Let the state set $\mathcal{X}$ and the action sets $\mathcal{A}(x)$ be finite, with stationary reward $r(x,a)$, transition probabilities $P(y\mid x,a)$, and discount factor $\beta\in(0,1)$.
- (i) Banach fixed-point theorem: a contraction with modulus $\beta<1$ on a complete metric space has a unique fixed point, and iterates from any starting point converge to it at rate $\beta^n$.
- (ii) The operator $(\mathcal{T}V)(x)=\max_{a}\big\{r(x,a)+\beta\sum_yP(y\mid x,a)V(y)\big\}$ is a contraction with modulus $\beta$ in the sup norm; its fixed point $V_\beta$ is the optimal discounted value function, and the stationary deterministic policy that chooses maximizing actions is optimal.

**Theorem B6.2 (Vanishing discount approach).** For the finite MDP of Theorem B6.1, let the optimal average reward be
$$g^*(x)=\sup_\pi\liminf_{n\to\infty}\frac1n\mathbb{E}^\pi_x\sum_{t=0}^{n-1}r(X_t,A_t).$$
Then for every $x$, $\lim_{\beta\uparrow 1}(1-\beta)V_\beta(x)=g^*(x)$.

**Theorem B6.3 (Verification theorem for the average-reward optimality equation).** In a finite MDP, if a constant $g$ and a function $h:\mathcal{X}\to\mathbb{R}$ satisfy
$$g+h(x)=\max_{a\in\mathcal{A}(x)}\Big\{r(x,a)+\sum_yP(y\mid x,a)h(y)\Big\},\qquad x\in\mathcal{X},$$
then $g^*(x)=g$ for every $x$, and the stationary deterministic policy that chooses maximizing actions above is average-reward optimal.

**Theorem B6.4 (Optimality equation for unichain MDPs).** A finite MDP is unichain if the Markov chain induced by every stationary deterministic policy has a single recurrent class (plus possibly transient states). In a unichain MDP, the average-reward optimality equation of Theorem B6.3 has a solution, and hence the optimal average reward does not depend on the initial state.

**Theorem B6.5 (Convergence of policy iteration and relative value iteration).** Let the finite MDP be unichain.
- (i) Policy iteration, which alternates between solving for $(g,h)$ of the current policy and updating the policy by $\max_a\{r(x,a)+\sum_yP(y\mid x,a)h(y)\}$, terminates in finitely many steps at an average-reward optimal policy.
- (ii) Relative value iteration: fix a state $z$, let $(\mathcal{T}h)(x)=\max_a\{r(x,a)+\sum_yP(y\mid x,a)h(y)\}$, and $h_{n+1}=\mathcal{T}h_n-(\mathcal{T}h_n)(z)$. If the Markov chains induced by all stationary deterministic policies are aperiodic, then $h_n$ converges to a solution $h$ of the optimality equation and $(\mathcal{T}h_n)(z)\to g^*$.

## Extensions

**Theorem B6.6 (Blackwell optimality and Laurent expansions).** For the finite MDP of Theorem B6.1, let $V_\beta^\pi$ and $g^\pi$ be the discounted value and the average reward of a stationary policy $\pi$.
- (i) The limit $h^\pi=\lim_{\beta\uparrow 1}\big(V_\beta^\pi-\frac{g^\pi}{1-\beta}\big)$ exists (it is called the bias of $\pi$).
- (ii) There are a stationary deterministic policy $\pi^*$ and $\beta_0<1$ such that $\pi^*$ is discount-optimal for every $\beta\in(\beta_0,1)$.

**Theorem B6.7 (Average-reward optimality inequality; Sennott).** Let the state set be countable and the action sets finite, with $r\le 0$. Suppose there are a state $z$, a constant $N\ge 0$, and a function $M\ge 0$ such that for every $\beta\in(0,1)$ and $x$, $V_\beta(x)>-\infty$,
$$-M(x)\le V_\beta(x)-V_\beta(z)\le N,$$
and $\sum_yP(y\mid x,a)M(y)<\infty$. Then there are a constant $g$ and a function $h$ with $-M\le h\le N$ such that
$$g+h(x)\le\max_{a\in\mathcal{A}(x)}\Big\{r(x,a)+\sum_yP(y\mid x,a)h(y)\Big\},$$
the stationary policy choosing maximizing actions on the right is average-reward optimal, and the optimal average reward is $g$.

**Theorem B6.8 (Hardy–Littlewood Tauberian theorem).** Let $a_n\ge 0$. If $(1-\beta)\sum_{n\ge 0}\beta^na_n\to L$ as $\beta\uparrow 1$, then $\frac1n\sum_{k=0}^{n-1}a_k\to L$.

**Theorem B6.9 (Lippman's uniformization).** Consider a continuous-time MDP with finitely many states and actions, transition rate $q(y\mid x,a)$ from $x$ to $y\ne x$ under action $a$, total rate $q(x,a)=\sum_{y\ne x}q(y\mid x,a)\le\Lambda$, reward rate $r(x,a)$, and discount rate $\alpha>0$. Define a discrete-time MDP with transition probabilities $\tilde P(y\mid x,a)=q(y\mid x,a)/\Lambda$ for $y\ne x$ and $\tilde P(x\mid x,a)=1-q(x,a)/\Lambda$, one-period reward $r(x,a)/(\alpha+\Lambda)$, and discount factor $\Lambda/(\alpha+\Lambda)$. Then the two problems have the same optimal value function and the same optimal stationary policies.

**Theorem B6.10 (Optimality of threshold policies in queueing admission control; Naor; Stidham).** Consider an M/M/1 queue with arrival rate $\lambda$ and service rate $\mu$; each served customer yields a reward $R$, each customer in the system incurs holding cost $c$ per unit time, and the system decides whether to admit an arriving customer based on the current number in system.
- (i) The policy that maximizes the long-run average net reward is a threshold policy: admit when the number in system is below some $n^*$, and reject otherwise.
- (ii) Self-interested customers join when the number in system is below $n_e=\lfloor R\mu/c\rfloor$, and $n^*\le n_e$.
