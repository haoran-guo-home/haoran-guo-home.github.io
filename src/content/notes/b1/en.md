---
title: "B1 Probability and Time of Return (random walks and hitting times)"
series: "Stage 1: Long-Run Behavior without Decisions (B1–B4)"
seriesOrder: 6
order: 1
date: 2026-11-30
---

## Core

**Theorem B1.1 (Pólya's theorem).** A random walk on $\mathbb{Z}^d$ that moves at each step to one of its $2d$ neighbors with equal probability is called a simple random walk. Let $(S_n)$ be a simple random walk started at $0$. If $d\le 2$, then $\mathbb{P}(S_n=0\ \text{for infinitely many}\ n)=1$; if $d\ge 3$, this probability is $0$.

**Theorem B1.2 (Chung–Fuchs theorem).** Let $X_1,X_2,\dots$ be i.i.d. real-valued random variables with $\mathbb{E}X_1=0$, and $S_n=\sum_{i=1}^n X_i$. Then for every $\varepsilon>0$,
$$\mathbb{P}\big(|S_n|<\varepsilon\ \text{for infinitely many}\ n\big)=1.$$

**Proposition B1.3 (Transience under nonzero drift).** Let $X_1,X_2,\dots$ be i.i.d. with $\mathbb{E}X_1\neq 0$, and $S_n=\sum_{i=1}^n X_i$. Then $|S_n|\to\infty$ almost surely.

**Theorem B1.4 (Gambler's ruin).** Let $X_1,X_2,\dots$ be i.i.d. with $\mathbb{P}(X_1=1)=p$ and $\mathbb{P}(X_1=-1)=1-p$, $S_0=0$, $S_n=\sum_{i=1}^n X_i$; let $a,b$ be positive integers and $\tau=\inf\{n:\ S_n\in\{-a,b\}\}$.
- (i) If $p=\frac12$, then $\mathbb{P}(S_\tau=b)=\frac{a}{a+b}$ and $\mathbb{E}\tau=ab$.
- (ii) If $p\neq\frac12$, let $r=\frac{1-p}{p}$. Then
$$\mathbb{P}(S_\tau=b)=\frac{1-r^a}{1-r^{a+b}},\qquad \mathbb{E}\tau=\frac{\mathbb{E}S_\tau}{2p-1}.$$

## Extensions

**Theorem B1.5 (Reflection principle).** Let $(S_n)$ be a one-dimensional simple random walk started at $0$. Then for every positive integer $b$ and every integer $y\le b$,
$$\mathbb{P}\Big(\max_{0\le k\le n}S_k\ge b,\ S_n=y\Big)=\mathbb{P}(S_n=2b-y).$$

**Theorem B1.6 (Hewitt–Savage 0-1 law).** Let $X_1,X_2,\dots$ be i.i.d. If an event $G\in\sigma(X_1,X_2,\dots)$ is invariant under any permutation of finitely many of the $X_i$, then $\mathbb{P}(G)\in\{0,1\}$.

**Theorem B1.7 (Wiener–Hopf factorization and Spitzer's identity).** Let $X_1,X_2,\dots$ be i.i.d. real-valued random variables, $S_0=0$, $S_n=\sum_{i=1}^n X_i$; let $\tau_+=\inf\{n\ge 1:\ S_n>0\}$ and $\tau_-=\inf\{n\ge 1:\ S_n\le 0\}$. Then for every $|s|<1$ and $\theta\in\mathbb{R}$,
- (i) $1-s\,\mathbb{E}e^{i\theta X_1}=\Big(1-\mathbb{E}\big[s^{\tau_+}e^{i\theta S_{\tau_+}};\ \tau_+<\infty\big]\Big)\Big(1-\mathbb{E}\big[s^{\tau_-}e^{i\theta S_{\tau_-}};\ \tau_-<\infty\big]\Big)$;
- (ii) $\displaystyle\sum_{n\ge 0}s^n\,\mathbb{E}e^{i\theta\max_{0\le k\le n}S_k}=\exp\Big(\sum_{n\ge 1}\frac{s^n}{n}\,\mathbb{E}e^{i\theta S_n^+}\Big)$.

**Theorem B1.8 (Lindley recursion and Loynes' theorem).** Let $X_1,X_2,\dots$ be i.i.d. (the service time of customer $n$ minus the next interarrival time), $S_0=0$, $S_n=\sum_{i=1}^n X_i$; let the waiting times satisfy $W_0=0$ and $W_{n+1}=(W_n+X_{n+1})^+$. Then $W_n$ has the same distribution as $\max_{0\le k\le n}S_k$. If $\mathbb{E}X_1<0$, then $W_n$ converges in distribution to the almost surely finite $\sup_{k\ge 0}S_k$; if $\mathbb{E}X_1\ge 0$ and $X_1$ is not identically $0$, then $\mathbb{P}(W_n>t)\to 1$ for every $t$.

**Theorem B1.9 (Kingman's bound).** In the setting of Theorem B1.8, if $\mathbb{E}X_1<0$ and $\mathrm{Var}(X_1)<\infty$, then
$$\mathbb{E}\sup_{k\ge 0}S_k\le \frac{\mathrm{Var}(X_1)}{2|\mathbb{E}X_1|}.$$

**Theorem B1.10 (Cramér–Lundberg ruin probability).** Let $X_1,X_2,\dots$ be i.i.d. and non-lattice with $\mathbb{E}X_1<0$, $S_n=\sum_{i=1}^n X_i$, and $\psi(\lambda)=\log\mathbb{E}e^{\lambda X_1}$; suppose there is $\lambda>0$ with $\psi(\lambda)=0$ and $\psi'(\lambda)<\infty$. Then there is a constant $c\in(0,1]$ such that, as $t\to\infty$,
$$\mathbb{P}\Big(\sup_{n\ge 0}S_n\ge t\Big)\sim c\,e^{-\lambda t}.$$
