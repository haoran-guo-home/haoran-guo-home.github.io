---
title: "B12 松弛策略的渐近最优性（不动点与全局吸引子）"
series: "阶段四：大系统中松弛何时是紧的（B11–B14）"
seriesOrder: 9
order: 2
date: 2026-11-30
---

## 核心

**定理 B12.1（Lyapunov 稳定性定理）** 设 $F(x^*)=0$。若存在连续可微的 $V$，使 $V(x^*)=0$，$x\ne x^*$ 时 $V(x)>0$ 且 $\nabla V(x)^\top F(x)<0$，并且 $|x|\to\infty$ 时 $V(x)\to\infty$，则 $x^*$ 是 $\dot x=F(x)$ 的全局渐近稳定平衡点。

**定理 B12.2（LaSalle 不变原理）** 设 $\Omega$ 为 $\dot x=F(x)$ 的正不变紧集，$V$ 连续可微，且在 $\Omega$ 上 $\nabla V^\top F\le 0$。则从 $\Omega$ 出发的轨线都收敛到 $\{x\in\Omega:\ \nabla V(x)^\top F(x)=0\}$ 中的最大不变集。

**定理 B12.3（Hartman–Grobman 定理）** 设 $F$ 连续可微，$F(x^*)=0$，$J=DF(x^*)$ 没有实部为零的特征值。则在 $x^*$ 的邻域内，$\dot x=F(x)$ 的流与 $\dot y=Jy$ 的流拓扑共轭。若 $J$ 的特征值实部都为负，则 $x^*$ 局部指数稳定。

**定理 B12.4（平稳分布收敛；Benaïm–Le Boudec）** 在定理 B11.1 的设定下，设状态空间紧，$\Pi^N$ 为 $X^N$ 的平稳分布。若 $\dot x=F(x)$ 有全局渐近稳定的平衡点 $x^*$，则 $\Pi^N$ 弱收敛到 $\delta_{x^*}$。

**定理 B12.5（Weber–Weiss 定理）** 设 restless bandit 的 $N$ 个臂同质且可索引，主动比例为 $\alpha$，$g^N$ 为 Whittle 指标策略下每臂的长期平均报酬，$g^{\mathrm{LP}}$ 为单臂流体 LP 的最优值（定义 B10.3、B10.5）。若该策略下的流体 ODE 有全局渐近稳定的平衡点，则 $g^N\to g^{\mathrm{LP}}$；不满足该条件时，存在 $g^N\not\to g^{\mathrm{LP}}$ 的反例。

## 延伸

**定理 B12.6（渐近伪轨道；Benaïm–Hirsch）** 设 $\Phi_s$ 为 $\dot x=F(x)$ 的流。称连续函数 $z$ 为渐近伪轨道，若对任意 $T>0$，$\lim_{t\to\infty}\sup_{0\le s\le T}|z(t+s)-\Phi_s(z(t))|=0$。若 $z$ 是有界的渐近伪轨道，且 $\dot x=F(x)$ 有全局渐近稳定的平衡点 $x^*$，则 $z(t)\to x^*$。

**定理 B12.7（LP 优先级策略的渐近最优性；Verloop）** 在定理 B12.5 的设定下（不要求可索引），记 $g^N$ 为 LP 优先级策略下每臂的长期平均报酬。若该策略下的流体 ODE 有全局渐近稳定的平衡点，则 $g^N\to g^{\mathrm{LP}}$。

**定理 B12.8（去掉全局吸引子假设；Hong–Xie–Chen–Wang）** 在定理 B12.7 的设定下，若流体 LP 最优策略下的单臂马氏链是非周期的单链，则存在策略使 $g^{\mathrm{LP}}-g^N=O(1/\sqrt{N})$。

**定理 B12.9（随机逼近的 ODE 方法；Kushner–Yin；Borkar）** 设 $\theta_{n+1}=\theta_n+\eta_n\big(F(\theta_n)+\varepsilon_{n+1}\big)$，$F$ 是 Lipschitz 的，$\sum_n\eta_n=\infty$，$\sum_n\eta_n^2<\infty$，$(\varepsilon_n)$ 为条件二阶矩有界的鞅差序列，且 $\sup_n|\theta_n|<\infty$ 几乎必然。若 $\dot\theta=F(\theta)$ 有全局渐近稳定的平衡点 $\theta^*$，则 $\theta_n\to\theta^*$ 几乎必然。

**定理 B12.10（平均报酬 TD 学习的收敛；Tsitsiklis–Van Roy）** 设有限马氏链不可约、非周期，转移矩阵为 $P$，平稳分布为 $\pi$，单步报酬为 $f$；特征矩阵 $\Phi$ 的列线性无关，且列空间不含常数向量。则步长满足 $\sum_n\eta_n=\infty$、$\sum_n\eta_n^2<\infty$ 的线性平均报酬 TD(0) 的参数几乎必然收敛到方程
$$\Phi\theta=\mathrm{Proj}_\pi\big(f-\pi(f)\mathbf{1}+P\Phi\theta\big)$$
的唯一解，其中 $\mathrm{Proj}_\pi$ 为 $L^2(\pi)$ 中到 $\Phi$ 列空间的正交投影。

**定理 B12.11（两选择的幂；Vvedenskaya–Dobrushin–Karpelevich；Mitzenmacher）** 设 $N$ 个服务台的服务时间服从均值为 $1$ 的指数分布，顾客按速率 $\lambda N$（$\lambda<1$）的 Poisson 过程到达，每个顾客随机抽取两个服务台并加入较短的队列。则当 $N\to\infty$ 时，稳态下队长至少为 $k$ 的服务台比例收敛到 $\lambda^{2^k-1}$。

**定理 B12.12（Dai 流体模型稳定性定理与 Rybko–Stolyar 反例）** 对开放多类排队网络，若其流体模型稳定（流体解都在有限时间内到达 $0$），则排队网络的马氏过程是正 Harris 常返的（Dai）。存在每个服务站负荷都小于 $1$、但在某个静态优先级策略下不稳定的两站网络（Rybko–Stolyar）。
