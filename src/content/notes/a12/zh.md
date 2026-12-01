---
title: "A12 尾概率的精确指数（指数鞅、测度变换与大偏差）"
series: "阶段五：界是否紧，波动的精确尺度是什么（A12–A13）"
seriesOrder: 5
order: 1
date: 2026-11-30
---

## 核心

**定义 12.1（指数倾斜）** 设 $X$ 为实值随机变量，$\psi(\lambda)=\log\mathbb{E}e^{\lambda X}<\infty$。由
$$\frac{d\mathbb{P}_\lambda}{d\mathbb{P}}=e^{\lambda X-\psi(\lambda)}$$
定义的概率测度 $\mathbb{P}_\lambda$ 称为指数倾斜（Esscher 变换）。若 $\lambda$ 位于 $\{\lambda:\psi(\lambda)<\infty\}$ 的内部，则 $\mathbb{E}_\lambda X=\psi'(\lambda)$，$\mathrm{Var}_\lambda(X)=\psi''(\lambda)$。

**命题 12.2（似然比鞅）** 设 $X_1,X_2,\dots$ 在 $\mathbb{P}$ 下独立同分布，$S_n=\sum_{i=1}^n X_i$，$\mathcal{F}_n=\sigma(X_1,\dots,X_n)$，$\psi(\lambda)=\log\mathbb{E}e^{\lambda X_1}<\infty$。记 $\mathbb{P}_\lambda$ 为使 $X_1,X_2,\dots$ 独立同分布且服从 $X_1$ 的倾斜分布的概率测度。则
$$L_n=e^{\lambda S_n-n\psi(\lambda)}=\frac{d\mathbb{P}_\lambda}{d\mathbb{P}}\Big|_{\mathcal{F}_n}$$
是 $\mathbb{P}$ 下均值为 $1$ 的非负鞅。

**定义 12.3（大偏差原理）** 设 $Z_1,Z_2,\dots$ 为取值于度量空间 $\mathcal{X}$ 的随机元，$I:\mathcal{X}\to[0,\infty]$ 下半连续；若 $I$ 的水平集都是紧的，称 $I$ 为好的速率函数。若对任意 Borel 集 $\Gamma$，
$$-\inf_{x\in\Gamma^\circ}I(x)\le \liminf_{n\to\infty}\frac1n\log\mathbb{P}(Z_n\in\Gamma)\le \limsup_{n\to\infty}\frac1n\log\mathbb{P}(Z_n\in\Gamma)\le -\inf_{x\in\bar\Gamma}I(x),$$
称 $(Z_n)$ 满足速率函数为 $I$ 的大偏差原理，其中 $\Gamma^\circ$ 与 $\bar\Gamma$ 分别为 $\Gamma$ 的内部与闭包。

**定理 12.4（Cramér 定理）** 设 $X_1,X_2,\dots$ 独立同分布，取值于 $\mathbb{R}$，$S_n=\sum_{i=1}^n X_i$，$\psi(\lambda)=\log\mathbb{E}e^{\lambda X_1}$。则 $(S_n/n)$ 满足速率函数为
$$\psi^*(x)=\sup_{\lambda\in\mathbb{R}}\{\lambda x-\psi(\lambda)\}$$
的大偏差原理。

**定理 12.5（Gärtner–Ellis 定理）** 设 $Z_1,Z_2,\dots$ 取值于 $\mathbb{R}^d$，且对任意 $\lambda\in\mathbb{R}^d$，极限
$$\psi(\lambda)=\lim_{n\to\infty}\frac1n\log\mathbb{E}e^{n\langle\lambda,Z_n\rangle}$$
存在、有限且关于 $\lambda$ 可微。则 $(Z_n)$ 满足速率函数为 $\psi^*(x)=\sup_{\lambda\in\mathbb{R}^d}\{\langle\lambda,x\rangle-\psi(\lambda)\}$ 的大偏差原理。

**定理 12.6（Sanov 定理）** 设 $X_1,X_2,\dots$ 独立同分布，取值于有限集 $\mathcal{X}$，分布为 $P$。记经验分布 $\hat P_n(x)=\frac1n\sum_{i=1}^n\mathbb{1}\{X_i=x\}$。则在 $\mathcal{X}$ 上的概率分布空间中，$(\hat P_n)$ 满足速率函数为
$$\mathrm{KL}(Q\,\|\,P)=\sum_{x\in\mathcal{X}}Q(x)\log\frac{Q(x)}{P(x)}$$
的大偏差原理。

## 延伸

**定理 12.7（收缩原理）** 设 $(Z_n)$ 在 $\mathcal{X}$ 上满足好的速率函数为 $I$ 的大偏差原理，$g:\mathcal{X}\to\mathcal{Y}$ 连续，$\mathcal{Y}$ 为度量空间。则 $(g(Z_n))$ 满足速率函数为 $y\mapsto\inf\{I(x):\ g(x)=y\}$ 的大偏差原理。

