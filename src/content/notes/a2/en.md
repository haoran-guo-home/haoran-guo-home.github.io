---
title: "A2 Concentration of Bounded Variables (Hoeffding's lemma and sub-Gaussianity)"
series: "Stage 1: How Far an Independent Sum Deviates from Its Mean (A1–A3)"
seriesOrder: 1
order: 2
date: 2026-11-30
---

## Core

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

## Extensions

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
