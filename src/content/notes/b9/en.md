---
title: "B9 Many Subsystems Sharing Resources (weakly coupled DPs and restless bandits)"
series: "Stage 3: Adding Resource Constraints (B8–B10)"
seriesOrder: 8
order: 2
date: 2026-11-30
---

## Core

**Definition B9.1 (Weakly coupled DPs and restless bandits; Whittle).** Consider $N$ subsystems. Subsystem $k$ chooses action $a_k$ in state $x_k$, earns reward $r_k(x_k,a_k)$, and transitions independently according to $P_k(\cdot\mid x_k,a_k)$; the subsystems are coupled only through the per-period linking constraint $\sum_{k=1}^Nd_k(x_k,a_k)\le D$, where $d_k,D\in\mathbb{R}^m$. This is called a weakly coupled DP. If $a_k\in\{0,1\}$ and the linking constraint is $\sum_{k=1}^Na_k=M$, it is called a restless bandit, and $a_k=1$ is called active.

**Theorem B9.2 (Gittins index theorem).** In a restless bandit with $M=1$, suppose passive arms do not change state and earn no reward, and the objective is the expected total discounted reward with discount factor $\beta\in(0,1)$. Define
$$G_k(x)=\sup_{\tau\ge 1}\frac{\mathbb{E}_x\sum_{t=0}^{\tau-1}\beta^tr_k(X_t,1)}{\mathbb{E}_x\sum_{t=0}^{\tau-1}\beta^t},$$
where $X_t$ is the state of arm $k$ when it is always active and $\tau$ ranges over stopping times. Then activating in each period the arm with the largest $G_k(x_k)$ is optimal.

**Theorem B9.3 (Papadimitriou–Tsitsiklis theorem).** Deciding whether the optimal average reward of a restless bandit exceeds a given threshold is PSPACE-hard.

## Extensions

**Theorem B9.4 (Retirement formulation of the Gittins index; Whittle).** In the setting of Theorem B9.2, for a single arm $k$, let $R_k(x)$ be the smallest $R$ such that, in the problem of either continuing to play or retiring permanently with a lump-sum reward $R$, retiring immediately in state $x$ is optimal. Then $G_k(x)=(1-\beta)R_k(x)$.

**Theorem B9.5 (Klimov's model).** In a multiclass M/G/1 queue, a class $i$ customer becomes a class $j$ customer with probability $p_{ij}$ upon service completion or leaves the system, and incurs holding cost $c_i$ per unit time. Then, among non-preemptive, non-idling policies, giving priority according to class indices computed by Klimov's algorithm minimizes the long-run average holding cost.
