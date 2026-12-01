---
title: "A11 对所有时刻同时成立的界（时间一致界）"
series: "阶段四：鞅的集中（A9–A11）"
seriesOrder: 4
order: 3
date: 2026-11-30
---

## 核心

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

## 延伸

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
