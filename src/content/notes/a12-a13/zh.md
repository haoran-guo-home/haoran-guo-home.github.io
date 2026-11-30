---
title: "阶段五：界是否紧，波动的精确尺度是什么（A12–A13）"
series: "主线 A：鞅的集中与极限"
order: 5
date: 2026-11-30
---

## A12 尾概率的精确指数（指数鞅、测度变换与大偏差）

### 核心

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

### 延伸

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

## A13 波动的精确尺度（鞅中心极限定理）

### 核心

**定理 13.1（Lindeberg–Feller 中心极限定理）** 记 $\Rightarrow$ 为依分布收敛。设对每个 $n$，$X_{n,1},\dots,X_{n,n}$ 独立，$\mathbb{E}X_{n,k}=0$，$\sum_{k=1}^n\mathbb{E}X_{n,k}^2\to\sigma^2$。若对任意 $\varepsilon>0$，
$$\sum_{k=1}^n\mathbb{E}\big[X_{n,k}^2\,\mathbb{1}\{|X_{n,k}|>\varepsilon\}\big]\to 0,$$
则 $\sum_{k=1}^n X_{n,k}\Rightarrow N(0,\sigma^2)$。若 $\max_k\mathbb{E}X_{n,k}^2\to 0$，则上述 Lindeberg 条件也是必要的。

**定理 13.2（鞅中心极限定理；Brown；McLeish；Hall–Heyde）** 设对每个 $n$，$(\mathcal{F}_{n,k})_{0\le k\le n}$ 为滤子，$X_{n,k}$ 是 $\mathcal{F}_{n,k}$-可测的、平方可积，且 $\mathbb{E}[X_{n,k}\mid\mathcal{F}_{n,k-1}]=0$。若
- (i) 条件方差收敛：$\sum_{k=1}^n\mathbb{E}\big[X_{n,k}^2\mid\mathcal{F}_{n,k-1}\big]\to\sigma^2$ 依概率成立；
- (ii) 条件 Lindeberg 条件：对任意 $\varepsilon>0$，$\sum_{k=1}^n\mathbb{E}\big[X_{n,k}^2\,\mathbb{1}\{|X_{n,k}|>\varepsilon\}\mid\mathcal{F}_{n,k-1}\big]\to 0$ 依概率成立，

则 $\sum_{k=1}^n X_{n,k}\Rightarrow N(0,\sigma^2)$。

**定理 13.3（Donsker 不变原理）** 称连续过程 $(B_t)_{t\ge 0}$ 为标准布朗运动，若 $B_0=0$，增量独立，且 $B_t-B_s\sim N(0,t-s)$（$s<t$）。设 $X_1,X_2,\dots$ 独立同分布，$\mathbb{E}X_1=0$，$\mathbb{E}X_1^2=\sigma^2\in(0,\infty)$，$S_n=\sum_{i=1}^n X_i$。则在 $D[0,1]$（Skorokhod 拓扑）中，
$$\Big(\frac{S_{\lfloor nt\rfloor}}{\sigma\sqrt{n}}\Big)_{t\in[0,1]}\Rightarrow (B_t)_{t\in[0,1]}.$$

**定理 13.4（鞅泛函中心极限定理）** 设 $X_{n,k}$ 与 $\mathcal{F}_{n,k}$ 如定理 13.2，满足条件 Lindeberg 条件，且对任意 $t\in[0,1]$，
$$\sum_{k=1}^{\lfloor nt\rfloor}\mathbb{E}\big[X_{n,k}^2\mid\mathcal{F}_{n,k-1}\big]\to\sigma^2 t\quad\text{依概率}.$$
则在 $D[0,1]$ 中，$\big(\sum_{k=1}^{\lfloor nt\rfloor}X_{n,k}\big)_{t\in[0,1]}\Rightarrow(\sigma B_t)_{t\in[0,1]}$。

### 延伸

**定理 13.5（Berry–Esseen 定理）** 设 $X_1,X_2,\dots$ 独立同分布，$\mathbb{E}X_1=0$，$\mathbb{E}X_1^2=\sigma^2>0$，$\mathbb{E}|X_1|^3<\infty$，$S_n=\sum_{i=1}^n X_i$，$\Phi$ 为标准正态分布函数。则存在绝对常数 $C$，使
$$\sup_{x\in\mathbb{R}}\Big|\mathbb{P}\Big(\frac{S_n}{\sigma\sqrt{n}}\le x\Big)-\Phi(x)\Big|\le \frac{C\,\mathbb{E}|X_1|^3}{\sigma^3\sqrt{n}}.$$

