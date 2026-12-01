---
title: "B7 Linear Programming Formulations of Decision Problems (occupation measure LP)"
series: "Stability and Control of Markov Systems"
seriesOrder: 2
order: 7
date: 2026-11-30
---

## Core

**Theorem B7.1 (Characterization of occupation measures).** Let the finite MDP be unichain. Let $\mathcal{N}$ be the set of $\nu\ge 0$ satisfying
$$\sum_{x,a}\nu(x,a)=1,\qquad \sum_a\nu(y,a)=\sum_{x,a}\nu(x,a)P(y\mid x,a),\quad y\in\mathcal{X}.$$
- (i) For every stationary randomized policy $\pi$, its long-run state–action frequency $\nu_\pi(x,a)=\lim_n\frac1n\sum_{t=0}^{n-1}\mathbb{P}^\pi(X_t=x,A_t=a)$ belongs to $\mathcal{N}$, and the average reward of $\pi$ equals $\sum_{x,a}r(x,a)\nu_\pi(x,a)$.
- (ii) Conversely, for every $\nu\in\mathcal{N}$, let $\pi(a\mid x)=\nu(x,a)/\sum_{a'}\nu(x,a')$ (arbitrary when the denominator is zero); then $\nu_\pi=\nu$.

**Theorem B7.2 (Sufficiency of stationary policies; Derman).** In a finite MDP there is a stationary deterministic policy that is average-reward optimal among all (history-dependent, randomized) policies.

**Theorem B7.3 (LP strong duality and complementary slackness).** Let the finite MDP be unichain and $\mathcal{N}$ be as in Theorem B7.1. The primal and dual problems
$$\max_{\nu\in\mathcal{N}}\sum_{x,a}r(x,a)\nu(x,a),\qquad \min_{g,h}\Big\{g:\ g+h(x)\ge r(x,a)+\sum_yP(y\mid x,a)h(y),\ \forall(x,a)\Big\}$$
have equal optimal values, both equal to the optimal average reward $g^*$. If $\nu^*$ and $(g^*,h^*)$ are optimal solutions, then the dual constraint at $(x,a)$ is tight whenever $\nu^*(x,a)>0$.

**Theorem B7.4 (Basic feasible solutions correspond to deterministic policies).** In the setting of Theorem B7.1, $\nu$ is a basic feasible solution of $\mathcal{N}$ if and only if there is a stationary deterministic policy $\pi$ with $\nu=\nu_\pi$.

## Extensions

**Theorem B7.5 (LP formulation of discounted MDPs; d'Epenoux).** Consider a discounted MDP with finitely many states and actions, reward $r(x,a)$, transition probabilities $P(y\mid x,a)$, discount factor $\beta\in(0,1)$, and optimal value function $V_\beta$; let $w(x)>0$. Then $V_\beta$ is the unique optimal solution of the linear program
$$\min_V\Big\{\sum_xw(x)V(x):\ V(x)\ge r(x,a)+\beta\sum_yP(y\mid x,a)V(y),\ \forall(x,a)\Big\}.$$

**Theorem B7.6 (Infinite-dimensional LP; Hernández-Lerma–Lasserre).** Let the state and action spaces be compact metric spaces, the reward continuous, and the transition kernel weakly continuous, and suppose suitable stability conditions hold. Then the optimal value of the average-reward problem equals the optimal value of the infinite-dimensional linear program whose variables are probability measures on the state–action space and whose constraints are the balance conditions of Theorem B7.1, and there is no duality gap between this linear program and its dual.

**Theorem B7.7 (Approximate LP; de Farias–Van Roy).** Let $r,P,\beta,V_\beta$ be as in Theorem B7.5, let $\Phi$ be a basis-function matrix whose column space contains the constant vector, let $w$ be a probability distribution on $\mathcal{X}$, and let $\theta^*$ be an optimal solution of
$$\min_\theta\Big\{\sum_xw(x)\,(\Phi\theta)(x):\ (\Phi\theta)(x)\ge r(x,a)+\beta\sum_yP(y\mid x,a)(\Phi\theta)(y),\ \forall(x,a)\Big\}.$$
Then $\Phi\theta^*\ge V_\beta$ and
$$\sum_xw(x)\,\big|V_\beta(x)-(\Phi\theta^*)(x)\big|\le\frac{2}{1-\beta}\min_\theta\max_x\big|V_\beta(x)-(\Phi\theta)(x)\big|.$$
