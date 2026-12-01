---
title: "B8 Decisions under Average Constraints (constrained MDPs)"
series: "Stage 3: Adding Resource Constraints (B8–B10)"
seriesOrder: 8
order: 1
date: 2026-11-30
---

## Core

**Definition B8.1 (Constrained MDPs and occupation measures).** Let a finite MDP be unichain, with reward $r(x,a)$, transition probabilities $P(y\mid x,a)$, cost vector $d(x,a)\in\mathbb{R}^m$, and bound $D\in\mathbb{R}^m$. The constrained MDP maximizes the average reward over policies whose average cost does not exceed $D$. Let $\langle r,\nu\rangle=\sum_{x,a}r(x,a)\nu(x,a)$, and let the set of occupation measures be
$$\mathcal{N}=\Big\{\nu\ge 0:\ \sum_{x,a}\nu(x,a)=1,\ \sum_a\nu(y,a)=\sum_{x,a}\nu(x,a)P(y\mid x,a),\ \forall y\Big\}.$$

**Theorem B8.2 (Optimality of stationary randomized policies; Altman).** If the constrained MDP is feasible and $\nu^*$ is an optimal solution of the linear program $\max\{\langle r,\nu\rangle:\ \nu\in\mathcal{N},\ \langle d,\nu\rangle\le D\}$, then the stationary randomized policy $\pi^*(a\mid x)=\nu^*(x,a)/\sum_{a'}\nu^*(x,a')$ is optimal.

**Theorem B8.3 (Bound on the number of randomized states).** If the constrained MDP is feasible, then there is an optimal stationary policy that randomizes in at most $m$ states.

**Theorem B8.4 (Lagrangian duality and saddle points).** Let $g_r^\pi$ and $g_d^\pi$ be the average reward and the average cost vector of a stationary randomized policy $\pi$. If some policy satisfies $g_d^\pi<D$, then
$$\max_\pi\min_{\lambda\ge 0}\big\{g_r^\pi-\lambda^\top(g_d^\pi-D)\big\}=\min_{\lambda\ge 0}\max_\pi\big\{g_r^\pi-\lambda^\top(g_d^\pi-D)\big\},$$
and there is a saddle point $(\pi^*,\lambda^*)$ in which $\pi^*$ is an optimal policy for the constrained MDP.

**Theorem B8.5 (Beutler–Ross theorem).** Let $m=1$, and suppose some policy satisfies $g_d^\pi<D$. Then there is an optimal policy that is a randomized mixture of two stationary deterministic policies differing in at most one state.

## Extensions

**Theorem B8.6 (Carathéodory's theorem).** Every point in the convex hull of a set $\Gamma\subseteq\mathbb{R}^d$ is a convex combination of at most $d+1$ points of $\Gamma$.

**Theorem B8.7 (Sion's minimax theorem).** Let $\mathcal{U}$ be a compact convex set and $\mathcal{V}$ a convex set, and let $\ell(u,v)$ be upper semicontinuous and quasi-concave in $u$ and lower semicontinuous and quasi-convex in $v$. Then
$$\max_{u\in\mathcal{U}}\inf_{v\in\mathcal{V}}\ell(u,v)=\inf_{v\in\mathcal{V}}\max_{u\in\mathcal{U}}\ell(u,v).$$