**定理 13.6（Slutsky 定理、Cramér–Wold 技巧与连续映射定理）**
- (i) Slutsky：若 $Z_n\Rightarrow Z$，$Y_n\to a$ 依概率，$a$ 为常数，则 $Z_n+Y_n\Rightarrow Z+a$，$Y_nZ_n\Rightarrow aZ$。
- (ii) Cramér–Wold：对 $\mathbb{R}^d$ 中的随机向量，$Z_n\Rightarrow Z$ 当且仅当对任意 $w\in\mathbb{R}^d$，$\langle w,Z_n\rangle\Rightarrow\langle w,Z\rangle$。
- (iii) 连续映射：若度量空间中 $Z_n\Rightarrow Z$，$g$ 可测，且 $Z$ 以概率 $1$ 落在 $g$ 的连续点集中，则 $g(Z_n)\Rightarrow g(Z)$。

**定理 13.7（Prohorov 定理）** 在完备可分度量空间上，称概率测度序列 $(Q_n)$ 胎紧，若对任意 $\varepsilon>0$，存在紧集 $K$ 使 $\inf_n Q_n(K)\ge 1-\varepsilon$。则 $(Q_n)$ 胎紧，当且仅当它的每个子列都有弱收敛的子列。

**定理 13.8（Bahadur–Rao 精确渐近）** 设 $X_1,X_2,\dots$ 独立同分布、非格点，$S_n=\sum_{i=1}^n X_i$，$\psi(\lambda)=\log\mathbb{E}e^{\lambda X_1}$，$\psi^*(x)=\sup_{\lambda}\{\lambda x-\psi(\lambda)\}$。设 $x>\mathbb{E}X_1$，且存在位于 $\{\psi<\infty\}$ 内部的 $\lambda>0$ 使 $\psi'(\lambda)=x$。则
$$\mathbb{P}(S_n\ge nx)=\frac{1+o(1)}{\lambda\sqrt{2\pi n\,\psi''(\lambda)}}\,e^{-n\psi^*(x)}.$$

**定理 13.9（Skorokhod 嵌入与 Strassen 不变原理）**
- (i) 设 $\mathbb{E}X=0$，$\mathbb{E}X^2=\sigma^2<\infty$，$(B_t)$ 为标准布朗运动。则存在关于 $(B_t)$ 的停时 $\tau$，使 $B_\tau$ 与 $X$ 同分布且 $\mathbb{E}\tau=\sigma^2$。
- (ii) 设 $X_1,X_2,\dots$ 独立同分布，$\mathbb{E}X_1=0$，$\mathbb{E}X_1^2=\sigma^2<\infty$，$S_n=\sum_{i=1}^n X_i$。则可以在同一概率空间上构造 $(S_n)$ 的副本与标准布朗运动 $(B_t)$，使
$$S_n-\sigma B_n=o\big(\sqrt{n\log\log n}\big)\quad\text{几乎必然}.$$

**定理 13.10（KMT 强逼近；Komlós–Major–Tusnády）** 设 $X_1,X_2,\dots$ 独立同分布，$\mathbb{E}X_1=0$，$\mathbb{E}X_1^2=\sigma^2$，且 $\mathbb{E}e^{\lambda X_1}$ 在 $0$ 的邻域内有限，$S_n=\sum_{i=1}^n X_i$。则可以在同一概率空间上构造 $(S_n)$ 的副本与标准布朗运动 $(B_t)$，使
$$\max_{1\le k\le n}|S_k-\sigma B_k|=O(\log n)\quad\text{几乎必然}.$$

**定理 13.11（Girsanov 定理）** 设 $(B_t)_{t\in[0,1]}$ 为标准布朗运动，$\lambda\in\mathbb{R}$。由
$$\frac{d\mathbb{Q}}{d\mathbb{P}}=e^{\lambda B_1-\lambda^2/2}$$
定义概率测度 $\mathbb{Q}$。则 $(B_t-\lambda t)_{t\in[0,1]}$ 是 $\mathbb{Q}$ 下的标准布朗运动。
