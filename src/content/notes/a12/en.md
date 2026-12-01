---
title: "A12 Exact Exponents of Tail Probabilities (exponential martingales, change of measure, and large deviations)"
series: "Stage 5: Whether the Bounds Are Tight, and the Exact Scale of Fluctuations (A12–A13)"
seriesOrder: 5
order: 1
date: 2026-11-30
---

## Core

**Definition 12.1 (Exponential tilting).** Let $X$ be a real-valued random variable with $\psi(\lambda)=\log\mathbb{E}e^{\lambda X}<\infty$. The probability measure $\mathbb{P}_\lambda$ defined by
$$\frac{d\mathbb{P}_\lambda}{d\mathbb{P}}=e^{\lambda X-\psi(\lambda)}$$
is called the exponential tilting (Esscher transform) of $\mathbb{P}$. If $\lambda$ lies in the interior of $\{\lambda:\psi(\lambda)<\infty\}$, then $\mathbb{E}_\lambda X=\psi'(\lambda)$ and $\mathrm{Var}_\lambda(X)=\psi''(\lambda)$.

**Proposition 12.2 (Likelihood ratio martingale).** Let $X_1,X_2,\dots$ be i.i.d. under $\mathbb{P}$, $S_n=\sum_{i=1}^n X_i$, $\mathcal{F}_n=\sigma(X_1,\dots,X_n)$, and $\psi(\lambda)=\log\mathbb{E}e^{\lambda X_1}<\infty$. Let $\mathbb{P}_\lambda$ be the probability measure under which $X_1,X_2,\dots$ are i.i.d. with the tilted distribution of $X_1$. Then
$$L_n=e^{\lambda S_n-n\psi(\lambda)}=\frac{d\mathbb{P}_\lambda}{d\mathbb{P}}\Big|_{\mathcal{F}_n}$$
is a nonnegative martingale with mean $1$ under $\mathbb{P}$.

**Definition 12.3 (Large deviation principle).** Let $Z_1,Z_2,\dots$ be random elements of a metric space $\mathcal{X}$, and let $I:\mathcal{X}\to[0,\infty]$ be lower semicontinuous; if all level sets of $I$ are compact, $I$ is called a good rate function. If for every Borel set $\Gamma$,
$$-\inf_{x\in\Gamma^\circ}I(x)\le \liminf_{n\to\infty}\frac1n\log\mathbb{P}(Z_n\in\Gamma)\le \limsup_{n\to\infty}\frac1n\log\mathbb{P}(Z_n\in\Gamma)\le -\inf_{x\in\bar\Gamma}I(x),$$
then $(Z_n)$ satisfies the large deviation principle with rate function $I$, where $\Gamma^\circ$ and $\bar\Gamma$ are the interior and the closure of $\Gamma$.

