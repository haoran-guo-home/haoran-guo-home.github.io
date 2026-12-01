---
title: "B13 Gap to Optimality (order of the optimality gap)"
series: "Stage 4: When Relaxations Are Tight in Large Systems (B11–B14)"
seriesOrder: 9
order: 3
date: 2026-11-30
---

## Core

**Theorem B13.1 (Rate of convergence in Kurtz's theorem).** In the setting of Theorem B11.1, let $F$ be $L$-Lipschitz. Then for every $T>0$ there is a constant $C_T$ independent of $N$ such that
$$\mathbb{E}\sup_{0\le t\le T}|X^N(t)-x(t)|\le \Big(\mathbb{E}|X^N(0)-x_0|+\frac{C_T}{\sqrt{N}}\Big)e^{LT}.$$

**Theorem B13.2 (Hoffman's bound).** Let $A$ be a matrix. Then there is a constant $c_A$ depending only on $A$ such that for every $b$ and $y$, whenever $\{y':\ Ay'\le b\}$ is nonempty,
$$\mathrm{dist}\big(y,\{y':\ Ay'\le b\}\big)\le c_A\,\big|(Ay-b)^+\big|.$$

**Theorem B13.3 (Exponential asymptotic optimality; Gast–Gaujal–Yan).** In the setting of Theorem B12.7, suppose the fluid ODE under an LP-priority policy has a globally exponentially stable equilibrium. Then $g^{\mathrm{LP}}-g^N=O(1/\sqrt{N})$; if the fluid LP is moreover non-degenerate (there is a state $x$ with $\nu^*(x,0)>0$ and $\nu^*(x,1)>0$), then there is $c>0$ with $g^{\mathrm{LP}}-g^N=O(e^{-cN})$.

## Extensions

**Theorem B13.4 (Freidlin–Wentzell theory).** Let $dX^\epsilon=F(X^\epsilon)\,dt+\sqrt{\epsilon}\,dB$ with $X^\epsilon(0)=x$, where $F$ is Lipschitz and $B$ is a standard Brownian motion. Then as $\epsilon\to 0$, $X^\epsilon$ satisfies a large deviation principle in $C[0,T]$ at speed $\epsilon$ with rate function
$$I(\phi)=\frac12\int_0^T\big|\dot\phi(t)-F(\phi(t))\big|^2\,dt$$
for absolutely continuous $\phi$ with $\phi(0)=x$, and $I(\phi)=\infty$ otherwise.

**Theorem B13.5 (Finite-horizon restless bandits; Zayas-Cabán–Jasin–Wang; Brown–Smith).** For a finite-horizon restless bandit, let $v^{\mathrm{LP}}$ be the per-arm fluid LP upper bound. Then there is a policy whose expected total reward per arm $v^N$ satisfies $v^{\mathrm{LP}}-v^N=O(1/\sqrt{N})$.

**Theorem B13.6 (Beating the CLT; Zhang–Frazier).** In the setting of Theorem B13.5, if the fluid LP is non-degenerate, then there is a policy with $v^{\mathrm{LP}}-v^N=O(1/N)$.

**Theorem B13.7 (Re-solving results in network revenue management; Jasin–Kumar; Bumpensanti–Wang; Vera–Banerjee).** Let capacities and demands in a network revenue management problem be scaled up proportionally by $k$, with the deterministic LP value as the upper bound. Under non-degeneracy, the policy that periodically re-solves the deterministic LP has an expected revenue loss of $O(1)$ relative to the LP bound (Jasin–Kumar); with suitably chosen re-solving times, an $O(1)$ loss is achieved without non-degeneracy (Bumpensanti–Wang). A policy based on compensated coupling has an expected regret of $O(1)$ relative to the hindsight-optimal revenue (Vera–Banerjee).

**Theorem B13.8 (Stein's method for mean-field approximation errors; Ying; Gast).** In the setting of Theorem B12.4, let $F$ be twice continuously differentiable and let all eigenvalues of $DF(x^*)$ have negative real parts. Then $\mathbb{E}_{\Pi^N}|X^N-x^*|^2=O(1/N)$ (Ying), and for every twice continuously differentiable $\varphi$, $\mathbb{E}_{\Pi^N}\varphi(X^N)-\varphi(x^*)=O(1/N)$ (Gast).
