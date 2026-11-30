---
title: "阶段二：增量依赖历史时还剩什么结构（A4–A6）"
series: "主线 A：鞅的集中与极限"
order: 2
date: 2026-11-30
---

## A4 给定历史的最优预测（条件期望与滤子）

### 核心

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

### 延伸

**引理 4.6（Doob–Dynkin 引理）** 设 $Z$ 为取值于 $\mathbb{R}^d$ 的随机变量。实值随机变量 $X$ 是 $\sigma(Z)$-可测的，当且仅当存在 Borel 函数 $g$ 使 $X=g(Z)$。

**定理 4.7（Dynkin $\pi$-$\lambda$ 定理）** 称对有限交封闭的集族为 π-系，称含 $\Omega$ 且对补集和可数不交并封闭的集族为 λ-系。若 π-系 $\mathcal{P}$ 包含于 λ-系 $\mathcal{L}$，则 $\sigma(\mathcal{P})\subseteq\mathcal{L}$。

## A5 漂移与噪声的分解（鞅、上鞅与 Doob 分解）

### 核心

**定义 5.1（滤子、适应过程与可料过程）** 称 σ-代数列 $\mathcal{F}_0\subseteq\mathcal{F}_1\subseteq\cdots\subseteq\mathcal{F}$ 为滤子 $(\mathcal{F}_n)_{n\ge 0}$。若每个 $X_n$ 是 $\mathcal{F}_n$-可测的，称 $(X_n)_{n\ge 0}$ 是适应的；若每个 $H_n$ 是 $\mathcal{F}_{n-1}$-可测的，称 $(H_n)_{n\ge 1}$ 是可料的。

**定义 5.2（鞅、上鞅与下鞅）** 设 $(X_n)_{n\ge 0}$ 适应且每个 $X_n$ 可积。若对任意 $n\ge 1$，
$$\mathbb{E}[X_n\mid\mathcal{F}_{n-1}]=X_{n-1}\quad(\text{相应地}\ \le,\ \ge),$$
称 $(X_n)$ 为鞅（相应地，上鞅、下鞅）。

**定理 5.3（Doob 分解定理）** 设 $(X_n)_{n\ge 0}$ 适应且每个 $X_n$ 可积。则 $X_n$ 可以几乎处处唯一地分解为 $X_n=X_0+M_n+A_n$，其中 $(M_n)$ 为鞅，$M_0=0$；$(A_n)$ 可料，$A_0=0$，且
$$A_n=\sum_{k=1}^n\mathbb{E}[X_k-X_{k-1}\mid\mathcal{F}_{k-1}].$$
$(X_n)$ 为上鞅当且仅当 $(A_n)$ 非增。

**定理 5.4（鞅变换）** 设 $(X_n)$ 为鞅，$(H_n)_{n\ge 1}$ 可料且有界。则
$$(H\cdot X)_n=\sum_{k=1}^n H_k(X_k-X_{k-1})$$
为鞅。

**命题 5.5（凸函数作用于鞅）** 设 $(X_n)$ 为鞅，$\phi$ 为凸函数，且每个 $\phi(X_n)$ 可积。则 $(\phi(X_n))$ 为下鞅。

**命题 5.6（鞅差的正交性）** 设 $(M_n)$ 为鞅，且每个 $\mathbb{E}M_n^2<\infty$。则 $M_0,\ M_1-M_0,\ M_2-M_1,\dots$ 两两正交，从而
$$\mathbb{E}M_n^2=\mathbb{E}M_0^2+\sum_{k=1}^n\mathbb{E}\big[(M_k-M_{k-1})^2\big].$$

**定理 5.7（可料二次变差）** 设 $(M_n)$ 为鞅，且每个 $\mathbb{E}M_n^2<\infty$。记
$$\langle M\rangle_n=\sum_{k=1}^n\mathbb{E}\big[(M_k-M_{k-1})^2\mid\mathcal{F}_{k-1}\big],\qquad \langle M\rangle_0=0.$$
则 $(\langle M\rangle_n)$ 可料、非减，且 $(M_n^2-\langle M\rangle_n)$ 为鞅。

