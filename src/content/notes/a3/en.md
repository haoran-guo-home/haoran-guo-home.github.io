---
title: "A3 Concentration under Small Variance (Bernstein and sub-exponentiality)"
series: "Stage 1: How Far an Independent Sum Deviates from Its Mean (A1–A3)"
seriesOrder: 1
order: 3
date: 2026-11-30
---

## Core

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

## Extensions

**Theorem 3.6 (Hanson–Wright inequality).** Let $X=(X_1,\dots,X_n)^\top$, where $X_1,\dots,X_n$ are independent with $\mathbb{E}X_i=0$ and $\|X_i\|_{\psi_2}\le K$; let $A\in\mathbb{R}^{n\times n}$, with Frobenius norm $\|A\|_F$ and operator norm $\|A\|$. Then there is an absolute constant $C$ such that for every $t\ge 0$,
$$\mathbb{P}\big(|X^\top AX-\mathbb{E}X^\top AX|\ge t\big)\le 2\exp\left(-\frac1C\min\left\{\frac{t^2}{K^4\|A\|_F^2},\ \frac{t}{K^2\|A\|}\right\}\right).$$
