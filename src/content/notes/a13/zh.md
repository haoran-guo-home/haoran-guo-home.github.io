---
title: "A13 波动的精确尺度（鞅中心极限定理）"
series: "阶段五：界是否紧，波动的精确尺度是什么（A12–A13）"
seriesOrder: 5
order: 2
date: 2026-11-30
---

## 核心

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

## 延伸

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
