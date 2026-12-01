---
title: "B4 各状态与长期平均的偏差（Poisson 方程）"
series: "阶段一：没有决策时，过程的长期行为（B1–B4）"
seriesOrder: 6
order: 4
date: 2026-11-30
---

## 核心

**定理 B4.1（Poisson 方程解的存在唯一性）** 设 $P$ 为可数状态空间上不可约、正常返的转移矩阵，平稳分布为 $\pi$，$\pi(|f|)<\infty$，$\bar f=\pi(f)$。固定状态 $z$，记 $\tau_z=\inf\{n\ge 1:\ X_n=z\}$。则
$$h(x)=\mathbb{E}_x\sum_{k=0}^{\tau_z-1}\big(f(X_k)-\bar f\big)$$
有限，且满足 Poisson 方程 $\sum_yP(x,y)h(y)-h(x)=-\big(f(x)-\bar f\big)$。若 $h_1,h_2$ 都是解且 $h_1-h_2$ 有界，则 $h_1-h_2$ 为常数。

**定理 B4.2（基本矩阵）** 设 $P$ 为有限状态空间上不可约的转移矩阵，平稳分布为 $\pi$，$\Pi$ 为每行都等于 $\pi$ 的矩阵，$\mathbf{1}$ 为全 $1$ 向量。则 $I-P+\Pi$ 可逆，且 $h=(I-P+\Pi)^{-1}(f-\bar f\,\mathbf{1})$ 是 Poisson 方程满足 $\pi h=0$ 的解。

**定理 B4.3（Poisson 方程的鞅分解与马氏链中心极限定理）** 设 $h$ 是定理 B4.1 中 Poisson 方程的解，$Ph(x)=\sum_yP(x,y)h(y)$。则
$$\sum_{k=0}^{n-1}\big(f(X_k)-\bar f\big)=M_n+h(X_0)-h(X_n),\qquad M_n=\sum_{k=1}^n\big(h(X_k)-Ph(X_{k-1})\big),$$
其中 $(M_n)$ 为鞅。若 $\pi(h^2)<\infty$，则对任意初始分布（$\Rightarrow$ 表示依分布收敛），
$$\frac{1}{\sqrt{n}}\sum_{k=0}^{n-1}\big(f(X_k)-\bar f\big)\Rightarrow N(0,\sigma^2),\qquad \sigma^2=2\,\pi\big((f-\bar f)h\big)-\pi\big((f-\bar f)^2\big).$$

**定理 B4.4（Glynn–Meyn 定理）** 设 $P$ 不可约，存在 $V\ge 0$、$g\ge 1$、有限集 $C$ 和 $b<\infty$，使 $PV\le V-g+b\,\mathbb{1}_C$，且 $|f|\le g$。则 Poisson 方程存在解 $h$，且存在常数 $c$ 使 $|h|\le c\,(V+1)$。

## 延伸

**定理 B4.5（Gordin 方法）** 设 $(Z_k)_{k\in\mathbb{Z}}$ 为平稳遍历序列，$Z_k$ 是 $\mathcal{F}_k$-可测的，$\mathbb{E}Z_0=0$，$\mathbb{E}Z_0^2<\infty$，且
$$\sum_{k\ge 0}\big(\mathbb{E}\big[\mathbb{E}[Z_k\mid\mathcal{F}_0]^2\big]\big)^{1/2}<\infty.$$
则 $\sigma^2=\mathbb{E}Z_0^2+2\sum_{k\ge 1}\mathbb{E}[Z_0Z_k]$ 收敛，且 $\frac{1}{\sqrt{n}}\sum_{k=1}^n Z_k\Rightarrow N(0,\sigma^2)$。
