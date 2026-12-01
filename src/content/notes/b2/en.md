---
title: "B2 Long-Run Averages and Stationary Distributions (ergodic theory of Markov chains and renewal theory)"
series: "Stage 1: Long-Run Behavior without Decisions (B1–B4)"
seriesOrder: 6
order: 2
date: 2026-11-30
---

## Core

**Theorem B2.1 (Strong Markov property).** Let $(X_n)_{n\ge 0}$ be a Markov chain on a countable state space $\mathcal{X}$ with transition matrix $P$, i.e., $\mathbb{P}(X_{n+1}=y\mid X_0,\dots,X_n)=P(X_n,y)$; let $\mathcal{F}_n=\sigma(X_0,\dots,X_n)$, $\tau$ a stopping time, and $\mathcal{F}_\tau=\{G:\ G\cap\{\tau\le n\}\in\mathcal{F}_n,\ \forall n\}$. Then on $\{\tau<\infty,\ X_\tau=x\}$, $(X_{\tau+n})_{n\ge 0}$ is conditionally independent of $\mathcal{F}_\tau$ and has the same distribution as the chain started at $x$.

**Theorem B2.2 (Recurrence criterion).** Let $\mathbb{P}_x$ denote probability for the chain started at $x$, and $\tau_x=\inf\{n\ge 1:\ X_n=x\}$. Then $\mathbb{P}_x(\tau_x<\infty)=1$ ($x$ is recurrent) if and only if
$$\sum_{n\ge 1}P^n(x,x)=\infty.$$

