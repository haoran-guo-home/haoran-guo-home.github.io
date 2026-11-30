---
title: "阶段四：鞅的集中（A9–A11）"
series: "主线 A：鞅的集中与极限"
order: 4
date: 2026-11-30
---

## A9 依赖增量之和的集中（Azuma–Hoeffding 与 Freedman 不等式）

### 核心

**引理 9.1（条件 Hoeffding 引理）** 设 $\mathcal{G}$ 为子 σ-代数，$\mathbb{E}[X\mid\mathcal{G}]=0$，$a\le X\le b$，其中 $a,b$ 是 $\mathcal{G}$-可测的。则对任意 $\lambda\in\mathbb{R}$，
$$\mathbb{E}\big[e^{\lambda X}\mid\mathcal{G}\big]\le e^{\lambda^2(b-a)^2/8}.$$

**命题 9.2（指数上鞅构造）** 设 $(M_n)_{n\ge 0}$ 为关于滤子 $(\mathcal{F}_n)_{n\ge 0}$ 的鞅，$M_0=0$，$\lambda\in\mathbb{R}$。若对任意 $k\ge 1$，
$$\log\mathbb{E}\big[e^{\lambda(M_k-M_{k-1})}\mid\mathcal{F}_{k-1}\big]\le \psi_k(\lambda),$$
其中 $\psi_k(\lambda)$ 是 $\mathcal{F}_{k-1}$-可测的，则 $\big(\exp\big(\lambda M_n-\sum_{k=1}^n\psi_k(\lambda)\big)\big)_{n\ge 0}$ 是初值为 $1$ 的非负上鞅。

**定理 9.3（Azuma–Hoeffding 不等式）** 设 $(M_n)_{n\ge 0}$ 为鞅，$M_0=0$，且 $|M_k-M_{k-1}|\le c_k$，$c_k$ 为常数。则对任意 $t>0$，
$$\mathbb{P}(M_n\ge t)\le \exp\left(-\frac{t^2}{2\sum_{k=1}^n c_k^2}\right),\qquad \mathbb{P}(|M_n|\ge t)\le 2\exp\left(-\frac{t^2}{2\sum_{k=1}^n c_k^2}\right).$$

**定理 9.4（Freedman 不等式）** 设 $(M_n)_{n\ge 0}$ 为关于滤子 $(\mathcal{F}_n)_{n\ge 0}$ 的鞅，$M_0=0$，且 $M_k-M_{k-1}\le b$，$b>0$ 为常数。记 $\langle M\rangle_n=\sum_{k=1}^n\mathbb{E}\big[(M_k-M_{k-1})^2\mid\mathcal{F}_{k-1}\big]$。则对任意 $t>0$ 和 $v>0$，
$$\mathbb{P}\big(\exists n:\ M_n\ge t,\ \langle M\rangle_n\le v\big)\le \exp\left(-\frac{t^2}{2(v+bt/3)}\right).$$

**推论 9.5（鞅 Bernstein 不等式）** 在定理 9.4 的条件下，若 $\langle M\rangle_n\le v$ 几乎必然成立，$v$ 为常数，则对任意 $t>0$，
$$\mathbb{P}(M_n\ge t)\le \exp\left(-\frac{t^2}{2(v+bt/3)}\right).$$

### 延伸

**定理 9.6（Rosenthal 不等式）** 设 $(M_n)$ 与 $\langle M\rangle_n$ 如定理 9.4（不需要增量上界）。对任意 $p\ge 2$，存在只依赖于 $p$ 的常数 $C_p$，使
$$\mathbb{E}|M_n|^p\le C_p\Big(\mathbb{E}\big[\langle M\rangle_n^{p/2}\big]+\sum_{k=1}^n\mathbb{E}|M_k-M_{k-1}|^p\Big).$$

## A10 一般函数的集中（Doob 鞅与 McDiarmid）

### 核心

