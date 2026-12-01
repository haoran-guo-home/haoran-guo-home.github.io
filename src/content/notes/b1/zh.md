---
title: "B1 回到起点的概率与时间（随机游走与首达时）"
series: "阶段一：没有决策时，过程的长期行为（B1–B4）"
seriesOrder: 6
order: 1
date: 2026-11-30
---

## 核心

**定理 B1.1（Pólya 定理）** 称 $\mathbb{Z}^d$ 上每步等概率移到 $2d$ 个相邻点之一的随机游走为简单随机游走。设 $(S_n)$ 为从 $0$ 出发的简单随机游走。若 $d\le 2$，则 $\mathbb{P}(S_n=0\ \text{对无穷多个}\ n)=1$；若 $d\ge 3$，则该概率为 $0$。

**定理 B1.2（Chung–Fuchs 定理）** 设 $X_1,X_2,\dots$ 独立同分布，取值于 $\mathbb{R}$，$\mathbb{E}X_1=0$，$S_n=\sum_{i=1}^n X_i$。则对任意 $\varepsilon>0$，
$$\mathbb{P}\big(|S_n|<\varepsilon\ \text{对无穷多个}\ n\big)=1.$$

**命题 B1.3（非零漂移时暂留）** 设 $X_1,X_2,\dots$ 独立同分布，$\mathbb{E}X_1\neq 0$，$S_n=\sum_{i=1}^n X_i$。则 $|S_n|\to\infty$ 几乎必然成立。

**定理 B1.4（赌徒破产问题）** 设 $X_1,X_2,\dots$ 独立同分布，$\mathbb{P}(X_1=1)=p$，$\mathbb{P}(X_1=-1)=1-p$，$S_0=0$，$S_n=\sum_{i=1}^n X_i$；$a,b$ 为正整数，$\tau=\inf\{n:\ S_n\in\{-a,b\}\}$。
- (i) 若 $p=\frac12$，则 $\mathbb{P}(S_\tau=b)=\frac{a}{a+b}$，$\mathbb{E}\tau=ab$。
- (ii) 若 $p\neq\frac12$，记 $r=\frac{1-p}{p}$，则
$$\mathbb{P}(S_\tau=b)=\frac{1-r^a}{1-r^{a+b}},\qquad \mathbb{E}\tau=\frac{\mathbb{E}S_\tau}{2p-1}.$$

## 延伸

**定理 B1.5（反射原理）** 设 $(S_n)$ 为从 $0$ 出发的一维简单随机游走。则对任意正整数 $b$ 和整数 $y\le b$，
$$\mathbb{P}\Big(\max_{0\le k\le n}S_k\ge b,\ S_n=y\Big)=\mathbb{P}(S_n=2b-y).$$

**定理 B1.6（Hewitt–Savage 0-1 律）** 设 $X_1,X_2,\dots$ 独立同分布。若事件 $G\in\sigma(X_1,X_2,\dots)$ 在交换任意有限个 $X_i$ 的顺序后不变，则 $\mathbb{P}(G)\in\{0,1\}$。

**定理 B1.7（Wiener–Hopf 分解与 Spitzer 恒等式）** 设 $X_1,X_2,\dots$ 独立同分布，取值于 $\mathbb{R}$，$S_0=0$，$S_n=\sum_{i=1}^n X_i$；记 $\tau_+=\inf\{n\ge 1:\ S_n>0\}$，$\tau_-=\inf\{n\ge 1:\ S_n\le 0\}$。则对任意 $|s|<1$ 和 $\theta\in\mathbb{R}$，
- (i) $1-s\,\mathbb{E}e^{i\theta X_1}=\Big(1-\mathbb{E}\big[s^{\tau_+}e^{i\theta S_{\tau_+}};\ \tau_+<\infty\big]\Big)\Big(1-\mathbb{E}\big[s^{\tau_-}e^{i\theta S_{\tau_-}};\ \tau_-<\infty\big]\Big)$；
- (ii) $\displaystyle\sum_{n\ge 0}s^n\,\mathbb{E}e^{i\theta\max_{0\le k\le n}S_k}=\exp\Big(\sum_{n\ge 1}\frac{s^n}{n}\,\mathbb{E}e^{i\theta S_n^+}\Big)$。

**定理 B1.8（Lindley 递推与 Loynes 定理）** 设 $X_1,X_2,\dots$ 独立同分布（第 $n$ 个顾客的服务时间减去下一个顾客的到达间隔），$S_0=0$，$S_n=\sum_{i=1}^n X_i$；等待时间满足 $W_0=0$，$W_{n+1}=(W_n+X_{n+1})^+$。则 $W_n$ 与 $\max_{0\le k\le n}S_k$ 同分布。若 $\mathbb{E}X_1<0$，则 $W_n$ 依分布收敛到几乎必然有限的 $\sup_{k\ge 0}S_k$；若 $\mathbb{E}X_1\ge 0$ 且 $X_1$ 不恒为 $0$，则对任意 $t$，$\mathbb{P}(W_n>t)\to 1$。

**定理 B1.9（Kingman 界）** 在定理 B1.8 的设定下，若 $\mathbb{E}X_1<0$ 且 $\mathrm{Var}(X_1)<\infty$，则
$$\mathbb{E}\sup_{k\ge 0}S_k\le \frac{\mathrm{Var}(X_1)}{2|\mathbb{E}X_1|}.$$

**定理 B1.10（Cramér–Lundberg 破产概率）** 设 $X_1,X_2,\dots$ 独立同分布、非格点，$\mathbb{E}X_1<0$，$S_n=\sum_{i=1}^n X_i$，$\psi(\lambda)=\log\mathbb{E}e^{\lambda X_1}$；设存在 $\lambda>0$ 使 $\psi(\lambda)=0$，且 $\psi'(\lambda)<\infty$。则存在常数 $c\in(0,1]$，使当 $t\to\infty$ 时，
$$\mathbb{P}\Big(\sup_{n\ge 0}S_n\ge t\Big)\sim c\,e^{-\lambda t}.$$
