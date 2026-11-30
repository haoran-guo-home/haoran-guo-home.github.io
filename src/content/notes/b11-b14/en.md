---
title: "Stage 4: When Relaxations Are Tight in Large Systems (B11–B14)"
series: "Main Line B: Stability and Control of Markov Systems"
order: 4
date: 2026-11-30
---

## B11 Deterministic Approximation of Large Systems (mean-field limits, Kurtz's theorem)

### Core

**Theorem B11.1 (Kurtz's theorem).** Let $L\subseteq\mathbb{R}^d$ be a finite set of jump vectors, and let $X^N$ be a continuous-time Markov chain that jumps from $x$ to $x+\ell/N$ at rate $Nq_\ell(x)$, where each $q_\ell$ is bounded and the drift $F(x)=\sum_{\ell\in L}\ell\,q_\ell(x)$ is Lipschitz. If $X^N(0)\to x_0$ in probability and $x(t)$ solves $\dot x=F(x)$, $x(0)=x_0$, then for every $T>0$,
$$\sup_{0\le t\le T}|X^N(t)-x(t)|\to 0\quad\text{in probability}.$$

**Lemma B11.2 (Grönwall's inequality).** Let $u$ be bounded and measurable on $[0,T]$, let $a,L\ge 0$, and suppose $u(t)\le a+L\int_0^tu(s)\,ds$. Then $u(t)\le a\,e^{Lt}$.

**Theorem B11.3 (Picard–Lindelöf theorem).** If $F$ is Lipschitz, then for every $x_0$, $\dot x=F(x)$ with $x(0)=x_0$ has a unique solution on $[0,\infty)$.

**Proposition B11.4 (Controlling the martingale part with a maximal inequality).** In the setting of Theorem B11.1, $X^N(t)=X^N(0)+\int_0^tF(X^N(s))\,ds+M^N(t)$, where $M^N$ is a martingale and
$$\mathbb{E}\sup_{0\le t\le T}|M^N(t)|^2\le \frac{4T}{N}\sup_x\sum_{\ell\in L}|\ell|^2q_\ell(x).$$

### Extensions

**Theorem B11.5 (Martingale problem approach; Ethier–Kurtz).** Let the Markov process $X^N$ have generator $\mathcal{A}_N$. A process $X$ solves the martingale problem for an operator $\mathcal{A}$ if $\varphi(X(t))-\int_0^t\mathcal{A}\varphi(X(s))\,ds$ is a martingale for every $\varphi$ in a function class $\mathcal{C}$. If $\{X^N\}$ is tight, $\sup_x|\mathcal{A}_N\varphi(x)-\mathcal{A}\varphi(x)|\to 0$ for every $\varphi\in\mathcal{C}$, $X^N(0)$ converges in distribution, and the martingale problem for $\mathcal{A}$ has a unique solution, then $X^N$ converges in distribution to that solution.

**Theorem B11.6 (Discrete-time mean-field models; Benaïm–Le Boudec).** Let $X^N_k$ be a discrete-time Markov chain, $\epsilon_N\to 0$, and
$$\mathbb{E}[X^N_{k+1}-X^N_k\mid X^N_k=x]=\epsilon_NF(x)+o(\epsilon_N),\qquad \mathbb{E}\big[|X^N_{k+1}-X^N_k|^2\mid X^N_k\big]=O(\epsilon_N^2),$$
uniformly in $x$, with $F$ Lipschitz. If $X^N_0\to x_0$, then for every $T>0$, $\sup_{0\le t\le T}\big|X^N_{\lfloor t/\epsilon_N\rfloor}-x(t)\big|\to 0$ in probability.

**Theorem B11.7 (Propagation of chaos; Sznitman).** Let $(Z^N_1,\dots,Z^N_N)$ be exchangeable and $\mu$ a probability measure. Then $\frac1N\sum_{i=1}^N\delta_{Z^N_i}$ converges in distribution to $\mu$ if and only if, for every fixed $k$, the distribution of $(Z^N_1,\dots,Z^N_k)$ converges weakly to $\mu^{\otimes k}$.

**Theorem B11.8 (Differential inclusions under discontinuous drift; Gast–Gaujal).** In the setting of Theorem B11.1, if $F$ is bounded but discontinuous, then the limit points of $X^N$ are almost surely solutions of the differential inclusion
$$\dot x\in\bigcap_{\delta>0}\overline{\mathrm{conv}}\,F\big(\{y:\ |y-x|<\delta\}\big),$$
where $\overline{\mathrm{conv}}$ denotes the closed convex hull.

## B12 Asymptotic Optimality of Relaxation-Based Policies (fixed points and global attractors)

### Core

**Theorem B12.1 (Lyapunov stability theorem).** Let $F(x^*)=0$. If there is a continuously differentiable $V$ with $V(x^*)=0$, $V(x)>0$ and $\nabla V(x)^\top F(x)<0$ for $x\ne x^*$, and $V(x)\to\infty$ as $|x|\to\infty$, then $x^*$ is a globally asymptotically stable equilibrium of $\dot x=F(x)$.

**Theorem B12.2 (LaSalle's invariance principle).** Let $\Omega$ be a positively invariant compact set of $\dot x=F(x)$, and let $V$ be continuously differentiable with $\nabla V^\top F\le 0$ on $\Omega$. Then every trajectory starting in $\Omega$ converges to the largest invariant set contained in $\{x\in\Omega:\ \nabla V(x)^\top F(x)=0\}$.

**Theorem B12.3 (Hartman–Grobman theorem).** Let $F$ be continuously differentiable, $F(x^*)=0$, and let $J=DF(x^*)$ have no eigenvalues with zero real part. Then near $x^*$ the flow of $\dot x=F(x)$ is topologically conjugate to the flow of $\dot y=Jy$. If all eigenvalues of $J$ have negative real parts, then $x^*$ is locally exponentially stable.

**Theorem B12.4 (Convergence of stationary distributions; Benaïm–Le Boudec).** In the setting of Theorem B11.1, let the state space be compact and $\Pi^N$ a stationary distribution of $X^N$. If $\dot x=F(x)$ has a globally asymptotically stable equilibrium $x^*$, then $\Pi^N$ converges weakly to $\delta_{x^*}$.

**Theorem B12.5 (Weber–Weiss theorem).** Let the $N$ arms of a restless bandit be identical and indexable, with active fraction $\alpha$; let $g^N$ be the long-run average reward per arm under the Whittle index policy, and $g^{\mathrm{LP}}$ the optimal value of the single-arm fluid LP (Definitions B10.3 and B10.5). If the fluid ODE under this policy has a globally asymptotically stable equilibrium, then $g^N\to g^{\mathrm{LP}}$; without this condition, there are counterexamples in which $g^N\not\to g^{\mathrm{LP}}$.

### Extensions

**Theorem B12.6 (Asymptotic pseudotrajectories; Benaïm–Hirsch).** Let $\Phi_s$ be the flow of $\dot x=F(x)$. A continuous function $z$ is an asymptotic pseudotrajectory if for every $T>0$, $\lim_{t\to\infty}\sup_{0\le s\le T}|z(t+s)-\Phi_s(z(t))|=0$. If $z$ is a bounded asymptotic pseudotrajectory and $\dot x=F(x)$ has a globally asymptotically stable equilibrium $x^*$, then $z(t)\to x^*$.

**Theorem B12.7 (Asymptotic optimality of LP-priority policies; Verloop).** In the setting of Theorem B12.5 (without requiring indexability), let $g^N$ be the long-run average reward per arm under an LP-priority policy. If the fluid ODE under this policy has a globally asymptotically stable equilibrium, then $g^N\to g^{\mathrm{LP}}$.

**Theorem B12.8 (Removing the global attractor assumption; Hong–Xie–Chen–Wang).** In the setting of Theorem B12.7, if the single-arm Markov chain under the optimal policy of the fluid LP is unichain and aperiodic, then there is a policy with $g^{\mathrm{LP}}-g^N=O(1/\sqrt{N})$.

**Theorem B12.9 (ODE method for stochastic approximation; Kushner–Yin; Borkar).** Let $\theta_{n+1}=\theta_n+\eta_n\big(F(\theta_n)+\varepsilon_{n+1}\big)$, where $F$ is Lipschitz, $\sum_n\eta_n=\infty$, $\sum_n\eta_n^2<\infty$, $(\varepsilon_n)$ is a martingale difference sequence with bounded conditional second moments, and $\sup_n|\theta_n|<\infty$ almost surely. If $\dot\theta=F(\theta)$ has a globally asymptotically stable equilibrium $\theta^*$, then $\theta_n\to\theta^*$ almost surely.

**Theorem B12.10 (Convergence of average-reward TD learning; Tsitsiklis–Van Roy).** Let a finite Markov chain be irreducible and aperiodic with transition matrix $P$, stationary distribution $\pi$, and one-step reward $f$; let the feature matrix $\Phi$ have linearly independent columns whose span does not contain the constant vector. Then the parameters of linear average-reward TD(0), with step sizes satisfying $\sum_n\eta_n=\infty$ and $\sum_n\eta_n^2<\infty$, converge almost surely to the unique solution of
$$\Phi\theta=\mathrm{Proj}_\pi\big(f-\pi(f)\mathbf{1}+P\Phi\theta\big),$$
where $\mathrm{Proj}_\pi$ is the orthogonal projection in $L^2(\pi)$ onto the column space of $\Phi$.

**Theorem B12.11 (The power of two choices; Vvedenskaya–Dobrushin–Karpelevich; Mitzenmacher).** Consider $N$ servers with exponential service times of mean $1$, customers arriving as a Poisson process with rate $\lambda N$ ($\lambda<1$), and each customer sampling two servers at random and joining the shorter queue. Then as $N\to\infty$, the stationary fraction of servers with queue length at least $k$ converges to $\lambda^{2^k-1}$.

**Theorem B12.12 (Dai's fluid stability theorem and the Rybko–Stolyar counterexample).** For an open multiclass queueing network, if its fluid model is stable (all fluid solutions reach $0$ in finite time), then the Markov process of the queueing network is positive Harris recurrent (Dai). There is a two-station network in which every station has load less than $1$ but which is unstable under some static priority policy (Rybko–Stolyar).

## B13 Gap to Optimality (order of the optimality gap)

### Core

**Theorem B13.1 (Rate of convergence in Kurtz's theorem).** In the setting of Theorem B11.1, let $F$ be $L$-Lipschitz. Then for every $T>0$ there is a constant $C_T$ independent of $N$ such that
$$\mathbb{E}\sup_{0\le t\le T}|X^N(t)-x(t)|\le \Big(\mathbb{E}|X^N(0)-x_0|+\frac{C_T}{\sqrt{N}}\Big)e^{LT}.$$

**Theorem B13.2 (Hoffman's bound).** Let $A$ be a matrix. Then there is a constant $c_A$ depending only on $A$ such that for every $b$ and $y$, whenever $\{y':\ Ay'\le b\}$ is nonempty,
$$\mathrm{dist}\big(y,\{y':\ Ay'\le b\}\big)\le c_A\,\big|(Ay-b)^+\big|.$$

**Theorem B13.3 (Exponential asymptotic optimality; Gast–Gaujal–Yan).** In the setting of Theorem B12.7, suppose the fluid ODE under an LP-priority policy has a globally exponentially stable equilibrium. Then $g^{\mathrm{LP}}-g^N=O(1/\sqrt{N})$; if the fluid LP is moreover non-degenerate (there is a state $x$ with $\nu^*(x,0)>0$ and $\nu^*(x,1)>0$), then there is $c>0$ with $g^{\mathrm{LP}}-g^N=O(e^{-cN})$.

### Extensions

**Theorem B13.4 (Freidlin–Wentzell theory).** Let $dX^\epsilon=F(X^\epsilon)\,dt+\sqrt{\epsilon}\,dB$ with $X^\epsilon(0)=x$, where $F$ is Lipschitz and $B$ is a standard Brownian motion. Then as $\epsilon\to 0$, $X^\epsilon$ satisfies a large deviation principle in $C[0,T]$ at speed $\epsilon$ with rate function
$$I(\phi)=\frac12\int_0^T\big|\dot\phi(t)-F(\phi(t))\big|^2\,dt$$
for absolutely continuous $\phi$ with $\phi(0)=x$, and $I(\phi)=\infty$ otherwise.

**Theorem B13.5 (Finite-horizon restless bandits; Zayas-Cabán–Jasin–Wang; Brown–Smith).** For a finite-horizon restless bandit, let $v^{\mathrm{LP}}$ be the per-arm fluid LP upper bound. Then there is a policy whose expected total reward per arm $v^N$ satisfies $v^{\mathrm{LP}}-v^N=O(1/\sqrt{N})$.

**Theorem B13.6 (Beating the CLT; Zhang–Frazier).** In the setting of Theorem B13.5, if the fluid LP is non-degenerate, then there is a policy with $v^{\mathrm{LP}}-v^N=O(1/N)$.

**Theorem B13.7 (Re-solving results in network revenue management; Jasin–Kumar; Bumpensanti–Wang; Vera–Banerjee).** Let capacities and demands in a network revenue management problem be scaled up proportionally by $k$, with the deterministic LP value as the upper bound. Under non-degeneracy, the policy that periodically re-solves the deterministic LP has an expected revenue loss of $O(1)$ relative to the LP bound (Jasin–Kumar); with suitably chosen re-solving times, an $O(1)$ loss is achieved without non-degeneracy (Bumpensanti–Wang). A policy based on compensated coupling has an expected regret of $O(1)$ relative to the hindsight-optimal revenue (Vera–Banerjee).

**Theorem B13.8 (Stein's method for mean-field approximation errors; Ying; Gast).** In the setting of Theorem B12.4, let $F$ be twice continuously differentiable and let all eigenvalues of $DF(x^*)$ have negative real parts. Then $\mathbb{E}_{\Pi^N}|X^N-x^*|^2=O(1/N)$ (Ying), and for every twice continuously differentiable $\varphi$, $\mathbb{E}_{\Pi^N}\varphi(X^N)-\varphi(x^*)=O(1/N)$ (Gast).

## B14 Fluctuations beyond the Deterministic Approximation (diffusion approximations)

### Core

**Theorem B14.1 (Kurtz's diffusion limit).** In the setting of Theorem B11.1, let $F$ and each $q_\ell$ be continuously differentiable, and let $G(x)=\sum_{\ell\in L}\ell\ell^\top q_\ell(x)$. If $\sqrt{N}(X^N(0)-x_0)\to U(0)$, then $\sqrt{N}\big(X^N(t)-x(t)\big)$ converges in distribution in $D[0,T]$ to the solution of
$$dU(t)=DF(x(t))\,U(t)\,dt+G(x(t))^{1/2}\,dB(t),$$
where $B$ is a $d$-dimensional standard Brownian motion.

**Theorem B14.2 (Continuous-time martingale functional CLT).** Let $M_N$ be $\mathbb{R}^d$-valued local martingales with $M_N(0)=0$ whose expected maximal jumps tend to $0$, and suppose that for every $t$ the predictable quadratic covariation $\langle M_N\rangle_t$ converges in probability to a continuous deterministic function $C(t)$. Then $M_N$ converges in distribution to a continuous Gaussian process with independent increments and covariance $C(t)$.

**Theorem B14.3 (Ornstein–Uhlenbeck processes and the Lyapunov equation).** Let $dU=JU\,dt+\Sigma^{1/2}dB$, where all eigenvalues of $J$ have negative real parts. Then $U$ has a unique stationary distribution $N(0,S)$, where $S$ is the unique solution of $JS+SJ^\top+\Sigma=0$.

**Theorem B14.4 (Linear noise approximation; van Kampen).** In the setting of Theorem B12.4, let all eigenvalues of $J=DF(x^*)$ have negative real parts, and let $G$ be as in Theorem B14.1. Then under $\Pi^N$, $\sqrt{N}(X^N-x^*)$ converges in distribution to $N(0,S)$, where $JS+SJ^\top+G(x^*)=0$.

### Extensions

**Theorem B14.5 (Skorokhod reflection map).** For $y\in D[0,\infty)$ with $y(0)\ge 0$, let $l(t)=\sup_{s\le t}(-y(s))^+$ and $z=y+l$. Then $(z,l)$ is the unique pair such that $z\ge 0$, $l$ is nondecreasing with $l(0)=0$, and $l$ increases only when $z=0$; the map $y\mapsto z$ is $2$-Lipschitz in the sup norm.

**Theorem B14.6 (Heavy-traffic diffusion approximations; Kingman; Iglehart–Whitt).** Consider a sequence of GI/G/1 queues whose increments (service time minus interarrival time) have mean $-\delta\to 0$ and variance converging to $\sigma^2$, with uniformly integrable squares. Then the stationary waiting time $W$ satisfies that $\frac{2\delta}{\sigma^2}W$ converges in distribution to an exponential distribution with parameter $1$ (Kingman). If $\delta=\theta/\sqrt{n}$, then $\big(W_{\lfloor nt\rfloor}/\sqrt{n}\big)_{t\ge 0}$ converges in distribution to the reflected Brownian motion obtained by applying the map of Theorem B14.5 to a Brownian motion with drift $-\theta$ and variance $\sigma^2$ (Iglehart–Whitt).

**Theorem B14.7 (Halfin–Whitt theorem).** Consider an M/M/$N$ queue with service rate $1$ and arrival rate $\lambda_N$ such that $\sqrt{N}(1-\lambda_N/N)\to\beta>0$. Then the stationary probability that a customer has to wait converges to $\big(1+\beta\Phi(\beta)/\phi(\beta)\big)^{-1}$, where $\phi$ and $\Phi$ are the standard normal density and distribution function.

**Theorem B14.8 (State-space collapse; Bramson; Williams).** For a multiclass queueing network, if the set of invariant states of the fluid model is uniformly attracting, then in heavy traffic the distance between the diffusion-scaled queue-length vector and this set tends to $0$ in probability (Bramson); if, in addition, the reflection matrix is completely-$\mathcal{S}$, then the diffusion-scaled workload process converges in distribution to a semimartingale reflecting Brownian motion (Williams).

**Theorem B14.9 (The drift method in heavy traffic; Eryilmaz–Srikant).** Consider a discrete-time single queue $q_{n+1}=(q_n+A_n-U_n)^+$, where the arrivals $A_n$ and services $U_n$ are bounded and i.i.d., $\epsilon=\mathbb{E}U_n-\mathbb{E}A_n>0$, and their variances converge to $\sigma_A^2$ and $\sigma_U^2$. Then the stationary queue length satisfies
$$\lim_{\epsilon\downarrow 0}\epsilon\,\mathbb{E}q=\frac{\sigma_A^2+\sigma_U^2}{2}.$$

**Theorem B14.10 (Stein's method for steady-state diffusion approximations; Braverman–Dai–Feng).** Consider an M/M/$N$ queue in the Halfin–Whitt regime, let $\tilde X^N$ be the stationary number of customers, centered and divided by $\sqrt{N}$, and let $Y$ follow the stationary distribution of the corresponding diffusion. Then there is a constant $C$ independent of $N$ such that for every $1$-Lipschitz function $\varphi$, $|\mathbb{E}\varphi(\tilde X^N)-\mathbb{E}\varphi(Y)|\le C/\sqrt{N}$.

**Theorem B14.11 (Refined mean-field approximation; Gast–Van Houdt).** Under the conditions of Theorem B13.8, there is a vector $\Delta$, depending only on the first and second derivatives of $F$ at $x^*$ and on $G(x^*)$, such that
$$\mathbb{E}_{\Pi^N}X^N=x^*+\frac{\Delta}{N}+o\Big(\frac1N\Big).$$
