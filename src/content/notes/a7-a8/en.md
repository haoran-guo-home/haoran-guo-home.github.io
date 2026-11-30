---
title: "Stage 3: From a Single Time to the Whole Path (A7–A8)"
series: "Main Line A: Concentration and Limits of Martingales"
order: 3
date: 2026-11-30
---

## A7 Maximal Deviation along the Whole Path (maximal inequalities)

### Core

**Theorem 7.1 (Doob's maximal inequality).** Let $(X_n)_{n\ge 0}$ be a submartingale with respect to a filtration $(\mathcal{F}_n)_{n\ge 0}$. Then for every $t>0$,
$$t\,\mathbb{P}\Big(\max_{0\le k\le n}X_k\ge t\Big)\le \mathbb{E}X_n^+.$$

**Theorem 7.2 (Doob's $L^p$ inequality).** Let $(X_n)_{n\ge 0}$ be a martingale and $p>1$. Then
$$\Big(\mathbb{E}\max_{0\le k\le n}|X_k|^p\Big)^{1/p}\le \frac{p}{p-1}\big(\mathbb{E}|X_n|^p\big)^{1/p}.$$

**Theorem 7.3 (Ville's inequality).** Let $(X_n)_{n\ge 0}$ be a nonnegative supermartingale. Then for every $t>0$,
$$\mathbb{P}\Big(\sup_{n\ge 0}X_n\ge t\Big)\le \frac{\mathbb{E}X_0}{t}.$$

**Theorem 7.4 (Kolmogorov's maximal inequality).** Let $X_1,\dots,X_n$ be independent with $\mathbb{E}X_i=0$ and $\mathbb{E}X_i^2<\infty$, and $S_k=\sum_{i=1}^k X_i$. Then for every $t>0$,
$$\mathbb{P}\Big(\max_{1\le k\le n}|S_k|\ge t\Big)\le \frac{\mathbb{E}S_n^2}{t^2}.$$

### Extensions

**Theorem 7.5 (Doob's $L\log L$ inequality).** Let $(X_n)_{n\ge 0}$ be a submartingale and $\log^+x=\max\{\log x,0\}$. Then
$$\mathbb{E}\Big[\max_{0\le k\le n}X_k^+\Big]\le \frac{e}{e-1}\Big(1+\mathbb{E}\big[X_n^+\log^+X_n^+\big]\Big).$$

**Theorem 7.6 (Lévy's inequality).** Let $X_1,\dots,X_n$ be independent, each $X_i$ having the same distribution as $-X_i$, and $S_k=\sum_{i=1}^k X_i$. Then for every $t>0$,
$$\mathbb{P}\Big(\max_{1\le k\le n}S_k\ge t\Big)\le 2\,\mathbb{P}(S_n\ge t).$$

**Theorem 7.7 (Burkholder–Davis–Gundy inequality).** Let $(M_n)_{n\ge 0}$ be a martingale with $M_0=0$, and let $[M]_n=\sum_{k=1}^n(M_k-M_{k-1})^2$. For every $p\ge 1$ there is a constant $C_p$ depending only on $p$ such that
$$C_p^{-1}\,\mathbb{E}\big[[M]_n^{p/2}\big]\le \mathbb{E}\Big[\max_{0\le k\le n}|M_k|^p\Big]\le C_p\,\mathbb{E}\big[[M]_n^{p/2}\big].$$

## A8 Convergence of Long-Run Averages (martingale convergence theorem and martingale strong law)

### Core

**Theorem 8.1 (Doob's upcrossing inequality).** Let $(X_n)_{n\ge 0}$ be a submartingale and $a<b$. Let $U_n$ be the number of upcrossings of $X_0,\dots,X_n$ from at most $a$ to at least $b$. Then
$$(b-a)\,\mathbb{E}U_n\le \mathbb{E}(X_n-a)^+-\mathbb{E}(X_0-a)^+.$$

**Theorem 8.2 (Doob's martingale convergence theorem).** Let $(X_n)_{n\ge 0}$ be a martingale, supermartingale, or submartingale with $\sup_n\mathbb{E}|X_n|<\infty$. Then there is an integrable $X_\infty$ such that $X_n\to X_\infty$ almost surely.

**Theorem 8.3 ($L^1$ convergence and closure of uniformly integrable martingales).** Let $(X_n)_{n\ge 0}$ be a martingale with respect to a filtration $(\mathcal{F}_n)_{n\ge 0}$, and suppose it is uniformly integrable, i.e., $\lim_{K\to\infty}\sup_n\mathbb{E}\big[|X_n|\,\mathbb{1}\{|X_n|>K\}\big]=0$. Then $X_n$ converges almost surely and in $L^1$ to some $X_\infty$, and $X_n=\mathbb{E}[X_\infty\mid\mathcal{F}_n]$. Conversely, for every integrable $X$, $\big(\mathbb{E}[X\mid\mathcal{F}_n]\big)$ is a uniformly integrable martingale.

**Theorem 8.4 (Convergence of square-integrable martingales).** Let $(M_n)_{n\ge 0}$ be a martingale with respect to a filtration $(\mathcal{F}_n)_{n\ge 0}$, with $\mathbb{E}M_n^2<\infty$ for every $n$. Let
$$\langle M\rangle_n=\sum_{k=1}^n\mathbb{E}\big[(M_k-M_{k-1})^2\mid\mathcal{F}_{k-1}\big],\qquad \langle M\rangle_\infty=\lim_{n\to\infty}\langle M\rangle_n.$$
Then on the event $\{\langle M\rangle_\infty<\infty\}$, $M_n$ converges almost surely to a finite limit.

**Lemma 8.5 (Kronecker's lemma).** Let $0<b_n\uparrow\infty$ and $x_n\in\mathbb{R}$. If $\sum_{n\ge 1}x_n/b_n$ converges, then
$$\frac{1}{b_n}\sum_{k=1}^n x_k\to 0.$$

**Theorem 8.6 (Martingale strong law of large numbers).** Let $(M_n)$ and $\langle M\rangle$ be as in Theorem 8.4. Then on the event $\{\langle M\rangle_\infty=\infty\}$,
$$\frac{M_n}{\langle M\rangle_n}\to 0\quad\text{almost surely}.$$

### Extensions

**Theorem 8.7 (Lévy's upward theorem and 0-1 law).** Let $X$ be integrable and $\mathcal{F}_\infty=\sigma\big(\bigcup_n\mathcal{F}_n\big)$. Then
$$\mathbb{E}[X\mid\mathcal{F}_n]\to\mathbb{E}[X\mid\mathcal{F}_\infty]$$
almost surely and in $L^1$. In particular, for every $G\in\mathcal{F}_\infty$, $\mathbb{E}[\mathbb{1}_G\mid\mathcal{F}_n]\to\mathbb{1}_G$ almost surely.

**Theorem 8.8 (Backward martingale convergence theorem).** Let $\mathcal{G}_0\supseteq\mathcal{G}_1\supseteq\cdots$ be a decreasing sequence of σ-algebras and $X$ integrable. Then
$$\mathbb{E}[X\mid\mathcal{G}_n]\to\mathbb{E}\Big[X\ \Big|\ \bigcap_{n}\mathcal{G}_n\Big]$$
almost surely and in $L^1$.

**Theorem 8.9 (Conditional Borel–Cantelli lemma).** Let $G_n\in\mathcal{F}_n$ for every $n\ge 1$. Then, almost surely,
$$\{G_n\ \text{occurs infinitely often}\}=\Big\{\sum_{n\ge 1}\mathbb{E}[\mathbb{1}_{G_n}\mid\mathcal{F}_{n-1}]=\infty\Big\}.$$

**Theorem 8.10 (Kolmogorov's three-series theorem).** Let $X_1,X_2,\dots$ be independent and $K>0$. Then $\sum_{n\ge 1}X_n$ converges almost surely if and only if the following three series all converge:
$$\sum_{n\ge 1}\mathbb{P}(|X_n|>K),\qquad \sum_{n\ge 1}\mathbb{E}\big[X_n\mathbb{1}\{|X_n|\le K\}\big],\qquad \sum_{n\ge 1}\mathrm{Var}\big(X_n\mathbb{1}\{|X_n|\le K\}\big).$$

**Theorem 8.11 (Riesz decomposition).** Let $(X_n)_{n\ge 0}$ be a supermartingale with $\inf_n\mathbb{E}X_n>-\infty$. Then $X_n$ admits a unique decomposition $X_n=Y_n+Z_n$, where $(Y_n)$ is a martingale and $(Z_n)$ is a nonnegative supermartingale with $\mathbb{E}Z_n\to 0$.

**Theorem 8.12 (Robbins–Siegmund theorem).** Let $X_n,\alpha_n,\beta_n,\gamma_n$ be nonnegative and $\mathcal{F}_n$-measurable, and suppose that
$$\mathbb{E}[X_{n+1}\mid\mathcal{F}_n]\le (1+\alpha_n)X_n+\beta_n-\gamma_n.$$
Then on the event $\big\{\sum_n\alpha_n<\infty,\ \sum_n\beta_n<\infty\big\}$, $X_n$ converges almost surely to a finite limit and $\sum_n\gamma_n<\infty$.

**Theorem 8.13 (Robbins–Monro stochastic approximation).** Let $h:\mathbb{R}\to\mathbb{R}$ be continuous, with $(\theta-\theta^*)h(\theta)>0$ for every $\theta\neq\theta^*$ and $|h(\theta)|\le K(1+|\theta|)$. Consider the iteration
$$\theta_{n+1}=\theta_n-\eta_n\big(h(\theta_n)+\varepsilon_{n+1}\big),$$
where the step sizes $\eta_n>0$ satisfy $\sum_n\eta_n=\infty$ and $\sum_n\eta_n^2<\infty$; $(\varepsilon_n)$ is adapted with $\mathbb{E}[\varepsilon_{n+1}\mid\mathcal{F}_n]=0$ and $\mathbb{E}[\varepsilon_{n+1}^2\mid\mathcal{F}_n]\le K$. Then $\theta_n\to\theta^*$ almost surely.
