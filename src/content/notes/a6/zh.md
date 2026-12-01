---
title: "A6 随机时刻停止时的公平性（停时与可选停时定理）"
series: "阶段二：增量依赖历史时还剩什么结构（A4–A6）"
seriesOrder: 2
order: 3
date: 2026-11-30
---

## 核心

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

## 延伸

**定理 6.6（Doob 可选抽样定理）** 设 $(X_n)$ 为鞅，$\tau_1\le\tau_2$ 为有界停时。则
$$\mathbb{E}[X_{\tau_2}\mid\mathcal{F}_{\tau_1}]=X_{\tau_1}.$$

**定理 6.7（Wald 基本恒等式）** 设 $X_1,X_2,\dots$，$S_n$，$\mathcal{F}_n$ 如定理 6.5，$\psi(\lambda)=\log\mathbb{E}e^{\lambda X_1}<\infty$。若停时 $\tau<\infty$ 几乎必然成立，且 $\big(e^{\lambda S_{n\wedge\tau}-(n\wedge\tau)\psi(\lambda)}\big)_{n\ge 0}$ 一致可积，则
$$\mathbb{E}\,e^{\lambda S_\tau-\tau\psi(\lambda)}=1.$$

**定理 6.8（de la Vallée-Poussin 判据）** 随机变量序列 $(X_n)$ 一致可积，当且仅当存在非减函数 $g:[0,\infty)\to[0,\infty)$，使 $\lim_{x\to\infty}g(x)/x=\infty$ 且 $\sup_n\mathbb{E}\,g(|X_n|)<\infty$。

**定理 6.9（Vitali 收敛定理）** 设 $X_n$ 可积且 $X_n\to X$ 依概率成立。则 $X$ 可积且 $\mathbb{E}|X_n-X|\to 0$，当且仅当 $(X_n)$ 一致可积。