**Theorem 12.4 (Cramér's theorem).** Let $X_1,X_2,\dots$ be i.i.d. real-valued random variables, $S_n=\sum_{i=1}^n X_i$, and $\psi(\lambda)=\log\mathbb{E}e^{\lambda X_1}$. Then $(S_n/n)$ satisfies the large deviation principle with rate function
$$\psi^*(x)=\sup_{\lambda\in\mathbb{R}}\{\lambda x-\psi(\lambda)\}.$$

**Theorem 12.5 (Gärtner–Ellis theorem).** Let $Z_1,Z_2,\dots$ take values in $\mathbb{R}^d$, and suppose that for every $\lambda\in\mathbb{R}^d$ the limit
$$\psi(\lambda)=\lim_{n\to\infty}\frac1n\log\mathbb{E}e^{n\langle\lambda,Z_n\rangle}$$
exists, is finite, and is differentiable in $\lambda$. Then $(Z_n)$ satisfies the large deviation principle with rate function $\psi^*(x)=\sup_{\lambda\in\mathbb{R}^d}\{\langle\lambda,x\rangle-\psi(\lambda)\}$.

**Theorem 12.6 (Sanov's theorem).** Let $X_1,X_2,\dots$ be i.i.d. with values in a finite set $\mathcal{X}$ and distribution $P$. Let the empirical distribution be $\hat P_n(x)=\frac1n\sum_{i=1}^n\mathbb{1}\{X_i=x\}$. Then, in the space of probability distributions on $\mathcal{X}$, $(\hat P_n)$ satisfies the large deviation principle with rate function
$$\mathrm{KL}(Q\,\|\,P)=\sum_{x\in\mathcal{X}}Q(x)\log\frac{Q(x)}{P(x)}.$$

## Extensions

**Theorem 12.7 (Contraction principle).** Let $(Z_n)$ satisfy the large deviation principle on $\mathcal{X}$ with good rate function $I$, and let $g:\mathcal{X}\to\mathcal{Y}$ be continuous, where $\mathcal{Y}$ is a metric space. Then $(g(Z_n))$ satisfies the large deviation principle with rate function $y\mapsto\inf\{I(x):\ g(x)=y\}$.

**Theorem 12.8 (Varadhan's lemma).** Let $(Z_n)$ satisfy the large deviation principle on $\mathcal{X}$ with good rate function $I$, and let $g:\mathcal{X}\to\mathbb{R}$ be bounded and continuous. Then
$$\lim_{n\to\infty}\frac1n\log\mathbb{E}e^{n\,g(Z_n)}=\sup_{x\in\mathcal{X}}\{g(x)-I(x)\}.$$

**Theorem 12.9 (Lower half of the law of the iterated logarithm).** Let $X_1,X_2,\dots$ be i.i.d. with $\mathbb{E}X_1=0$ and $\mathbb{E}X_1^2=\sigma^2\in(0,\infty)$, and $S_n=\sum_{i=1}^n X_i$. Then
$$\limsup_{n\to\infty}\frac{S_n}{\sqrt{2\sigma^2 n\log\log n}}\ge 1\quad\text{almost surely}.$$

**Theorem 12.10 (Lundberg's inequality).** Let $X_1,X_2,\dots$ be i.i.d. with $\mathbb{E}X_1<0$, $S_0=0$, $S_n=\sum_{i=1}^n X_i$, and $\psi(\lambda)=\log\mathbb{E}e^{\lambda X_1}$, and suppose there is $\lambda>0$ with $\psi(\lambda)=0$. Then for every $t\ge 0$,
$$\mathbb{P}\Big(\sup_{n\ge 0}S_n\ge t\Big)\le e^{-\lambda t}.$$

**Theorem 12.11 (Sequential probability ratio test and its optimality; Wald–Wolfowitz).** Let $X_1,X_2,\dots$ be i.i.d. with density $p_0$ under the null hypothesis $H_0$ and density $p_1$ under the alternative $H_1$; let $L_n=\prod_{i=1}^n\frac{p_1(X_i)}{p_0(X_i)}$. Given $0<A<1<B$, the SPRT stops at $\tau=\inf\{n:\ L_n\notin(A,B)\}$ and rejects $H_0$ if $L_\tau\ge B$. Let the two error probabilities be $\alpha=\mathbb{P}_0(L_\tau\ge B)$ and $\beta=\mathbb{P}_1(L_\tau\le A)$.
- (i) $\alpha\le 1/B$ and $\beta\le A$.
- (ii) Any sequential test whose error probabilities are at most $\alpha$ and $\beta$, respectively, has expected sample size under $H_0$ and under $H_1$ no smaller than that of this SPRT.

**Theorem 12.12 (Asymptotic efficiency of exponential tilting in rare-event simulation; Siegmund).** Let $X_1,X_2,\dots$, $S_n$, $\psi$, and $\lambda$ be as in Theorem 12.10, let $X_1$ be non-lattice, and let $\psi$ be finite in a neighborhood of $\lambda$. Let $\tau_t=\inf\{n:\ S_n\ge t\}$, and let $\mathbb{P}_\lambda$ be the probability measure such that $\frac{d\mathbb{P}_\lambda}{d\mathbb{P}}\big|_{\sigma(X_1,\dots,X_n)}=e^{\lambda S_n}$ for every $n$. Then $\tau_t<\infty$ almost surely under $\mathbb{P}_\lambda$, $Y_t=e^{-\lambda S_{\tau_t}}$ is an unbiased estimator of $\mathbb{P}(\tau_t<\infty)$, and
$$\lim_{t\to\infty}\frac{\log\mathbb{E}_\lambda Y_t^2}{\log\mathbb{P}(\tau_t<\infty)}=2.$$

**Theorem 12.13 (Exponential convergence of SAA; Kleywegt–Shapiro–Homem-de-Mello).** Let the feasible set $\mathcal{S}$ be finite, $g(s)=\mathbb{E}F(s,X)$, and suppose that for every $s\in\mathcal{S}$ the moment generating function of $F(s,X)$ is finite in a neighborhood of $0$. Let $X_1,\dots,X_n$ be i.i.d. samples of $X$, $\hat{\mathcal{S}}_n$ the set of minimizers of $\frac1n\sum_{i=1}^n F(s,X_i)$ over $\mathcal{S}$, and $\mathcal{S}^\varepsilon=\{s:\ g(s)\le\min_{\mathcal{S}}g+\varepsilon\}$. Then for every $\varepsilon>0$ there is $\gamma>0$ such that
$$\mathbb{P}\big(\hat{\mathcal{S}}_n\not\subseteq\mathcal{S}^\varepsilon\big)\le |\mathcal{S}|\,e^{-n\gamma}.$$
