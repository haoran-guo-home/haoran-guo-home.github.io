---
title: "B5 Finite-Horizon Sequential Decisions (finite-horizon DP)"
series: "Stability and Control of Markov Systems"
seriesOrder: 2
order: 5
date: 2026-11-30
---

## Core

**Theorem B5.1 (Bellman's principle of optimality and backward induction).** Let the state set $\mathcal{X}$ and the action sets $\mathcal{A}(x)$ be finite, with periods $t=0,1,\dots,T-1$; taking action $a$ in state $x$ at period $t$ yields reward $r_t(x,a)$ and moves to $y$ with probability $P_t(y\mid x,a)$; the terminal reward is $r_T(x)$. Let $V_T=r_T$ and
$$V_t(x)=\max_{a\in\mathcal{A}(x)}\Big\{r_t(x,a)+\sum_yP_t(y\mid x,a)V_{t+1}(y)\Big\},\qquad t=T-1,\dots,0.$$
- (i) $V_0(x)$ equals the maximum expected total reward from $x$ over all (history-dependent, randomized) policies, and the policy that chooses a maximizing action above at each $(t,x)$ is optimal.
- (ii) If a policy $\pi^*$ is optimal, then for every $t$ and every state $x$ reached with positive probability under $\pi^*$, the part of $\pi^*$ from period $t$ on is optimal for the subproblem starting at $(t,x)$.

**Theorem B5.2 (Topkis's monotone comparative statics theorem).** Let $\mathcal{X},\mathcal{A}\subseteq\mathbb{R}$ with $\mathcal{A}$ finite, and let $g:\mathcal{X}\times\mathcal{A}\to\mathbb{R}$ have increasing differences: for all $x\le x'$ and $a\le a'$,
$$g(x',a')-g(x',a)\ge g(x,a')-g(x,a).$$
Then $a^*(x)=\max\arg\max_{a\in\mathcal{A}}g(x,a)$ is nondecreasing in $x$.

**Theorem B5.3 (Preservation of concavity and convexity in DP).**
- (i) Let $G(x,a)$ be jointly concave in $(x,a)$, and let $\{(x,a):\ a\in\mathcal{A}(x)\}$ be convex. Then $\max_{a\in\mathcal{A}(x)}G(x,a)$ is concave in $x$.
- (ii) Let states and actions take values in Euclidean spaces, let each $r_t$ be jointly concave and $r_T$ concave, let the feasible sets be convex, and let $X_{t+1}$ be an affine function of $(X_t,A_t)$ plus independent noise. Then each $V_t$ in Theorem B5.1 is concave (convex, correspondingly, when minimizing costs).

**Theorem B5.4 (Interchange argument).** Let the cost of a permutation $\sigma$ of $n$ jobs be $F(\sigma)$, and suppose there is an index $\psi$ such that, for every permutation, if job $i$ immediately precedes job $j$ and $\psi(i)<\psi(j)$, then swapping $i$ and $j$ does not increase the cost. Then ordering the jobs in nonincreasing order of $\psi$ is optimal.

## Extensions

**Theorem B5.5 (Critical fractile of the newsvendor problem).** Let the demand $X$ have distribution function $F$, let the price be $p$ and the unit cost $c$, with $0<c<p$, and let the expected cost of order quantity $q$ be
$$f(q)=\mathbb{E}\big[c(q-X)^++(p-c)(X-q)^+\big].$$
Then $q^*=\inf\big\{q:\ F(q)\ge\frac{p-c}{p}\big\}$ is an optimal order quantity.

**Theorem B5.6 (Optimality of $(s,S)$ policies; Scarf).** A function $g$ is $K$-convex if for every $z$, $u\ge 0$, and $v>0$,
$$K+g(z+u)\ge g(z)+u\,\frac{g(z)-g(z-v)}{v}.$$
Suppose demands are i.i.d. across periods, ordering incurs a fixed cost $K>0$ and a unit cost $c$, and the one-period expected holding and shortage cost $L(y)$ at post-order inventory level $y$ is convex with $L(y)\to\infty$ as $|y|\to\infty$. Then in the finite-horizon inventory problem, for each $t$ the post-order objective is $K$-convex, and there are $s_t\le S_t$ such that it is optimal to order up to $S_t$ when inventory is below $s_t$ and not to order otherwise.

**Theorem B5.7 (Clark–Scarf multi-echelon inventory).** In a serial multi-echelon inventory system with no fixed ordering costs, i.i.d. demand, and backlogging, echelon base-stock policies are optimal, and the optimal echelon base-stock levels can be obtained by solving a sequence of single-stage problems from downstream to upstream.

**Theorem B5.8 (Monotone threshold structure in single-resource revenue management; Lee–Hersh).** Let a single resource have integer capacity, with periods $t=0,\dots,T-1$; at most one request arrives in period $t$, with fare $R_t\ge 0$, independent across periods ($R_t=0$ means no request). Let $V_T\equiv 0$, $V_t(0)=0$, and
$$V_t(x)=\mathbb{E}\max\big\{V_{t+1}(x),\ R_t+V_{t+1}(x-1)\big\},\qquad x\ge 1.$$
Then $V_t(x)-V_t(x-1)$ is nonincreasing in $x$ and nonincreasing in $t$, and with remaining capacity $x$ in period $t$ it is optimal to accept a request with fare $R_t$ if and only if $R_t\ge V_{t+1}(x)-V_{t+1}(x-1)$.

**Theorem B5.9 (Smith's rule and the $c\mu$ rule).**
- (i) Smith's rule: $n$ jobs are processed on a single machine, where job $j$ has processing time $1/\mu_j$ and weight $c_j$. Then processing the jobs in nonincreasing order of $c_j\mu_j$ minimizes the total weighted completion time $\sum_jc_jC_j$, where $C_j$ is the completion time of job $j$.
- (ii) The $c\mu$ rule: in a multiclass M/G/1 queue, class $i$ customers have mean service time $1/\mu_i$ and holding cost $c_i$ per unit time. Among non-preemptive, non-idling policies, giving priority in decreasing order of $c_i\mu_i$ minimizes the long-run average holding cost $\sum_ic_i\,\mathbb{E}Q_i$, where $Q_i$ is the stationary number of class $i$ customers.

**Theorem B5.10 (Preservation of $L^\natural$-convexity; Zipkin).** A convex function $g:\mathbb{R}^d\to\mathbb{R}$ is $L^\natural$-convex if for all $x,y\in\mathbb{R}^d$ and $\alpha\ge 0$,
$$g(x)+g(y)\ge g\big((x-\alpha\mathbf{1})\vee y\big)+g\big(x\wedge(y+\alpha\mathbf{1})\big).$$
If $g(x,y)$ is $L^\natural$-convex in $(x,y)$, then $\min_yg(x,y)$ is $L^\natural$-convex in $x$.
