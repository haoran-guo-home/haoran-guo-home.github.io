---
title: "Stage 4: Concentration of Martingales (A9–A11)"
series: "Main Line A: Concentration and Limits of Martingales"
order: 4
date: 2026-11-30
---

## A9 Concentration of Sums of Dependent Increments (Azuma–Hoeffding and Freedman inequalities)

### Core

**Lemma 9.1 (Conditional Hoeffding lemma).** Let $\mathcal{G}$ be a sub-σ-algebra, $\mathbb{E}[X\mid\mathcal{G}]=0$, and $a\le X\le b$, where $a,b$ are $\mathcal{G}$-measurable. Then for every $\lambda\in\mathbb{R}$,
$$\mathbb{E}\big[e^{\lambda X}\mid\mathcal{G}\big]\le e^{\lambda^2(b-a)^2/8}.$$

**Proposition 9.2 (Construction of exponential supermartingales).** Let $(M_n)_{n\ge 0}$ be a martingale with respect to a filtration $(\mathcal{F}_n)_{n\ge 0}$, $M_0=0$, and $\lambda\in\mathbb{R}$. If for every $k\ge 1$,
$$\log\mathbb{E}\big[e^{\lambda(M_k-M_{k-1})}\mid\mathcal{F}_{k-1}\big]\le \psi_k(\lambda),$$
where $\psi_k(\lambda)$ is $\mathcal{F}_{k-1}$-measurable, then $\big(\exp\big(\lambda M_n-\sum_{k=1}^n\psi_k(\lambda)\big)\big)_{n\ge 0}$ is a nonnegative supermartingale with initial value $1$.

**Theorem 9.3 (Azuma–Hoeffding inequality).** Let $(M_n)_{n\ge 0}$ be a martingale with $M_0=0$ and $|M_k-M_{k-1}|\le c_k$, where the $c_k$ are constants. Then for every $t>0$,
$$\mathbb{P}(M_n\ge t)\le \exp\left(-\frac{t^2}{2\sum_{k=1}^n c_k^2}\right),\qquad \mathbb{P}(|M_n|\ge t)\le 2\exp\left(-\frac{t^2}{2\sum_{k=1}^n c_k^2}\right).$$

