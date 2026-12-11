---
title: "A1 Markov、Chebyshev 到 Chernoff"
series: "鞅的集中与极限"
seriesOrder: 1
order: 1
date: 2026-11-30
---

## 核心

**定理 1.1（Markov 不等式）** 若 $X\ge 0$，则对任意 $t>0$，
$$\mathbb{P}(X\ge t)\le \frac{\mathbb{E}X}{t}.$$

**定理 1.2（Chebyshev 不等式）** 若 $\mathrm{Var}(X)<\infty$，则对任意 $t>0$，
$$\mathbb{P}(|X-\mathbb{E}X|\ge t)\le \frac{\mathrm{Var}(X)}{t^2}.$$

**定理 1.3（Cramér–Chernoff 方法）** 记对数矩母函数 $\psi_X(\lambda)=\log\mathbb{E}e^{\lambda X}$，Cramér 变换 $$\psi_X^*(t)=\sup_{\lambda\ge 0}\{\lambda t-\psi_X(\lambda)\}$$。则对任意 $t\in\mathbb{R}$，
$$\mathbb{P}(X\ge t)\le e^{-\psi_X^*(t)}.$$
若 $X_1,\dots,X_n$ 独立同分布，$S_n=\sum_{i=1}^n X_i$，则
$$\mathbb{P}(S_n\ge nt)\le e^{-n\psi_{X_1}^*(t)}.$$

![Markov、Chebyshev、Chernoff 上界与示性函数](/notes/a1/bounds.svg)

*定理 1.1–1.3：Markov、Chebyshev 与 Chernoff 上界*

**命题 1.4（对数矩母函数与 Cramér 变换）** 设 $\psi_X,\psi_X^*$ 如定理 1.3。
- (i) $\{\lambda:\psi_X(\lambda)<\infty\}$ 是包含 $0$ 的区间，$\psi_X$ 在其上是凸函数，在其内部无穷可微。若 $0$ 在其内部，则 $\psi_X'(0)=\mathbb{E}X$，$\psi_X''(0)=\mathrm{Var}(X)$。
- (ii) 若 $\mathbb{E}|X|<\infty$，则 $\psi_X^*$ 凸、非负、非减。当 $t\le\mathbb{E}X$ 时 $\psi_X^*(t)=0$；当 $t\ge\mathbb{E}X$ 时，
$$\psi_X^*(t)=\sup_{\lambda\in\mathbb{R}}\{\lambda t-\psi_X(\lambda)\}.$$
- (iii) 若 $\lambda>0$ 位于 $\{\lambda:\psi_X(\lambda)<\infty\}$ 的内部且 $\psi_X'(\lambda)=t$，则 $\psi_X^*(t)=\lambda t-\psi_X(\lambda)$。

## 延伸

**定理 1.5（Paley–Zygmund 不等式）** 若 $X\ge 0$，$\mathbb{E}X^2<\infty$，则对任意 $\theta\in[0,1]$，
$$\mathbb{P}(X>\theta\,\mathbb{E}X)\ge (1-\theta)^2\frac{(\mathbb{E}X)^2}{\mathbb{E}X^2}.$$

**定理 1.6（Bertsimas–Popescu 最优矩界）** 设 $I\subseteq\mathbb{R}$ 为有限个区间的并，$\mu_0=1$，向量 $(\mu_0,\mu_1,\dots,\mu_d)$ 位于矩锥内部。则
$$
\sup\big\{\mathbb{P}(X\in I):\ \mathbb{E}X^j=\mu_j,\ j=1,\dots,d\big\}
=\min\Big\{\sum_{j=0}^d y_j\mu_j:\ \sum_{j=0}^d y_jx^j\ge \mathbb{1}\{x\in I\}\ \ \forall x\in\mathbb{R}\Big\},
$$
且右端可化为半定规划。

![定理 1.6：最优多项式上界与最坏分布](/notes/a1/moment-bound.svg)

*定理 1.6：最优多项式上界与最坏分布*

**定理 1.7（Scarf 界）** 设 $q\in\mathbb{R}$。在均值为 $\mu$、方差为 $\sigma^2$ 的全体实值随机变量 $X$ 中，
$$\sup\ \mathbb{E}(X-q)^+=\frac{\sqrt{\sigma^2+(q-\mu)^2}-(q-\mu)}{2},$$
上确界由两点分布达到。

![定理 1.7：二次上界与两点最坏分布](/notes/a1/scarf.svg)

*定理 1.7：二次上界与两点最坏分布*
