---
title: "B3 Drift Criteria for Stability (Foster–Lyapunov criteria)"
series: "Stage 1: Long-Run Behavior without Decisions (B1–B4)"
seriesOrder: 6
order: 3
date: 2026-11-30
---

## Core

**Theorem B3.1 (Foster's theorem).** Let $P$ be an irreducible transition matrix on a countable state space $\mathcal{X}$, and let $PV(x)=\sum_yP(x,y)V(y)$. If there are $V:\mathcal{X}\to[0,\infty)$, a finite set $C$, and $\varepsilon>0$ such that
$$PV(x)\le V(x)-\varepsilon\quad(x\notin C),\qquad PV(x)<\infty\quad(x\in C),$$
then the Markov chain is positive recurrent.

**Theorem B3.2 (Discrete-time Dynkin formula).** Let $V\ge 0$ and $\tau$ be a stopping time, and suppose all terms below are finite. Then for every $x$ and $n$,
$$\mathbb{E}_xV(X_{\tau\wedge n})=V(x)+\mathbb{E}_x\sum_{k=0}^{\tau\wedge n-1}\big(PV(X_k)-V(X_k)\big).$$

**Theorem B3.3 (Comparison theorem; Meyn–Tweedie).** Let $V,f,s:\mathcal{X}\to[0,\infty)$ satisfy $PV\le V-f+s$. Then for every stopping time $\tau$ and every $x$,
$$\mathbb{E}_x\sum_{k=0}^{\tau-1}f(X_k)\le V(x)+\mathbb{E}_x\sum_{k=0}^{\tau-1}s(X_k).$$

**Theorem B3.4 (Stationary moment bounds from drift conditions).** Let the Markov chain be positive recurrent with stationary distribution $\pi$, let $V,f\ge 0$ and $b$ be a constant, and suppose $PV\le V-f+b$. Then $\pi(f)\le b$.

**Theorem B3.5 (Hajek's lemma).** Let a real-valued process $(Y_n)$ be adapted to a filtration $(\mathcal{F}_n)$. Suppose there are constants $b$ and $\varepsilon>0$ such that $\mathbb{E}[Y_{n+1}-Y_n\mid\mathcal{F}_n]\le-\varepsilon$ on $\{Y_n>b\}$, and that, given $\mathcal{F}_n$, $|Y_{n+1}-Y_n|$ is stochastically dominated by a random variable with a finite exponential moment. Then there is $\eta>0$ such that, whenever $\mathbb{E}e^{\eta Y_0}<\infty$,
$$\sup_n\mathbb{E}\,e^{\eta Y_n}<\infty.$$

## Extensions

**Theorem B3.6 (Geometric ergodicity theorem; Meyn–Tweedie).** Let $P$ be irreducible and aperiodic, and suppose there are $V\ge 1$, a finite set $C$, $\beta\in(0,1)$, and $b<\infty$ such that $PV\le\beta V+b\,\mathbb{1}_C$. Then there are $R<\infty$ and $r\in(0,1)$ such that for every $x$ and $n$,
$$\sum_y|P^n(x,y)-\pi(y)|\,V(y)\le R\,V(x)\,r^n.$$

**Theorem B3.7 (Lamperti's problem).** Let $(Y_n)$ be a Markov chain on $[0,\infty)$ with bounded increments and $\limsup_nY_n=\infty$ almost surely. Let $\mu_1(y)=\mathbb{E}[Y_{n+1}-Y_n\mid Y_n=y]$ and $\mu_2(y)=\mathbb{E}[(Y_{n+1}-Y_n)^2\mid Y_n=y]$, and let $\varepsilon>0$ and $y_0$ be given.
- (i) If $2y\mu_1(y)-\mu_2(y)\ge\varepsilon$ for every $y\ge y_0$, then $Y_n\to\infty$ almost surely (transience).
- (ii) If $2y\mu_1(y)+\mu_2(y)\le-\varepsilon$ for every $y\ge y_0$, then the time to return to $[0,y_0]$ has finite expectation (positive recurrence).

**Theorem B3.8 (Exponential tail bounds for stationary distributions; Bertsimas–Gamarnik–Tsitsiklis).** Let the Markov chain be positive recurrent with stationary distribution $\pi$, and let $V\ge 0$. Suppose there are constants $B$, $\varepsilon>0$, and $c>0$ such that $\mathbb{E}_xV(X_1)-V(x)\le-\varepsilon$ whenever $V(x)>B$, and $|V(X_1)-V(X_0)|\le c$ almost surely. Then for every integer $m\ge 0$,
$$\pi\big(\{x:\ V(x)>B+2cm\}\big)\le\Big(\frac{c}{c+\varepsilon}\Big)^{m+1}.$$

**Theorem B3.9 (Stability of MaxWeight; Tassiulas–Ephremides).** Let the queue vector satisfy $Q(n+1)=(Q(n)-s(n))^++A(n)$, where the arrivals $A(n)$ are i.i.d. with mean $\lambda$ and finite second moment, and the service vector $s(n)$ is chosen from a finite set $\mathcal{S}$. Let $\Lambda=\{\lambda:\ \lambda\le s\ \text{for some}\ s\in\mathrm{conv}(\mathcal{S})\}$. If $\lambda$ lies in the interior of $\Lambda$, then the queue-length Markov chain under the MaxWeight policy $s(n)\in\arg\max_{s\in\mathcal{S}}Q(n)^\top s$ is positive recurrent; if $\lambda\notin\Lambda$, it is not positive recurrent under any policy.