**Theorem 9.4 (Freedman's inequality).** Let $(M_n)_{n\ge 0}$ be a martingale with respect to a filtration $(\mathcal{F}_n)_{n\ge 0}$, $M_0=0$, and $M_k-M_{k-1}\le b$ for a constant $b>0$. Let $\langle M\rangle_n=\sum_{k=1}^n\mathbb{E}\big[(M_k-M_{k-1})^2\mid\mathcal{F}_{k-1}\big]$. Then for every $t>0$ and $v>0$,
$$\mathbb{P}\big(\exists n:\ M_n\ge t,\ \langle M\rangle_n\le v\big)\le \exp\left(-\frac{t^2}{2(v+bt/3)}\right).$$

**Corollary 9.5 (Martingale Bernstein inequality).** Under the conditions of Theorem 9.4, if $\langle M\rangle_n\le v$ almost surely for a constant $v$, then for every $t>0$,
$$\mathbb{P}(M_n\ge t)\le \exp\left(-\frac{t^2}{2(v+bt/3)}\right).$$

### Extensions

**Theorem 9.6 (Rosenthal's inequality).** Let $(M_n)$ and $\langle M\rangle_n$ be as in Theorem 9.4 (no bound on the increments is needed). For every $p\ge 2$ there is a constant $C_p$ depending only on $p$ such that
$$\mathbb{E}|M_n|^p\le C_p\Big(\mathbb{E}\big[\langle M\rangle_n^{p/2}\big]+\sum_{k=1}^n\mathbb{E}|M_k-M_{k-1}|^p\Big).$$

## A10 Concentration of General Functions (Doob martingales and McDiarmid)

### Core

**Definition 10.1 (Doob martingale).** Let $X=(X_1,\dots,X_n)$ be a random vector and $f(X)$ integrable. Let $\mathcal{F}_0=\{\emptyset,\Omega\}$, $\mathcal{F}_k=\sigma(X_1,\dots,X_k)$, and
$$M_k=\mathbb{E}[f(X)\mid\mathcal{F}_k],\qquad k=0,1,\dots,n.$$
Then $(M_k)_{0\le k\le n}$ is a martingale with $M_0=\mathbb{E}f(X)$ and $M_n=f(X)$.

**Proposition 10.2 (Bounded differences imply bounded martingale differences).** Let $X_1,\dots,X_n$ be independent, and let $f$ satisfy the bounded differences condition: there are constants $c_1,\dots,c_n$ such that for every $k$ and all $x_1,\dots,x_n,x_k'$,
$$\big|f(x_1,\dots,x_k,\dots,x_n)-f(x_1,\dots,x_k',\dots,x_n)\big|\le c_k.$$
Then for the Doob martingale of Definition 10.1, $M_k-M_{k-1}$ lies in an interval of length at most $c_k$ whose endpoints are $\mathcal{F}_{k-1}$-measurable.

**Theorem 10.3 (McDiarmid's inequality).** Under the conditions of Proposition 10.2, for every $t>0$,
$$\mathbb{P}\big(f(X)-\mathbb{E}f(X)\ge t\big)\le \exp\left(-\frac{2t^2}{\sum_{k=1}^n c_k^2}\right),\qquad \mathbb{P}\big(|f(X)-\mathbb{E}f(X)|\ge t\big)\le 2\exp\left(-\frac{2t^2}{\sum_{k=1}^n c_k^2}\right).$$

### Extensions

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

## A11 Bounds Holding Uniformly over Time (time-uniform bounds)

### Core

**Theorem 11.1 (Ville's inequality).** Let $(W_n)_{n\ge 0}$ be a nonnegative supermartingale with $W_0=1$. Then for every $\delta\in(0,1)$,
$$\mathbb{P}\big(\exists n:\ W_n\ge 1/\delta\big)\le \delta.$$

**Theorem 11.2 (Line-crossing inequality).** Let $(M_n)_{n\ge 0}$ be a martingale with respect to a filtration $(\mathcal{F}_n)_{n\ge 0}$, $M_0=0$, and suppose that for every $k$ and $\lambda\in\mathbb{R}$,
$$\mathbb{E}\big[e^{\lambda(M_k-M_{k-1})}\mid\mathcal{F}_{k-1}\big]\le e^{\lambda^2\sigma^2/2}.$$
Then for every $\lambda>0$ and $\delta\in(0,1)$,
$$\mathbb{P}\left(\exists n:\ M_n\ge \frac{\log(1/\delta)}{\lambda}+\frac{\lambda\sigma^2}{2}\,n\right)\le \delta.$$

**Theorem 11.3 (Method of mixtures; Robbins).** Under the conditions of Theorem 11.2, for every $\rho>0$,
$$W_n=\sqrt{\frac{\rho}{n\sigma^2+\rho}}\,\exp\left(\frac{M_n^2}{2(n\sigma^2+\rho)}\right)$$
is a nonnegative supermartingale with initial value $1$; hence for every $\delta\in(0,1)$,
$$\mathbb{P}\left(\exists n:\ |M_n|\ge \sqrt{(n\sigma^2+\rho)\log\frac{n\sigma^2+\rho}{\rho\,\delta^2}}\right)\le \delta.$$

**Theorem 11.4 (Upper half of the law of the iterated logarithm).** Let $X_1,X_2,\dots$ be i.i.d. with $\mathbb{E}X_1=0$ and $\mathbb{E}X_1^2=\sigma^2<\infty$, and $S_n=\sum_{i=1}^n X_i$. Then
$$\limsup_{n\to\infty}\frac{S_n}{\sqrt{2\sigma^2 n\log\log n}}\le 1\quad\text{almost surely}.$$

### Extensions

**Theorem 11.5 (Confidence sequences; Darling–Robbins).** Let $X_1,X_2,\dots$ be i.i.d. with $\mathbb{E}X_1=\mu$, let $X_1-\mu$ be sub-Gaussian with variance proxy $\sigma^2$, and $S_n=\sum_{i=1}^n X_i$. Then for every $\delta\in(0,1)$,
$$\mathbb{P}\left(\forall n\ge 1:\ \Big|\frac{S_n}{n}-\mu\Big|\le \frac{\sigma}{n}\sqrt{(n+1)\log\frac{n+1}{\delta^2}}\right)\ge 1-\delta.$$
This sequence of intervals is called a $(1-\delta)$ confidence sequence for $\mu$.

**Theorem 11.6 (Time-uniform Chernoff bounds; Howard–Ramdas–McAuliffe–Sekhon).** Under the conditions of Theorem 11.2, there is an absolute constant $C$ such that for every $\delta\in(0,1)$, with probability at least $1-\delta$, for all $n\ge 1$,
$$M_n\le C\sigma\sqrt{n\big(\log\log(en)+\log(2/\delta)\big)}.$$

**Theorem 11.7 (de la Peña's self-normalized inequality).** Let $(M_n)_{n\ge 0}$ be a martingale with $M_0=0$ whose increments are conditionally symmetric about $0$, and let $[M]_n=\sum_{k=1}^n(M_k-M_{k-1})^2$. Then for every $x,y>0$,
$$\mathbb{P}\big(\exists n:\ M_n\ge x,\ [M]_n\le y\big)\le e^{-x^2/(2y)}.$$

**Theorem 11.8 (Self-normalized bound for linear bandits; Abbasi-Yadkori–Pál–Szepesvári).** Let $x_k\in\mathbb{R}^d$ be $\mathcal{F}_{k-1}$-measurable, $\varepsilon_k\in\mathbb{R}$ be $\mathcal{F}_k$-measurable, and $\mathbb{E}[e^{\lambda\varepsilon_k}\mid\mathcal{F}_{k-1}]\le e^{\lambda^2\sigma^2/2}$ for every $\lambda\in\mathbb{R}$. Let $\rho>0$, $\Sigma_n=\rho I+\sum_{k=1}^n x_kx_k^\top$, and $y_n=\sum_{k=1}^n\varepsilon_kx_k$. Then for every $\delta\in(0,1)$, with probability at least $1-\delta$, for all $n\ge 0$,
$$y_n^\top\Sigma_n^{-1}y_n\le 2\sigma^2\log\frac{\det(\Sigma_n)^{1/2}}{\rho^{d/2}\,\delta}.$$

**Definition 11.9 (e-process).** Let $\mathcal{P}$ be a family of probability measures (the null hypothesis). A nonnegative adapted process $(W_n)_{n\ge 0}$ is an e-process for $\mathcal{P}$ if $\mathbb{E}_P W_\tau\le 1$ for every $P\in\mathcal{P}$ and every almost surely finite stopping time $\tau$.

**Theorem 11.10 (Testing by betting).** Let $X_n\in[0,1]$, and let the null hypothesis be $\mathbb{E}[X_n\mid\mathcal{F}_{n-1}]=\mu$ for every $n$. If $(\lambda_n)$ is predictable with $\lambda_n\in\big[-\frac{1}{1-\mu},\frac{1}{\mu}\big]$, then
$$W_n=\prod_{k=1}^n\big(1+\lambda_k(X_k-\mu)\big)$$
is a nonnegative martingale with initial value $1$ under the null; hence it is an e-process, and $\mathbb{P}\big(\exists n:\ W_n\ge 1/\delta\big)\le\delta$.

**Theorem 11.11 (Always-valid p-values for A/B testing; Johari–Koomen–Pekelis–Walsh).** Let $X_1,X_2,\dots$ be i.i.d. $N(\mu,\sigma^2)$ with $\sigma^2$ known, let the null hypothesis be $\mu=\mu_0$, and $S_n=\sum_{i=1}^n X_i$. For $\rho>0$, let
$$W_n=\sqrt{\frac{\rho}{n\sigma^2+\rho}}\,\exp\left(\frac{(S_n-n\mu_0)^2}{2(n\sigma^2+\rho)}\right),\qquad p_n=\min\Big\{1,\ \frac{1}{\max_{0\le k\le n}W_k}\Big\}.$$
Then under the null, for every stopping time $\tau$ and $\delta\in(0,1)$, $\mathbb{P}(p_\tau\le\delta)\le\delta$; that is, $(p_n)$ is an always-valid p-value.
