---
title: "A4 给定历史的最优预测（条件期望与滤子）"
series: "阶段二：增量依赖历史时还剩什么结构（A4–A6）"
seriesOrder: 2
order: 1
date: 2026-11-30
---

## 核心

**定义 4.1（条件期望）** 设 $(\Omega,\mathcal{F},\mathbb{P})$ 为概率空间，$\mathcal{G}\subseteq\mathcal{F}$ 为子 σ-代数，$X$ 可积。若可积随机变量 $\mathbb{E}[X\mid\mathcal{G}]$ 是 $\mathcal{G}$-可测的，且对任意 $G\in\mathcal{G}$，
$$\mathbb{E}\big[X\mathbb{1}_G\big]=\mathbb{E}\big[\mathbb{E}[X\mid\mathcal{G}]\,\mathbb{1}_G\big],$$
称其为 $X$ 关于 $\mathcal{G}$ 的条件期望。

**定理 4.2（Radon–Nikodym 定理）** 设 $\mathbb{Q}$ 为 $(\Omega,\mathcal{G})$ 上的有限测度，且 $\mathbb{P}(G)=0$ 蕴含 $\mathbb{Q}(G)=0$。则存在几乎处处唯一的 $\mathcal{G}$-可测非负函数 $\frac{d\mathbb{Q}}{d\mathbb{P}}$，使对任意 $G\in\mathcal{G}$，
$$\mathbb{Q}(G)=\mathbb{E}\Big[\frac{d\mathbb{Q}}{d\mathbb{P}}\,\mathbb{1}_G\Big].$$
由此，对可积的 $X$，$\mathbb{E}[X\mid\mathcal{G}]$ 存在且几乎处处唯一。

**命题 4.3（条件期望的基本性质）** 设 $X,Z$ 可积，$\mathcal{H}\subseteq\mathcal{G}$。以下各式几乎处处成立。
- (i) 塔性质：$\mathbb{E}\big[\mathbb{E}[X\mid\mathcal{G}]\mid\mathcal{H}\big]=\mathbb{E}[X\mid\mathcal{H}]$。
- (ii) 提出已知因子：若 $Z$ 是 $\mathcal{G}$-可测的且 $XZ$ 可积，则 $\mathbb{E}[XZ\mid\mathcal{G}]=Z\,\mathbb{E}[X\mid\mathcal{G}]$。
- (iii) 独立性：记 $\sigma(X)$ 为 $X$ 生成的 σ-代数。若 $\sigma(X)$ 与 $\mathcal{G}$ 独立，则 $\mathbb{E}[X\mid\mathcal{G}]=\mathbb{E}X$。
- (iv) 条件 Jensen 不等式：若 $\phi$ 为凸函数且 $\phi(X)$ 可积，则 $\phi\big(\mathbb{E}[X\mid\mathcal{G}]\big)\le\mathbb{E}[\phi(X)\mid\mathcal{G}]$。

**定理 4.4（$L^2$ 正交投影刻画）** 若 $\mathbb{E}X^2<\infty$，则对任意平方可积的 $\mathcal{G}$-可测随机变量 $Z$，
$$\mathbb{E}\big[(X-\mathbb{E}[X\mid\mathcal{G}])\,Z\big]=0,\qquad \mathbb{E}\big[(X-\mathbb{E}[X\mid\mathcal{G}])^2\big]\le\mathbb{E}\big[(X-Z)^2\big].$$

**定理 4.5（条件形式的收敛定理）** 设 $X,X_1,X_2,\dots$ 可积。以下极限几乎处处成立。
- (i) 单调收敛：若 $0\le X_n\uparrow X$，则 $\mathbb{E}[X_n\mid\mathcal{G}]\uparrow\mathbb{E}[X\mid\mathcal{G}]$。
- (ii) Fatou 引理：若 $X_n\ge 0$，则 $\mathbb{E}[\liminf_n X_n\mid\mathcal{G}]\le\liminf_n\mathbb{E}[X_n\mid\mathcal{G}]$。
- (iii) 控制收敛：若 $X_n\to X$ 几乎处处，且存在可积的 $Z$ 使 $|X_n|\le Z$，则 $\mathbb{E}[X_n\mid\mathcal{G}]\to\mathbb{E}[X\mid\mathcal{G}]$。

## 延伸

**引理 4.6（Doob–Dynkin 引理）** 设 $Z$ 为取值于 $\mathbb{R}^d$ 的随机变量。实值随机变量 $X$ 是 $\sigma(Z)$-可测的，当且仅当存在 Borel 函数 $g$ 使 $X=g(Z)$。

**定理 4.7（Dynkin $\pi$-$\lambda$ 定理）** 称对有限交封闭的集族为 π-系，称含 $\Omega$ 且对补集和可数不交并封闭的集族为 λ-系。若 π-系 $\mathcal{P}$ 包含于 λ-系 $\mathcal{L}$，则 $\sigma(\mathcal{P})\subseteq\mathcal{L}$。
