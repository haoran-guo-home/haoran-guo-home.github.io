---
title: "A10 一般函数的集中（Doob 鞅与 McDiarmid）"
series: "阶段四：鞅的集中（A9–A11）"
seriesOrder: 4
order: 2
date: 2026-11-30
---

## 核心

**定义 10.1（Doob 鞅）** 设 $X=(X_1,\dots,X_n)$ 为随机向量，$f(X)$ 可积。记 $\mathcal{F}_0=\{\emptyset,\Omega\}$，$\mathcal{F}_k=\sigma(X_1,\dots,X_k)$，
$$M_k=\mathbb{E}[f(X)\mid\mathcal{F}_k],\qquad k=0,1,\dots,n.$$
则 $(M_k)_{0\le k\le n}$ 为鞅，$M_0=\mathbb{E}f(X)$，$M_n=f(X)$。

**命题 10.2（有界差分条件推出鞅差有界）** 设 $X_1,\dots,X_n$ 独立，$f$ 满足有界差分条件：存在常数 $c_1,\dots,c_n$，使对任意 $k$ 和任意 $x_1,\dots,x_n,x_k'$，
$$\big|f(x_1,\dots,x_k,\dots,x_n)-f(x_1,\dots,x_k',\dots,x_n)\big|\le c_k.$$
则对定义 10.1 中的 Doob 鞅，$M_k-M_{k-1}$ 落在一个长度不超过 $c_k$、端点 $\mathcal{F}_{k-1}$-可测的区间中。

**定理 10.3（McDiarmid 不等式）** 在命题 10.2 的条件下，对任意 $t>0$，
$$\mathbb{P}\big(f(X)-\mathbb{E}f(X)\ge t\big)\le \exp\left(-\frac{2t^2}{\sum_{k=1}^n c_k^2}\right),\qquad \mathbb{P}\big(|f(X)-\mathbb{E}f(X)|\ge t\big)\le 2\exp\left(-\frac{2t^2}{\sum_{k=1}^n c_k^2}\right).$$

## 延伸

**定理 10.4（Efron–Stein 不等式）** 设 $X=(X_1,\dots,X_n)$ 的分量独立，$f(X)$ 平方可积。设 $X_k'$ 与 $X_k$ 同分布，且 $X_1',\dots,X_n',X_1,\dots,X_n$ 相互独立，记 $X^{(k)}=(X_1,\dots,X_{k-1},X_k',X_{k+1},\dots,X_n)$。则
$$\mathrm{Var}\big(f(X)\big)\le \frac12\sum_{k=1}^n\mathbb{E}\Big[\big(f(X)-f(X^{(k)})\big)^2\Big].$$

**定理 10.5（熵方法）** 对非负随机变量 $Y$，记 $\mathrm{Ent}(Y)=\mathbb{E}[Y\log Y]-\mathbb{E}Y\log\mathbb{E}Y$。
- (i) 张量化：设 $X=(X_1,\dots,X_n)$ 的分量独立，$Y$ 为 $X$ 的非负函数，$\mathrm{Ent}^{(k)}(Y)$ 为固定其余分量、只对 $X_k$ 计算的熵。则 $\mathrm{Ent}(Y)\le \mathbb{E}\sum_{k=1}^n\mathrm{Ent}^{(k)}(Y)$。
- (ii) Herbst 论证：若对任意 $\lambda>0$，$\mathrm{Ent}\big(e^{\lambda f(X)}\big)\le \frac{\lambda^2\sigma^2}{2}\,\mathbb{E}e^{\lambda f(X)}$，则对任意 $t>0$，$\mathbb{P}\big(f(X)-\mathbb{E}f(X)\ge t\big)\le e^{-t^2/(2\sigma^2)}$。

**定理 10.6（高斯对数 Sobolev 不等式；Gross）** 设 $G=(G_1,\dots,G_n)$，$G_1,\dots,G_n$ 独立且服从 $N(0,1)$，$f:\mathbb{R}^n\to\mathbb{R}$ 连续可微。则
$$\mathrm{Ent}\big(f(G)^2\big)\le 2\,\mathbb{E}\|\nabla f(G)\|^2.$$

**定理 10.7（高斯 Lipschitz 集中；Tsirelson–Ibragimov–Sudakov）** 设 $G$ 如定理 10.6，$f:\mathbb{R}^n\to\mathbb{R}$ 关于欧氏距离是 $L$-Lipschitz 的。则对任意 $t>0$，
$$\mathbb{P}\big(f(G)-\mathbb{E}f(G)\ge t\big)\le e^{-t^2/(2L^2)}.$$

**定理 10.8（经验 Bernstein 不等式；Maurer–Pontil）** 设 $X_1,\dots,X_n$ 独立同分布，取值于 $[0,1]$，$n\ge 2$，$S_n=\sum_{i=1}^n X_i$，样本方差 $V_n=\frac{1}{n(n-1)}\sum_{1\le i<j\le n}(X_i-X_j)^2$。则对任意 $\delta\in(0,1)$，以至少 $1-\delta$ 的概率，
$$\mathbb{E}X_1-\frac{S_n}{n}\le \sqrt{\frac{2V_n\log(2/\delta)}{n}}+\frac{7\log(2/\delta)}{3(n-1)}.$$

**定理 10.9（Talagrand 凸距离不等式）** 设 $X=(X_1,\dots,X_n)$ 的分量独立。对乘积空间中的可测集 $A$ 和点 $x$，定义
$$d_T(x,A)=\sup\Big\{\inf_{y\in A}\sum_{i:\,x_i\ne y_i}w_i:\ w_i\ge 0,\ \sum_{i=1}^n w_i^2=1\Big\}.$$
则对任意 $t>0$，
$$\mathbb{P}(X\in A)\,\mathbb{P}\big(d_T(X,A)\ge t\big)\le e^{-t^2/4}.$$

**定理 10.10（Beardwood–Halton–Hammersley 定理）** 设 $X_1,X_2,\dots$ 独立且服从 $[0,1]^2$ 上的均匀分布，$T_n$ 为经过 $X_1,\dots,X_n$ 的最短回路长度。则存在常数 $\beta\in(0,\infty)$，使
$$\frac{T_n}{\sqrt{n}}\to\beta\quad\text{几乎必然}.$$

**定理 10.11（随机 TSP 与装箱问题的集中；Rhee–Talagrand）**
- (i) 设 $T_n$ 如定理 10.10。则存在绝对常数 $C$，使对任意 $t>0$，$\mathbb{P}\big(|T_n-\mathbb{E}T_n|\ge t\big)\le Ce^{-t^2/C}$。
- (ii) 设物品大小 $X_1,\dots,X_n$ 独立，取值于 $[0,1]$，$B_n$ 为装下它们所需单位容量箱子的最少个数。则对任意 $t>0$，$\mathbb{P}\big(|B_n-\mathbb{E}B_n|\ge t\big)\le 2e^{-2t^2/n}$。
