---
title: "Stage 1: How Far an Independent Sum Deviates from Its Mean (A1–A3)"
series: "Main Line A: Concentration and Limits of Martingales"
order: 1
date: 2026-11-30
---

## A1 Probability of Deviating from the Mean (from Markov and Chebyshev to Chernoff)

### Core

**Theorem 1.1 (Markov's inequality).** If $X\ge 0$, then for every $t>0$,
$$\mathbb{P}(X\ge t)\le \frac{\mathbb{E}X}{t}.$$

**Theorem 1.2 (Chebyshev's inequality).** If $\mathrm{Var}(X)<\infty$, then for every $t>0$,
$$\mathbb{P}(|X-\mathbb{E}X|\ge t)\le \frac{\mathrm{Var}(X)}{t^2}.$$

**Theorem 1.3 (Cramér–Chernoff method).** Let $\psi_X(\lambda)=\log\mathbb{E}e^{\lambda X}$ be the log-moment generating function and $\psi_X^*(t)=\sup_{\lambda\ge 0}\{\lambda t-\psi_X(\lambda)\}$ the Cramér transform. Then for every $t\in\mathbb{R}$,
$$\mathbb{P}(X\ge t)\le e^{-\psi_X^*(t)}.$$
If $X_1,\dots,X_n$ are i.i.d. and $S_n=\sum_{i=1}^n X_i$, then
$$\mathbb{P}(S_n\ge nt)\le e^{-n\psi_{X_1}^*(t)}.$$

**Proposition 1.4 (Log-moment generating function and Cramér transform).** Let $\psi_X,\psi_X^*$ be as in Theorem 1.3.
- (i) $\{\lambda:\psi_X(\lambda)<\infty\}$ is an interval containing $0$; $\psi_X$ is convex on it and infinitely differentiable in its interior. If $0$ lies in its interior, then $\psi_X'(0)=\mathbb{E}X$ and $\psi_X''(0)=\mathrm{Var}(X)$.
- (ii) If $\mathbb{E}|X|<\infty$, then $\psi_X^*$ is convex, nonnegative, and nondecreasing. For $t\le\mathbb{E}X$, $\psi_X^*(t)=0$; for $t\ge\mathbb{E}X$,
$$\psi_X^*(t)=\sup_{\lambda\in\mathbb{R}}\{\lambda t-\psi_X(\lambda)\}.$$
- (iii) If $\lambda>0$ lies in the interior of $\{\lambda:\psi_X(\lambda)<\infty\}$ and $\psi_X'(\lambda)=t$, then $\psi_X^*(t)=\lambda t-\psi_X(\lambda)$.

### Extensions

**Theorem 1.5 (Paley–Zygmund inequality).** If $X\ge 0$ and $\mathbb{E}X^2<\infty$, then for every $\theta\in[0,1]$,
$$\mathbb{P}(X>\theta\,\mathbb{E}X)\ge (1-\theta)^2\frac{(\mathbb{E}X)^2}{\mathbb{E}X^2}.$$

**Theorem 1.6 (Bertsimas–Popescu optimal moment bounds).** Let $I\subseteq\mathbb{R}$ be a finite union of intervals, $\mu_0=1$, and let the vector $(\mu_0,\mu_1,\dots,\mu_d)$ lie in the interior of the moment cone. Then
$$
\sup\big\{\mathbb{P}(X\in I):\ \mathbb{E}X^j=\mu_j,\ j=1,\dots,d\big\}
=\min\Big\{\sum_{j=0}^d y_j\mu_j:\ \sum_{j=0}^d y_jx^j\ge \mathbb{1}\{x\in I\}\ \ \forall x\in\mathbb{R}\Big\},
$$
and the right-hand side can be reformulated as a semidefinite program.

**Theorem 1.7 (Scarf's distribution-free newsvendor; Gallego–Moon).** Let the demand $X\ge 0$ satisfy $\mathbb{E}X=\mu$ and $\mathrm{Var}(X)=\sigma^2$; let the price be $p$ and the unit cost $c$, with $0<c<p$; the expected cost of order quantity $q$ is
$$f(q)=\mathbb{E}\big[c(q-X)^++(p-c)(X-q)^+\big].$$
- (i) For every $q$, over all real-valued distributions with mean $\mu$ and variance $\sigma^2$,
$$\sup\ \mathbb{E}(X-q)^+=\frac{\sqrt{\sigma^2+(q-\mu)^2}-(q-\mu)}{2},$$
and the supremum is attained by a two-point distribution.
- (ii) If $\frac{p-c}{c}>\frac{\sigma^2}{\mu^2}$, then the optimal solution of $\min_q\sup_X f(q)$ is
$$q^*=\mu+\frac{\sigma}{2}\left(\sqrt{\frac{p-c}{c}}-\sqrt{\frac{c}{p-c}}\right);$$
otherwise $q^*=0$.

## A2 Concentration of Bounded Variables (Hoeffding's lemma and sub-Gaussianity)

### Core

**Theorem 2.1 (Hoeffding's lemma).** If $a\le X\le b$, then for every $\lambda\in\mathbb{R}$,
$$\log\mathbb{E}e^{\lambda X}\le \lambda\,\mathbb{E}X+\frac{\lambda^2(b-a)^2}{8}.$$

**Theorem 2.2 (Hoeffding's inequality).** Let $X_1,\dots,X_n$ be independent with $a_i\le X_i\le b_i$, and $S_n=\sum_{i=1}^n X_i$. Then for every $t>0$,
$$\mathbb{P}(S_n-\mathbb{E}S_n\ge t)\le \exp\left(-\frac{2t^2}{\sum_{i=1}^n(b_i-a_i)^2}\right),$$
$$\mathbb{P}(|S_n-\mathbb{E}S_n|\ge t)\le 2\exp\left(-\frac{2t^2}{\sum_{i=1}^n(b_i-a_i)^2}\right).$$

**Definition 2.3 (Sub-Gaussian variables).** If $\mathbb{E}X=0$ and for every $\lambda\in\mathbb{R}$,
$$\mathbb{E}e^{\lambda X}\le e^{\lambda^2\sigma^2/2},$$
we say that $X$ is sub-Gaussian with variance proxy $\sigma^2$. In this case $\mathrm{Var}(X)\le\sigma^2$, and for every $t>0$,
$$\mathbb{P}(|X|\ge t)\le 2e^{-t^2/(2\sigma^2)}.$$

**Theorem 2.4 (Equivalent characterizations of sub-Gaussian variables).** There is an absolute constant $C$ such that, whenever one of the following properties holds with parameter $K>0$, each of the others holds with parameter $CK$ (property (iv) additionally requires $\mathbb{E}X=0$):
- (i) for every $t\ge 0$, $\mathbb{P}(|X|\ge t)\le 2e^{-t^2/K^2}$;
- (ii) for every $p\ge 1$, $(\mathbb{E}|X|^p)^{1/p}\le K\sqrt{p}$;
- (iii) $\mathbb{E}e^{X^2/K^2}\le 2$;
- (iv) for every $\lambda\in\mathbb{R}$, $\mathbb{E}e^{\lambda X}\le e^{K^2\lambda^2}$.

Let $\|X\|_{\psi_2}=\inf\{K>0:\ \mathbb{E}e^{X^2/K^2}\le 2\}$.

**Theorem 2.5 (Sums of independent sub-Gaussian variables).** Let $X_1,\dots,X_n$ be independent, $X_i$ sub-Gaussian with variance proxy $\sigma_i^2$, and $S_n=\sum_{i=1}^n X_i$. Then $S_n$ is sub-Gaussian with variance proxy $\sum_{i=1}^n\sigma_i^2$, and hence
$$\mathbb{P}(|S_n|\ge t)\le 2\exp\left(-\frac{t^2}{2\sum_{i=1}^n\sigma_i^2}\right).$$
In terms of norms: if $X_1,\dots,X_n$ are independent with $\mathbb{E}X_i=0$, then
$$\|S_n\|_{\psi_2}^2\le C\sum_{i=1}^n\|X_i\|_{\psi_2}^2,$$
where $C$ is an absolute constant.

### Extensions

**Theorem 2.6 (Khintchine's inequality).** Let $X_1,\dots,X_n$ be independent with $\mathbb{P}(X_i=1)=\mathbb{P}(X_i=-1)=\frac12$, and let $w_1,\dots,w_n\in\mathbb{R}$. For every $p\in(0,\infty)$ there is a constant $C_p$ depending only on $p$ such that
$$C_p^{-1}\Big(\sum_{i=1}^n w_i^2\Big)^{1/2}\le \Big(\mathbb{E}\Big|\sum_{i=1}^n w_iX_i\Big|^p\Big)^{1/p}\le C_p\Big(\sum_{i=1}^n w_i^2\Big)^{1/2}.$$
For $p\ge 2$, the constant on the left can be taken to be $1$ and the constant on the right to be $C\sqrt{p}$, where $C$ is an absolute constant.

**Theorem 2.7 (Pinsker's inequality).** For probability measures $P,Q$ on the same space,
$$\sup_A|P(A)-Q(A)|\le \sqrt{\tfrac12\,\mathrm{KL}(P\,\|\,Q)},\qquad \mathrm{KL}(P\,\|\,Q)=\mathbb{E}_P\log\frac{dP}{dQ}.$$

**Theorem 2.8 (UCB regret bound; Auer–Cesa-Bianchi–Fischer).** Consider $m$ arms; the rewards of arm $k$ are i.i.d., take values in $[0,1]$, and have mean $\mu_k$. Let $\mu^*=\max_k\mu_k$ and $\Delta_k=\mu^*-\mu_k$. Let $N_k(s)$ and $\hat\mu_k(s)$ be the number of pulls and the sample mean of arm $k$ in the first $s$ rounds. UCB1 pulls each arm once and then, in round $s$, pulls
$$\arg\max_k\left\{\hat\mu_k(s-1)+\sqrt{\frac{2\log s}{N_k(s-1)}}\right\}.$$
Then for every $n$,
$$\sum_{k=1}^m\Delta_k\,\mathbb{E}N_k(n)\le \sum_{k:\Delta_k>0}\frac{8\log n}{\Delta_k}+\Big(1+\frac{\pi^2}{3}\Big)\sum_{k=1}^m\Delta_k.$$

**Theorem 2.9 (Sample complexity of data-driven inventory control; Levi–Roundy–Shmoys).** Let the distribution of the demand $X$ be unknown; let the price be $p$ and the unit cost $c$, with $0<c<p$; the expected cost of order quantity $q$ is
$$f(q)=\mathbb{E}\big[c(q-X)^++(p-c)(X-q)^+\big].$$
Let $X_1,\dots,X_n$ be i.i.d. samples of $X$, and let $\hat q$ solve the sample average approximation
$$\min_q\ \frac1n\sum_{i=1}^n\big[c(q-X_i)^++(p-c)(X_i-q)^+\big].$$
There is an absolute constant $C$ such that for every $\varepsilon\in(0,1]$ and $\delta\in(0,1)$, if
$$n\ge \frac{C\,p^2}{\varepsilon^2\min\{c,\,p-c\}^2}\log\frac{2}{\delta},$$
then with probability at least $1-\delta$, $f(\hat q)\le (1+\varepsilon)\min_q f(q)$.

## A3 Concentration under Small Variance (Bernstein and sub-exponentiality)

### Core

**Theorem 3.1 (Bernstein's inequality).** Let $X_1,\dots,X_n$ be independent with $\mathbb{E}X_i=0$ and $X_i\le b$; let $S_n=\sum_{i=1}^n X_i$ and $v=\sum_{i=1}^n\mathbb{E}X_i^2$. Then for every $t>0$,
$$\mathbb{P}(S_n\ge t)\le \exp\left(-\frac{t^2}{2(v+bt/3)}\right).$$

**Theorem 3.2 (Bennett's inequality).** Under the conditions of Theorem 3.1, for every $t>0$,
$$\mathbb{P}(S_n\ge t)\le \exp\left(-\frac{v}{b^2}\,h\Big(\frac{bt}{v}\Big)\right),\qquad h(u)=(1+u)\log(1+u)-u.$$

**Theorem 3.3 (Equivalent characterizations of sub-exponential variables).** There is an absolute constant $C$ such that, whenever one of the following properties holds with parameter $K>0$, each of the others holds with parameter $CK$ (property (iv) additionally requires $\mathbb{E}X=0$):
- (i) for every $t\ge 0$, $\mathbb{P}(|X|\ge t)\le 2e^{-t/K}$;
- (ii) for every $p\ge 1$, $(\mathbb{E}|X|^p)^{1/p}\le Kp$;
- (iii) $\mathbb{E}e^{|X|/K}\le 2$;
- (iv) for every $|\lambda|\le 1/K$, $\mathbb{E}e^{\lambda X}\le e^{K^2\lambda^2}$.

Let $\|X\|_{\psi_1}=\inf\{K>0:\ \mathbb{E}e^{|X|/K}\le 2\}$.

**Theorem 3.4 (Bernstein's inequality for sub-exponential sums).** Let $X_1,\dots,X_n$ be independent with $\mathbb{E}X_i=0$ and $\|X_i\|_{\psi_1}<\infty$, and $S_n=\sum_{i=1}^n X_i$. Then there is an absolute constant $C$ such that for every $t\ge 0$,
$$\mathbb{P}(|S_n|\ge t)\le 2\exp\left(-\frac1C\min\left\{\frac{t^2}{\sum_{i=1}^n\|X_i\|_{\psi_1}^2},\ \frac{t}{\max_i\|X_i\|_{\psi_1}}\right\}\right).$$

**Proposition 3.5 (Relation between sub-Gaussian and sub-exponential variables).** Let $\|X\|_{\psi_2}=\inf\{K>0:\ \mathbb{E}e^{X^2/K^2}\le 2\}$. For real-valued random variables $X,Y$,
$$\|X^2\|_{\psi_1}=\|X\|_{\psi_2}^2,\qquad \|XY\|_{\psi_1}\le \|X\|_{\psi_2}\|Y\|_{\psi_2},\qquad \|X-\mathbb{E}X\|_{\psi_1}\le C\|X\|_{\psi_1},$$
where $C$ is an absolute constant.

### Extensions

**Theorem 3.6 (Hanson–Wright inequality).** Let $X=(X_1,\dots,X_n)^\top$, where $X_1,\dots,X_n$ are independent with $\mathbb{E}X_i=0$ and $\|X_i\|_{\psi_2}\le K$; let $A\in\mathbb{R}^{n\times n}$, with Frobenius norm $\|A\|_F$ and operator norm $\|A\|$. Then there is an absolute constant $C$ such that for every $t\ge 0$,
$$\mathbb{P}\big(|X^\top AX-\mathbb{E}X^\top AX|\ge t\big)\le 2\exp\left(-\frac1C\min\left\{\frac{t^2}{K^4\|A\|_F^2},\ \frac{t}{K^2\|A\|}\right\}\right).$$