**定义 10.1（Doob 鞅）** 设 $X=(X_1,\dots,X_n)$ 为随机向量，$f(X)$ 可积。记 $\mathcal{F}_0=\{\emptyset,\Omega\}$，$\mathcal{F}_k=\sigma(X_1,\dots,X_k)$，
$$M_k=\mathbb{E}[f(X)\mid\mathcal{F}_k],\qquad k=0,1,\dots,n.$$
则 $(M_k)_{0\le k\le n}$ 为鞅，$M_0=\mathbb{E}f(X)$，$M_n=f(X)$。

**命题 10.2（有界差分条件推出鞅差有界）** 设 $X_1,\dots,X_n$ 独立，$f$ 满足有界差分条件：存在常数 $c_1,\dots,c_n$，使对任意 $k$ 和任意 $x_1,\dots,x_n,x_k'$，
$$\big|f(x_1,\dots,x_k,\dots,x_n)-f(x_1,\dots,x_k',\dots,x_n)\big|\le c_k.$$
则对定义 10.1 中的 Doob 鞅，$M_k-M_{k-1}$ 落在一个长度不超过 $c_k$、端点 $\mathcal{F}_{k-1}$-可测的区间中。

**定理 10.3（McDiarmid 不等式）** 在命题 10.2 的条件下，对任意 $t>0$，
$$\mathbb{P}\big(f(X)-\mathbb{E}f(X)\ge t\big)\le \exp\left(-\frac{2t^2}{\sum_{k=1}^n c_k^2}\right),\qquad \mathbb{P}\big(|f(X)-\mathbb{E}f(X)|\ge t\big)\le 2\exp\left(-\frac{2t^2}{\sum_{k=1}^n c_k^2}\right).$$

### 延伸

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

## A11 对所有时刻同时成立的界（时间一致界）

### 核心

**定理 11.1（Ville 不等式）** 设 $(W_n)_{n\ge 0}$ 为非负上鞅，$W_0=1$。则对任意 $\delta\in(0,1)$，
$$\mathbb{P}\big(\exists n:\ W_n\ge 1/\delta\big)\le \delta.$$

**定理 11.2（线交叉不等式）** 设 $(M_n)_{n\ge 0}$ 为关于滤子 $(\mathcal{F}_n)_{n\ge 0}$ 的鞅，$M_0=0$，且对任意 $k$ 和 $\lambda\in\mathbb{R}$，
$$\mathbb{E}\big[e^{\lambda(M_k-M_{k-1})}\mid\mathcal{F}_{k-1}\big]\le e^{\lambda^2\sigma^2/2}.$$
则对任意 $\lambda>0$ 和 $\delta\in(0,1)$，
$$\mathbb{P}\left(\exists n:\ M_n\ge \frac{\log(1/\delta)}{\lambda}+\frac{\lambda\sigma^2}{2}\,n\right)\le \delta.$$

**定理 11.3（混合方法；Robbins）** 在定理 11.2 的条件下，对任意 $\rho>0$，
$$W_n=\sqrt{\frac{\rho}{n\sigma^2+\rho}}\,\exp\left(\frac{M_n^2}{2(n\sigma^2+\rho)}\right)$$
是初值为 $1$ 的非负上鞅，从而对任意 $\delta\in(0,1)$，
$$\mathbb{P}\left(\exists n:\ |M_n|\ge \sqrt{(n\sigma^2+\rho)\log\frac{n\sigma^2+\rho}{\rho\,\delta^2}}\right)\le \delta.$$

**定理 11.4（迭代对数律的上界一半）** 设 $X_1,X_2,\dots$ 独立同分布，$\mathbb{E}X_1=0$，$\mathbb{E}X_1^2=\sigma^2<\infty$，$S_n=\sum_{i=1}^n X_i$。则
$$\limsup_{n\to\infty}\frac{S_n}{\sqrt{2\sigma^2 n\log\log n}}\le 1\quad\text{几乎必然}.$$

### 延伸

**定理 11.5（置信序列；Darling–Robbins）** 设 $X_1,X_2,\dots$ 独立同分布，$\mathbb{E}X_1=\mu$，$X_1-\mu$ 为方差代理 $\sigma^2$ 的次高斯变量，$S_n=\sum_{i=1}^n X_i$。则对任意 $\delta\in(0,1)$，
$$\mathbb{P}\left(\forall n\ge 1:\ \Big|\frac{S_n}{n}-\mu\Big|\le \frac{\sigma}{n}\sqrt{(n+1)\log\frac{n+1}{\delta^2}}\right)\ge 1-\delta.$$
这列区间称为 $\mu$ 的 $(1-\delta)$ 置信序列。

**定理 11.6（时间一致 Chernoff 界；Howard–Ramdas–McAuliffe–Sekhon）** 在定理 11.2 的条件下，存在绝对常数 $C$，使对任意 $\delta\in(0,1)$，以至少 $1-\delta$ 的概率，对所有 $n\ge 1$，
$$M_n\le C\sigma\sqrt{n\big(\log\log(en)+\log(2/\delta)\big)}.$$

**定理 11.7（de la Peña 自正规化不等式）** 设 $(M_n)_{n\ge 0}$ 为鞅，$M_0=0$，增量的条件分布关于 $0$ 对称，记 $[M]_n=\sum_{k=1}^n(M_k-M_{k-1})^2$。则对任意 $x,y>0$，
$$\mathbb{P}\big(\exists n:\ M_n\ge x,\ [M]_n\le y\big)\le e^{-x^2/(2y)}.$$

**定理 11.8（线性 bandit 的自正规化界；Abbasi-Yadkori–Pál–Szepesvári）** 设 $x_k\in\mathbb{R}^d$ 是 $\mathcal{F}_{k-1}$-可测的，$\varepsilon_k\in\mathbb{R}$ 是 $\mathcal{F}_k$-可测的，且对任意 $\lambda\in\mathbb{R}$，$\mathbb{E}[e^{\lambda\varepsilon_k}\mid\mathcal{F}_{k-1}]\le e^{\lambda^2\sigma^2/2}$。设 $\rho>0$，$\Sigma_n=\rho I+\sum_{k=1}^n x_kx_k^\top$，$y_n=\sum_{k=1}^n\varepsilon_kx_k$。则对任意 $\delta\in(0,1)$，以至少 $1-\delta$ 的概率，对所有 $n\ge 0$，
$$y_n^\top\Sigma_n^{-1}y_n\le 2\sigma^2\log\frac{\det(\Sigma_n)^{1/2}}{\rho^{d/2}\,\delta}.$$

**定义 11.9（e-过程）** 设 $\mathcal{P}$ 为一族概率测度（原假设）。称非负适应过程 $(W_n)_{n\ge 0}$ 为关于 $\mathcal{P}$ 的 e-过程，若对任意 $P\in\mathcal{P}$ 和任意几乎必然有限的停时 $\tau$，$\mathbb{E}_P W_\tau\le 1$。

**定理 11.10（testing by betting）** 设 $X_n\in[0,1]$，原假设为对任意 $n$，$\mathbb{E}[X_n\mid\mathcal{F}_{n-1}]=\mu$。若 $(\lambda_n)$ 可料，且 $\lambda_n\in\big[-\frac{1}{1-\mu},\frac{1}{\mu}\big]$，则
$$W_n=\prod_{k=1}^n\big(1+\lambda_k(X_k-\mu)\big)$$
在原假设下是初值为 $1$ 的非负鞅，从而是 e-过程，且 $\mathbb{P}\big(\exists n:\ W_n\ge 1/\delta\big)\le\delta$。

**定理 11.11（A/B 测试的 always-valid p 值；Johari–Koomen–Pekelis–Walsh）** 设 $X_1,X_2,\dots$ 独立同分布，服从 $N(\mu,\sigma^2)$，$\sigma^2$ 已知，原假设为 $\mu=\mu_0$，$S_n=\sum_{i=1}^n X_i$。对 $\rho>0$，记
$$W_n=\sqrt{\frac{\rho}{n\sigma^2+\rho}}\,\exp\left(\frac{(S_n-n\mu_0)^2}{2(n\sigma^2+\rho)}\right),\qquad p_n=\min\Big\{1,\ \frac{1}{\max_{0\le k\le n}W_k}\Big\}.$$
则在原假设下，对任意停时 $\tau$ 和 $\delta\in(0,1)$，$\mathbb{P}(p_\tau\le\delta)\le\delta$，即 $(p_n)$ 是 always-valid p 值。
