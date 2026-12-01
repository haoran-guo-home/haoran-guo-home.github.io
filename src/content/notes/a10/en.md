---
title: "A10 Concentration of General Functions (Doob martingales and McDiarmid)"
series: "Stage 4: Concentration of Martingales (A9–A11)"
seriesOrder: 4
order: 2
date: 2026-11-30
---

## Core

**Definition 10.1 (Doob martingale).** Let $X=(X_1,\dots,X_n)$ be a random vector and $f(X)$ integrable. Let $\mathcal{F}_0=\{\emptyset,\Omega\}$, $\mathcal{F}_k=\sigma(X_1,\dots,X_k)$, and
$$M_k=\mathbb{E}[f(X)\mid\mathcal{F}_k],\qquad k=0,1,\dots,n.$$
Then $(M_k)_{0\le k\le n}$ is a martingale with $M_0=\mathbb{E}f(X)$ and $M_n=f(X)$.

**Proposition 10.2 (Bounded differences imply bounded martingale differences).** Let $X_1,\dots,X_n$ be independent, and let $f$ satisfy the bounded differences condition: there are constants $c_1,\dots,c_n$ such that for every $k$ and all $x_1,\dots,x_n,x_k'$,
$$\big|f(x_1,\dots,x_k,\dots,x_n)-f(x_1,\dots,x_k',\dots,x_n)\big|\le c_k.$$
Then for the Doob martingale of Definition 10.1, $M_k-M_{k-1}$ lies in an interval of length at most $c_k$ whose endpoints are $\mathcal{F}_{k-1}$-measurable.

**Theorem 10.3 (McDiarmid's inequality).** Under the conditions of Proposition 10.2, for every $t>0$,
$$\mathbb{P}\big(f(X)-\mathbb{E}f(X)\ge t\big)\le \exp\left(-\frac{2t^2}{\sum_{k=1}^n c_k^2}\right),\qquad \mathbb{P}\big(|f(X)-\mathbb{E}f(X)|\ge t\big)\le 2\exp\left(-\frac{2t^2}{\sum_{k=1}^n c_k^2}\right).$$

## Extensions

**Theorem 10.4 (Efron–Stein inequality).** Let the components of $X=(X_1,\dots,X_n)$ be independent and $f(X)$ square-integrable. Let $X_k'$ have the same distribution as $X_k$, with $X_1',\dots,X_n',X_1,\dots,X_n$ mutually independent, and let $X^{(k)}=(X_1,\dots,X_{k-1},X_k',X_{k+1},\dots,X_n)$. Then
$$\mathrm{Var}\big(f(X)\big)\le \frac12\sum_{k=1}^n\mathbb{E}\Big[\big(f(X)-f(X^{(k)})\big)^2\Big].$$

**Theorem 10.5 (Entropy method).** For a nonnegative random variable $Y$, let $\mathrm{Ent}(Y)=\mathbb{E}[Y\log Y]-\mathbb{E}Y\log\mathbb{E}Y$.
- (i) Tensorization: let the components of $X=(X_1,\dots,X_n)$ be independent, $Y$ a nonnegative function of $X$, and $\mathrm{Ent}^{(k)}(Y)$ the entropy computed with respect to $X_k$ alone, with the other components held fixed. Then $\mathrm{Ent}(Y)\le \mathbb{E}\sum_{k=1}^n\mathrm{Ent}^{(k)}(Y)$.
- (ii) Herbst's argument: if for every $\lambda>0$, $\mathrm{Ent}\big(e^{\lambda f(X)}\big)\le \frac{\lambda^2\sigma^2}{2}\,\mathbb{E}e^{\lambda f(X)}$, then for every $t>0$, $\mathbb{P}\big(f(X)-\mathbb{E}f(X)\ge t\big)\le e^{-t^2/(2\sigma^2)}$.

**Theorem 10.6 (Gaussian log-Sobolev inequality; Gross).** Let $G=(G_1,\dots,G_n)$, where $G_1,\dots,G_n$ are independent $N(0,1)$, and let $f:\mathbb{R}^n\to\mathbb{R}$ be continuously differentiable. Then
$$\mathrm{Ent}\big(f(G)^2\big)\le 2\,\mathbb{E}\|\nabla f(G)\|^2.$$

**Theorem 10.7 (Gaussian concentration for Lipschitz functions; Tsirelson–Ibragimov–Sudakov).** Let $G$ be as in Theorem 10.6 and $f:\mathbb{R}^n\to\mathbb{R}$ be $L$-Lipschitz with respect to the Euclidean distance. Then for every $t>0$,
$$\mathbb{P}\big(f(G)-\mathbb{E}f(G)\ge t\big)\le e^{-t^2/(2L^2)}.$$

**Theorem 10.8 (Empirical Bernstein inequality; Maurer–Pontil).** Let $X_1,\dots,X_n$ be i.i.d. with values in $[0,1]$, $n\ge 2$, $S_n=\sum_{i=1}^n X_i$, and let the sample variance be $V_n=\frac{1}{n(n-1)}\sum_{1\le i<j\le n}(X_i-X_j)^2$. Then for every $\delta\in(0,1)$, with probability at least $1-\delta$,
$$\mathbb{E}X_1-\frac{S_n}{n}\le \sqrt{\frac{2V_n\log(2/\delta)}{n}}+\frac{7\log(2/\delta)}{3(n-1)}.$$

**Theorem 10.9 (Talagrand's convex distance inequality).** Let the components of $X=(X_1,\dots,X_n)$ be independent. For a measurable set $A$ in the product space and a point $x$, define
$$d_T(x,A)=\sup\Big\{\inf_{y\in A}\sum_{i:\,x_i\ne y_i}w_i:\ w_i\ge 0,\ \sum_{i=1}^n w_i^2=1\Big\}.$$
Then for every $t>0$,
$$\mathbb{P}(X\in A)\,\mathbb{P}\big(d_T(X,A)\ge t\big)\le e^{-t^2/4}.$$

**Theorem 10.10 (Beardwood–Halton–Hammersley theorem).** Let $X_1,X_2,\dots$ be i.i.d. uniform on $[0,1]^2$, and let $T_n$ be the length of the shortest tour through $X_1,\dots,X_n$. Then there is a constant $\beta\in(0,\infty)$ such that
$$\frac{T_n}{\sqrt{n}}\to\beta\quad\text{almost surely}.$$

**Theorem 10.11 (Concentration for random TSP and bin packing; Rhee–Talagrand).**
- (i) Let $T_n$ be as in Theorem 10.10. Then there is an absolute constant $C$ such that for every $t>0$, $\mathbb{P}\big(|T_n-\mathbb{E}T_n|\ge t\big)\le Ce^{-t^2/C}$.
- (ii) Let item sizes $X_1,\dots,X_n$ be independent with values in $[0,1]$, and let $B_n$ be the minimum number of unit-capacity bins needed to pack them. Then for every $t>0$, $\mathbb{P}\big(|B_n-\mathbb{E}B_n|\ge t\big)\le 2e^{-2t^2/n}$.
