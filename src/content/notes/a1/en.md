---
title: "A1 From Markov and Chebyshev to Chernoff"
series: "Concentration and Limits of Martingales"
seriesOrder: 1
order: 1
date: 2026-11-30
---

## Core

**Theorem 1.1 (Markov's inequality).** If $X\ge 0$, then for every $t>0$,
$$\mathbb{P}(X\ge t)\le \frac{\mathbb{E}X}{t}.$$

**Theorem 1.2 (Chebyshev's inequality).** If $\mathrm{Var}(X)<\infty$, then for every $t>0$,
$$\mathbb{P}(|X-\mathbb{E}X|\ge t)\le \frac{\mathrm{Var}(X)}{t^2}.$$

**Theorem 1.3 (Cramér–Chernoff method).** Let $\psi_X(\lambda)=\log\mathbb{E}e^{\lambda X}$ be the log-moment generating function and $$\psi_X^*(t)=\sup_{\lambda\ge 0}\{\lambda t-\psi_X(\lambda)\}$$ the Cramér transform. Then for every $t\in\mathbb{R}$,
$$\mathbb{P}(X\ge t)\le e^{-\psi_X^*(t)}.$$
If $X_1,\dots,X_n$ are i.i.d. and $S_n=\sum_{i=1}^n X_i$, then
$$\mathbb{P}(S_n\ge nt)\le e^{-n\psi_{X_1}^*(t)}.$$

![Markov, Chebyshev and Chernoff upper bounds on the indicator](/notes/a1/bounds.svg)

*Theorems 1.1–1.3: Markov, Chebyshev, and Chernoff bounds*

**Proposition 1.4 (Log-moment generating function and Cramér transform).** Let $\psi_X,\psi_X^*$ be as in Theorem 1.3.
- (i) $\{\lambda:\psi_X(\lambda)<\infty\}$ is an interval containing $0$; $\psi_X$ is convex on it and infinitely differentiable in its interior. If $0$ lies in its interior, then $\psi_X'(0)=\mathbb{E}X$ and $\psi_X''(0)=\mathrm{Var}(X)$.
- (ii) If $\mathbb{E}|X|<\infty$, then $\psi_X^*$ is convex, nonnegative, and nondecreasing. For $t\le\mathbb{E}X$, $\psi_X^*(t)=0$; for $t\ge\mathbb{E}X$,
$$\psi_X^*(t)=\sup_{\lambda\in\mathbb{R}}\{\lambda t-\psi_X(\lambda)\}.$$
- (iii) If $\lambda>0$ lies in the interior of $\{\lambda:\psi_X(\lambda)<\infty\}$ and $\psi_X'(\lambda)=t$, then $\psi_X^*(t)=\lambda t-\psi_X(\lambda)$.

## Extensions

**Theorem 1.5 (Paley–Zygmund inequality).** If $X\ge 0$ and $\mathbb{E}X^2<\infty$, then for every $\theta\in[0,1]$,
$$\mathbb{P}(X>\theta\,\mathbb{E}X)\ge (1-\theta)^2\frac{(\mathbb{E}X)^2}{\mathbb{E}X^2}.$$

**Theorem 1.6 (Bertsimas–Popescu optimal moment bounds).** Let $I\subseteq\mathbb{R}$ be a finite union of intervals, $\mu_0=1$, and let the vector $(\mu_0,\mu_1,\dots,\mu_d)$ lie in the interior of the moment cone. Then
$$
\sup\big\{\mathbb{P}(X\in I):\ \mathbb{E}X^j=\mu_j,\ j=1,\dots,d\big\}
=\min\Big\{\sum_{j=0}^d y_j\mu_j:\ \sum_{j=0}^d y_jx^j\ge \mathbb{1}\{x\in I\}\ \ \forall x\in\mathbb{R}\Big\},
$$
and the right-hand side can be reformulated as a semidefinite program.

![Theorem 1.6: optimal polynomial majorant and worst-case distribution](/notes/a1/moment-bound.svg)

*Theorem 1.6: optimal polynomial majorant and worst-case distribution*

**Theorem 1.7 (Scarf's bound).** Let $q\in\mathbb{R}$. Over all real-valued random variables $X$ with mean $\mu$ and variance $\sigma^2$,
$$\sup\ \mathbb{E}(X-q)^+=\frac{\sqrt{\sigma^2+(q-\mu)^2}-(q-\mu)}{2},$$
and the supremum is attained by a two-point distribution.

![Theorem 1.7: quadratic majorant and two-point worst case](/notes/a1/scarf.svg)

*Theorem 1.7: quadratic majorant and two-point worst case*
