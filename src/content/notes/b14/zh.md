---
title: "B14 确定性近似之外的波动（扩散近似）"
series: "阶段四：大系统中松弛何时是紧的（B11–B14）"
seriesOrder: 9
order: 4
date: 2026-11-30
---

## 核心

**定理 B14.1（Kurtz 扩散极限）** 在定理 B11.1 的设定下，设 $F$ 与各 $q_\ell$ 连续可微，记 $G(x)=\sum_{\ell\in L}\ell\ell^\top q_\ell(x)$。若 $\sqrt{N}(X^N(0)-x_0)\to U(0)$，则 $\sqrt{N}\big(X^N(t)-x(t)\big)$ 在 $D[0,T]$ 中依分布收敛到
$$dU(t)=DF(x(t))\,U(t)\,dt+G(x(t))^{1/2}\,dB(t)$$
的解，其中 $B$ 为 $d$ 维标准布朗运动。

**定理 B14.2（连续时间鞅泛函中心极限定理）** 设 $M_N$ 为 $\mathbb{R}^d$ 值局部鞅，$M_N(0)=0$，最大跳跃的期望趋于 $0$，且对任意 $t$，可料二次协变差 $\langle M_N\rangle_t$ 依概率收敛到连续的确定函数 $C(t)$。则 $M_N$ 依分布收敛到连续、增量独立、协方差为 $C(t)$ 的 Gauss 过程。

**定理 B14.3（Ornstein–Uhlenbeck 过程与 Lyapunov 方程）** 设 $dU=JU\,dt+\Sigma^{1/2}dB$，$J$ 的特征值实部都为负。则 $U$ 有唯一平稳分布 $N(0,S)$，$S$ 是 $JS+SJ^\top+\Sigma=0$ 的唯一解。

**定理 B14.4（线性噪声近似；van Kampen）** 在定理 B12.4 的设定下，设 $J=DF(x^*)$ 的特征值实部都为负，$G$ 如定理 B14.1。则在 $\Pi^N$ 下，$\sqrt{N}(X^N-x^*)$ 依分布收敛到 $N(0,S)$，其中 $JS+SJ^\top+G(x^*)=0$。

## 延伸

**定理 B14.5（Skorokhod 反射映射）** 对 $y\in D[0,\infty)$，$y(0)\ge 0$，令 $l(t)=\sup_{s\le t}(-y(s))^+$，$z=y+l$。则 $(z,l)$ 是唯一满足 $z\ge 0$、$l$ 非减、$l(0)=0$ 且 $l$ 只在 $z=0$ 时增加的一对函数；映射 $y\mapsto z$ 在上确界范数下是 $2$-Lipschitz 的。

**定理 B14.6（重交通扩散近似；Kingman；Iglehart–Whitt）** 设一列 GI/G/1 排队的增量（服务时间减到达间隔）均值为 $-\delta\to 0$，方差趋于 $\sigma^2$，且平方一致可积。则稳态等待时间 $W$ 满足 $\frac{2\delta}{\sigma^2}W$ 依分布收敛到参数为 $1$ 的指数分布（Kingman）。若 $\delta=\theta/\sqrt{n}$，则 $\big(W_{\lfloor nt\rfloor}/\sqrt{n}\big)_{t\ge 0}$ 依分布收敛到漂移为 $-\theta$、方差为 $\sigma^2$ 的布朗运动经定理 B14.5 的映射得到的反射布朗运动（Iglehart–Whitt）。

**定理 B14.7（Halfin–Whitt 定理）** 设 M/M/$N$ 排队的服务率为 $1$，到达率为 $\lambda_N$，且 $\sqrt{N}(1-\lambda_N/N)\to\beta>0$。则稳态下顾客需要等待的概率收敛到 $\big(1+\beta\Phi(\beta)/\phi(\beta)\big)^{-1}$，其中 $\phi,\Phi$ 为标准正态密度与分布函数。

**定理 B14.8（状态空间坍缩；Bramson；Williams）** 对多类排队网络，若流体模型的不变状态集具有一致吸引性，则重交通下扩散尺度的队长向量与该集合的距离依概率趋于 $0$（Bramson）；若再有反射矩阵满足 completely-$\mathcal{S}$ 条件，则扩散尺度的工作量过程依分布收敛到半鞅反射布朗运动（Williams）。

**定理 B14.9（重交通下的漂移法；Eryilmaz–Srikant）** 设离散时间单队列 $q_{n+1}=(q_n+A_n-U_n)^+$，到达 $A_n$ 与服务 $U_n$ 有界且独立同分布，$\epsilon=\mathbb{E}U_n-\mathbb{E}A_n>0$，方差分别趋于 $\sigma_A^2$ 与 $\sigma_U^2$。则稳态队长满足
$$\lim_{\epsilon\downarrow 0}\epsilon\,\mathbb{E}q=\frac{\sigma_A^2+\sigma_U^2}{2}.$$

**定理 B14.10（稳态扩散近似的 Stein 方法；Braverman–Dai–Feng）** 设 M/M/$N$ 排队处于 Halfin–Whitt 区域，$\tilde X^N$ 为中心化并除以 $\sqrt{N}$ 后的稳态顾客数，$Y$ 为对应扩散过程的平稳分布。则存在与 $N$ 无关的常数 $C$，使对任意 $1$-Lipschitz 函数 $\varphi$，$|\mathbb{E}\varphi(\tilde X^N)-\mathbb{E}\varphi(Y)|\le C/\sqrt{N}$。

**定理 B14.11（细化均值场；Gast–Van Houdt）** 在定理 B13.8 的条件下，存在只依赖于 $F$ 在 $x^*$ 处的一、二阶导数和 $G(x^*)$ 的向量 $\Delta$，使
$$\mathbb{E}_{\Pi^N}X^N=x^*+\frac{\Delta}{N}+o\Big(\frac1N\Big).$$