## A6 随机时刻停止时的公平性（停时与可选停时定理）

### 核心

**定义 6.1（停时与 $\mathcal{F}_\tau$）** 设 $(\mathcal{F}_n)_{n\ge 0}$ 为滤子。取值于 $\{0,1,2,\dots\}\cup\{\infty\}$ 的随机变量 $\tau$ 若对任意 $n$ 满足 $\{\tau\le n\}\in\mathcal{F}_n$，称为停时。记
$$\mathcal{F}_\tau=\big\{G\in\mathcal{F}:\ G\cap\{\tau\le n\}\in\mathcal{F}_n,\ \forall n\big\}.$$

**定理 6.2（停止过程）** 设 $(X_n)$ 为鞅，$\tau$ 为停时。则 $(X_{n\wedge\tau})_{n\ge 0}$ 为鞅。

**定义 6.3（一致可积）** 称随机变量序列 $(X_n)$ 一致可积，若
$$\lim_{K\to\infty}\ \sup_n\ \mathbb{E}\big[|X_n|\,\mathbb{1}\{|X_n|>K\}\big]=0.$$

**定理 6.4（可选停时定理）** 设 $(X_n)$ 为鞅，$\tau$ 为停时。若下列任一条件成立，则 $\mathbb{E}X_\tau=\mathbb{E}X_0$：
- (i) $\tau$ 有界；
- (ii) $\mathbb{E}\tau<\infty$，且增量 $|X_n-X_{n-1}|$ 一致有界；
- (iii) $\tau<\infty$ 几乎必然成立，且 $(X_{n\wedge\tau})_{n\ge 0}$ 一致可积。

**定理 6.5（Wald 恒等式）** 设 $X_1,X_2,\dots$ 独立同分布且可积，$S_n=\sum_{i=1}^n X_i$，$\mathcal{F}_n=\sigma(X_1,\dots,X_n)$，$\tau$ 为停时且 $\mathbb{E}\tau<\infty$。则
- (i) $\mathbb{E}S_\tau=\mathbb{E}\tau\cdot\mathbb{E}X_1$；
- (ii) 若还有 $\mathbb{E}X_1=0$，$\mathbb{E}X_1^2<\infty$，则 $\mathbb{E}S_\tau^2=\mathbb{E}\tau\cdot\mathbb{E}X_1^2$。

### 延伸

**定理 6.6（Doob 可选抽样定理）** 设 $(X_n)$ 为鞅，$\tau_1\le\tau_2$ 为有界停时。则
$$\mathbb{E}[X_{\tau_2}\mid\mathcal{F}_{\tau_1}]=X_{\tau_1}.$$

**定理 6.7（Wald 基本恒等式）** 设 $X_1,X_2,\dots$，$S_n$，$\mathcal{F}_n$ 如定理 6.5，$\psi(\lambda)=\log\mathbb{E}e^{\lambda X_1}<\infty$。若停时 $\tau<\infty$ 几乎必然成立，且 $\big(e^{\lambda S_{n\wedge\tau}-(n\wedge\tau)\psi(\lambda)}\big)_{n\ge 0}$ 一致可积，则
$$\mathbb{E}\,e^{\lambda S_\tau-\tau\psi(\lambda)}=1.$$

**定理 6.8（de la Vallée-Poussin 判据）** 随机变量序列 $(X_n)$ 一致可积，当且仅当存在非减函数 $g:[0,\infty)\to[0,\infty)$，使 $\lim_{x\to\infty}g(x)/x=\infty$ 且 $\sup_n\mathbb{E}\,g(|X_n|)<\infty$。

**定理 6.9（Vitali 收敛定理）** 设 $X_n$ 可积且 $X_n\to X$ 依概率成立。则 $X$ 可积且 $\mathbb{E}|X_n-X|\to 0$，当且仅当 $(X_n)$ 一致可积。