**Theorem B2.3 (Stationary distributions and Kac's formula).** Let $P$ be irreducible. A probability distribution $\pi$ is stationary if $\pi P=\pi$. A stationary distribution exists if and only if some state $x$ is positive recurrent ($\mathbb{E}_x\tau_x<\infty$); in that case all states are positive recurrent, the stationary distribution is unique, and for every $x$,
$$\pi(x)=\frac{1}{\mathbb{E}_x\tau_x}.$$

**Theorem B2.4 (Ergodic theorem for Markov chains).** Let $P$ be irreducible and positive recurrent with stationary distribution $\pi$, let $\pi(f)=\sum_x\pi(x)f(x)$, and suppose $\pi(|f|)<\infty$. Then for every initial distribution,
$$\frac1n\sum_{k=0}^{n-1}f(X_k)\to\pi(f)\quad\text{almost surely}.$$

**Theorem B2.5 (Convergence theorem).** Let $P$ be irreducible, aperiodic, and positive recurrent with stationary distribution $\pi$. Let $\|P^n(x,\cdot)-\pi\|_{TV}=\sup_{A\subseteq\mathcal{X}}|P^n(x,A)-\pi(A)|$. Then for every $x$, $\|P^n(x,\cdot)-\pi\|_{TV}\to 0$.

**Theorem B2.6 (Elementary renewal theorem).** Let $T_1,T_2,\dots$ be i.i.d. and positive, and $N(t)=\max\{n:\ T_1+\cdots+T_n\le t\}$. Then as $t\to\infty$,
$$\frac{N(t)}{t}\to\frac{1}{\mathbb{E}T_1}\quad\text{almost surely},\qquad \frac{\mathbb{E}N(t)}{t}\to\frac{1}{\mathbb{E}T_1}.$$

**Theorem B2.7 (Renewal–reward theorem).** Let $(T_1,R_1),(T_2,R_2),\dots$ be i.i.d. with $T_i>0$, $\mathbb{E}T_1<\infty$, and $\mathbb{E}|R_1|<\infty$; let $N(t)$ be as in Theorem B2.6 and $R(t)=\sum_{i=1}^{N(t)}R_i$. Then
$$\frac{R(t)}{t}\to\frac{\mathbb{E}R_1}{\mathbb{E}T_1}\quad\text{almost surely},\qquad \frac{\mathbb{E}R(t)}{t}\to\frac{\mathbb{E}R_1}{\mathbb{E}T_1}.$$

## Extensions

**Theorem B2.8 (Perron–Frobenius theorem).** Let $A$ be an irreducible nonnegative square matrix with spectral radius $r(A)$. Then $r(A)>0$ is a simple eigenvalue of $A$, and the corresponding left and right eigenvectors can be chosen strictly positive. If $A$ is also aperiodic, then every other eigenvalue has modulus strictly less than $r(A)$.

**Theorem B2.9 (Doeblin's condition and uniform ergodicity).** Suppose there are a probability distribution $\nu$, $\varepsilon>0$, and a positive integer $m$ such that $P^m(x,\cdot)\ge\varepsilon\,\nu(\cdot)$ for every $x$. Then the stationary distribution $\pi$ exists and is unique, and for every $n$,
$$\sup_x\|P^n(x,\cdot)-\pi\|_{TV}\le (1-\varepsilon)^{\lfloor n/m\rfloor}.$$

**Theorem B2.10 (Blackwell's renewal theorem and the key renewal theorem).** Let $T_1,T_2,\dots$ and $N(t)$ be as in Theorem B2.6, with $T_1$ non-lattice. Then for every $h>0$, $\mathbb{E}[N(t+h)-N(t)]\to h/\mathbb{E}T_1$. If $g\ge 0$ is directly Riemann integrable, then
$$\int_0^t g(t-s)\,d\,\mathbb{E}N(s)\to\frac{1}{\mathbb{E}T_1}\int_0^\infty g(s)\,ds.$$

**Theorem B2.11 (Harris recurrence and Nummelin splitting).** Let $(X_n)$ be a Markov chain on a general state space. Suppose there are a set $C$, $\varepsilon>0$, and a probability measure $\nu$ such that $P(x,\cdot)\ge\varepsilon\,\nu(\cdot)$ for every $x\in C$, and that from every initial state $C$ is visited infinitely often almost surely. Then one can construct random times $R_1<R_2<\cdots$ such that the segments $(X_{R_k},\dots,X_{R_{k+1}-1})$ are i.i.d. If $\mathbb{E}(R_2-R_1)<\infty$, then there is a unique stationary distribution $\pi$, and for every $f$ with $\pi(|f|)<\infty$ and every initial state, $\frac1n\sum_{k=0}^{n-1}f(X_k)\to\pi(f)$ almost surely.

**Theorem B2.12 (Little's law).** Let customer $k$ arrive at time $t_k$ and spend time $W_k$ in the system, let $A(t)$ be the number of arrivals in $[0,t]$, and let $Q(t)$ be the number of customers in the system at time $t$. If the limits $\lambda=\lim_{t\to\infty}A(t)/t$ and $\bar W=\lim_{n\to\infty}\frac1n\sum_{k=1}^n W_k$ exist and are finite, then
$$\lim_{t\to\infty}\frac1t\int_0^t Q(s)\,ds=\lambda\bar W.$$

**Theorem B2.13 (PASTA; Wolff).** Let $N(t)$ be a Poisson arrival process and $Q(t)$ a left-continuous process such that, for every $t$, the arrivals after $t$ are independent of $\{Q(u)\}_{u\le t}$. Then for every set $B$, if the limit on the right exists, the limit on the left also exists and the two are equal:
$$\lim_{t\to\infty}\frac{1}{N(t)}\int_0^t\mathbb{1}\{Q(s)\in B\}\,dN(s)=\lim_{t\to\infty}\frac1t\int_0^t\mathbb{1}\{Q(s)\in B\}\,ds\quad\text{almost surely}.$$

**Theorem B2.14 (Pollaczek–Khinchine formula).** Consider an M/G/1 first-come-first-served queue with arrival rate $\lambda$ and i.i.d. service times $U$ with $\mathbb{E}U^2<\infty$, and let $\rho=\lambda\mathbb{E}U<1$. Then the stationary waiting time in queue $W$ satisfies
$$\mathbb{E}W=\frac{\lambda\,\mathbb{E}U^2}{2(1-\rho)}.$$