**定理 12.8（Varadhan 引理）** 设 $(Z_n)$ 在 $\mathcal{X}$ 上满足好的速率函数为 $I$ 的大偏差原理，$g:\mathcal{X}\to\mathbb{R}$ 有界连续。则
$$\lim_{n\to\infty}\frac1n\log\mathbb{E}e^{n\,g(Z_n)}=\sup_{x\in\mathcal{X}}\{g(x)-I(x)\}.$$

**定理 12.9（迭代对数律的下界一半）** 设 $X_1,X_2,\dots$ 独立同分布，$\mathbb{E}X_1=0$，$\mathbb{E}X_1^2=\sigma^2\in(0,\infty)$，$S_n=\sum_{i=1}^n X_i$。则
$$\limsup_{n\to\infty}\frac{S_n}{\sqrt{2\sigma^2 n\log\log n}}\ge 1\quad\text{几乎必然}.$$

**定理 12.10（Lundberg 不等式）** 设 $X_1,X_2,\dots$ 独立同分布，$\mathbb{E}X_1<0$，$S_0=0$，$S_n=\sum_{i=1}^n X_i$，$\psi(\lambda)=\log\mathbb{E}e^{\lambda X_1}$，且存在 $\lambda>0$ 使 $\psi(\lambda)=0$。则对任意 $t\ge 0$，
$$\mathbb{P}\Big(\sup_{n\ge 0}S_n\ge t\Big)\le e^{-\lambda t}.$$

**定理 12.11（序贯概率比检验 SPRT 及其最优性；Wald–Wolfowitz）** 设 $X_1,X_2,\dots$ 独立同分布，在原假设 $H_0$ 下密度为 $p_0$，在备择假设 $H_1$ 下密度为 $p_1$；记 $L_n=\prod_{i=1}^n\frac{p_1(X_i)}{p_0(X_i)}$。给定 $0<A<1<B$，SPRT 在 $\tau=\inf\{n:\ L_n\notin(A,B)\}$ 停止，$L_\tau\ge B$ 时拒绝 $H_0$。记两类错误概率为 $\alpha=\mathbb{P}_0(L_\tau\ge B)$，$\beta=\mathbb{P}_1(L_\tau\le A)$。
- (i) $\alpha\le 1/B$，$\beta\le A$。
- (ii) 任何两类错误概率分别不超过 $\alpha$ 和 $\beta$ 的序贯检验，其期望样本量在 $H_0$ 和 $H_1$ 下都不小于该 SPRT 的期望样本量。

**定理 12.12（稀有事件模拟中指数倾斜的渐近最优性；Siegmund）** 设 $X_1,X_2,\dots$，$S_n$，$\psi$ 与 $\lambda$ 如定理 12.10，$X_1$ 非格点，且 $\psi$ 在 $\lambda$ 的邻域内有限。记 $\tau_t=\inf\{n:\ S_n\ge t\}$，$\mathbb{P}_\lambda$ 为使 $\frac{d\mathbb{P}_\lambda}{d\mathbb{P}}\big|_{\sigma(X_1,\dots,X_n)}=e^{\lambda S_n}$ 对任意 $n$ 成立的概率测度。则在 $\mathbb{P}_\lambda$ 下 $\tau_t<\infty$ 几乎必然成立，$Y_t=e^{-\lambda S_{\tau_t}}$ 是 $\mathbb{P}(\tau_t<\infty)$ 的无偏估计，且
$$\lim_{t\to\infty}\frac{\log\mathbb{E}_\lambda Y_t^2}{\log\mathbb{P}(\tau_t<\infty)}=2.$$

**定理 12.13（SAA 的指数收敛；Kleywegt–Shapiro–Homem-de-Mello）** 设可行集 $\mathcal{S}$ 有限，$g(s)=\mathbb{E}F(s,X)$，且对任意 $s\in\mathcal{S}$，$F(s,X)$ 的矩母函数在 $0$ 的邻域内有限。设 $X_1,\dots,X_n$ 为 $X$ 的独立同分布样本，$\hat{\mathcal{S}}_n$ 为 $\frac1n\sum_{i=1}^n F(s,X_i)$ 在 $\mathcal{S}$ 上的最优解集，$\mathcal{S}^\varepsilon=\{s:\ g(s)\le\min_{\mathcal{S}}g+\varepsilon\}$。则对任意 $\varepsilon>0$，存在 $\gamma>0$，使
$$\mathbb{P}\big(\hat{\mathcal{S}}_n\not\subseteq\mathcal{S}^\varepsilon\big)\le |\mathcal{S}|\,e^{-n\gamma}.$$
