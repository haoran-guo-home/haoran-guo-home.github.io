---
title: "Stage 2: Adding Decisions (B5–B7)"
series: "Main Line B: Stability and Control of Markov Systems"
order: 2
date: 2026-11-30
---

## B5 Finite-Horizon Sequential Decisions (finite-horizon DP)

### Core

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

### Extensions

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

## B6 Optimal Decisions under Long-Run Average Reward (average-reward MDPs)

### Core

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

### Extensions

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

## B7 Linear Programming Formulations of Decision Problems (occupation measure LP)

### Core

**Theorem B7.1 (Characterization of occupation measures).** Let the finite MDP be unichain. Let $\mathcal{N}$ be the set of $\nu\ge 0$ satisfying
$$\sum_{x,a}\nu(x,a)=1,\qquad \sum_a\nu(y,a)=\sum_{x,a}\nu(x,a)P(y\mid x,a),\quad y\in\mathcal{X}.$$
- (i) For every stationary randomized policy $\pi$, its long-run state–action frequency $\nu_\pi(x,a)=\lim_n\frac1n\sum_{t=0}^{n-1}\mathbb{P}^\pi(X_t=x,A_t=a)$ belongs to $\mathcal{N}$, and the average reward of $\pi$ equals $\sum_{x,a}r(x,a)\nu_\pi(x,a)$.
- (ii) Conversely, for every $\nu\in\mathcal{N}$, let $\pi(a\mid x)=\nu(x,a)/\sum_{a'}\nu(x,a')$ (arbitrary when the denominator is zero); then $\nu_\pi=\nu$.

**Theorem B7.2 (Sufficiency of stationary policies; Derman).** In a finite MDP there is a stationary deterministic policy that is average-reward optimal among all (history-dependent, randomized) policies.

**Theorem B7.3 (LP strong duality and complementary slackness).** Let the finite MDP be unichain and $\mathcal{N}$ be as in Theorem B7.1. The primal and dual problems
$$\max_{\nu\in\mathcal{N}}\sum_{x,a}r(x,a)\nu(x,a),\qquad \min_{g,h}\Big\{g:\ g+h(x)\ge r(x,a)+\sum_yP(y\mid x,a)h(y),\ \forall(x,a)\Big\}$$
have equal optimal values, both equal to the optimal average reward $g^*$. If $\nu^*$ and $(g^*,h^*)$ are optimal solutions, then the dual constraint at $(x,a)$ is tight whenever $\nu^*(x,a)>0$.

**Theorem B7.4 (Basic feasible solutions correspond to deterministic policies).** In the setting of Theorem B7.1, $\nu$ is a basic feasible solution of $\mathcal{N}$ if and only if there is a stationary deterministic policy $\pi$ with $\nu=\nu_\pi$.

### Extensions

**Theorem B7.5 (LP formulation of discounted MDPs; d'Epenoux).** Consider a discounted MDP with finitely many states and actions, reward $r(x,a)$, transition probabilities $P(y\mid x,a)$, discount factor $\beta\in(0,1)$, and optimal value function $V_\beta$; let $w(x)>0$. Then $V_\beta$ is the unique optimal solution of the linear program
$$\min_V\Big\{\sum_xw(x)V(x):\ V(x)\ge r(x,a)+\beta\sum_yP(y\mid x,a)V(y),\ \forall(x,a)\Big\}.$$

**Theorem B7.6 (Infinite-dimensional LP; Hernández-Lerma–Lasserre).** Let the state and action spaces be compact metric spaces, the reward continuous, and the transition kernel weakly continuous, and suppose suitable stability conditions hold. Then the optimal value of the average-reward problem equals the optimal value of the infinite-dimensional linear program whose variables are probability measures on the state–action space and whose constraints are the balance conditions of Theorem B7.1, and there is no duality gap between this linear program and its dual.

**Theorem B7.7 (Approximate LP; de Farias–Van Roy).** Let $r,P,\beta,V_\beta$ be as in Theorem B7.5, let $\Phi$ be a basis-function matrix whose column space contains the constant vector, let $w$ be a probability distribution on $\mathcal{X}$, and let $\theta^*$ be an optimal solution of
$$\min_\theta\Big\{\sum_xw(x)\,(\Phi\theta)(x):\ (\Phi\theta)(x)\ge r(x,a)+\beta\sum_yP(y\mid x,a)(\Phi\theta)(y),\ \forall(x,a)\Big\}.$$
Then $\Phi\theta^*\ge V_\beta$ and
$$\sum_xw(x)\,\big|V_\beta(x)-(\Phi\theta^*)(x)\big|\le\frac{2}{1-\beta}\min_\theta\max_x\big|V_\beta(x)-(\Phi\theta)(x)\big|.$$
