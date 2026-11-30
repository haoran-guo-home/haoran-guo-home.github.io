---
title: "阶段四：大系统中松弛何时是紧的（B11–B14）"
series: "主线 B：马尔可夫系统的稳定性与控制"
order: 4
date: 2026-11-30
---

## B11 大系统的确定性近似（均值场极限，Kurtz 定理）

### 核心

**定理 B11.1（Kurtz 定理）** 设 $L\subseteq\mathbb{R}^d$ 为有限的跳跃向量集合，连续时间马氏链 $X^N$ 在状态 $x$ 处以速率 $Nq_\ell(x)$ 跳到 $x+\ell/N$，$q_\ell$ 有界，且漂移 $F(x)=\sum_{\ell\in L}\ell\,q_\ell(x)$ 是 Lipschitz 的。若 $X^N(0)\to x_0$ 依概率成立，$x(t)$ 为 $\dot x=F(x)$、$x(0)=x_0$ 的解，则对任意 $T>0$，
$$\sup_{0\le t\le T}|X^N(t)-x(t)|\to 0\quad\text{依概率}.$$

**引理 B11.2（Grönwall 不等式）** 设 $u$ 在 $[0,T]$ 上有界可测，$a,L\ge 0$，且 $u(t)\le a+L\int_0^tu(s)\,ds$。则 $u(t)\le a\,e^{Lt}$。

**定理 B11.3（Picard–Lindelöf 定理）** 若 $F$ 是 Lipschitz 的，则对任意 $x_0$，$\dot x=F(x)$、$x(0)=x_0$ 在 $[0,\infty)$ 上有唯一解。

**命题 B11.4（鞅部分的极大不等式控制）** 在定理 B11.1 的设定下，$X^N(t)=X^N(0)+\int_0^tF(X^N(s))\,ds+M^N(t)$，其中 $M^N$ 为鞅，且
$$\mathbb{E}\sup_{0\le t\le T}|M^N(t)|^2\le \frac{4T}{N}\sup_x\sum_{\ell\in L}|\ell|^2q_\ell(x).$$

### 延伸

**定理 B11.5（鞅问题方法；Ethier–Kurtz）** 设马氏过程 $X^N$ 的生成元为 $\mathcal{A}_N$。称 $X$ 为算子 $\mathcal{A}$ 的鞅问题的解，若对函数类 $\mathcal{C}$ 中的任意 $\varphi$，$\varphi(X(t))-\int_0^t\mathcal{A}\varphi(X(s))\,ds$ 是鞅。若 $\{X^N\}$ 胎紧，对任意 $\varphi\in\mathcal{C}$，$\sup_x|\mathcal{A}_N\varphi(x)-\mathcal{A}\varphi(x)|\to 0$，$X^N(0)$ 依分布收敛，且 $\mathcal{A}$ 的鞅问题的解唯一，则 $X^N$ 依分布收敛到该解。

**定理 B11.6（离散时间均值场模型；Benaïm–Le Boudec）** 设 $X^N_k$ 为离散时间马氏链，$\epsilon_N\to 0$，且
$$\mathbb{E}[X^N_{k+1}-X^N_k\mid X^N_k=x]=\epsilon_NF(x)+o(\epsilon_N),\qquad \mathbb{E}\big[|X^N_{k+1}-X^N_k|^2\mid X^N_k\big]=O(\epsilon_N^2),$$
其中 $o(\cdot),O(\cdot)$ 关于 $x$ 一致，$F$ 是 Lipschitz 的。若 $X^N_0\to x_0$，则对任意 $T>0$，$\sup_{0\le t\le T}\big|X^N_{\lfloor t/\epsilon_N\rfloor}-x(t)\big|\to 0$ 依概率成立。

**定理 B11.7（混沌传播；Sznitman）** 设 $(Z^N_1,\dots,Z^N_N)$ 可交换，$\mu$ 为概率测度。则 $\frac1N\sum_{i=1}^N\delta_{Z^N_i}$ 依分布收敛到 $\mu$，当且仅当对任意固定的 $k$，$(Z^N_1,\dots,Z^N_k)$ 的分布弱收敛到 $\mu^{\otimes k}$。

**定理 B11.8（不连续漂移下的微分包含；Gast–Gaujal）** 在定理 B11.1 的设定下，若 $F$ 有界但不连续，则 $X^N$ 的极限点几乎必然是微分包含
$$\dot x\in\bigcap_{\delta>0}\overline{\mathrm{conv}}\,F\big(\{y:\ |y-x|<\delta\}\big)$$
的解，其中 $\overline{\mathrm{conv}}$ 表示闭凸包。

## B12 松弛策略的渐近最优性（不动点与全局吸引子）

### 核心

**定理 B12.1（Lyapunov 稳定性定理）** 设 $F(x^*)=0$。若存在连续可微的 $V$，使 $V(x^*)=0$，$x\ne x^*$ 时 $V(x)>0$ 且 $\nabla V(x)^\top F(x)<0$，并且 $|x|\to\infty$ 时 $V(x)\to\infty$，则 $x^*$ 是 $\dot x=F(x)$ 的全局渐近稳定平衡点。

**定理 B12.2（LaSalle 不变原理）** 设 $\Omega$ 为 $\dot x=F(x)$ 的正不变紧集，$V$ 连续可微，且在 $\Omega$ 上 $\nabla V^\top F\le 0$。则从 $\Omega$ 出发的轨线都收敛到 $\{x\in\Omega:\ \nabla V(x)^\top F(x)=0\}$ 中的最大不变集。

**定理 B12.3（Hartman–Grobman 定理）** 设 $F$ 连续可微，$F(x^*)=0$，$J=DF(x^*)$ 没有实部为零的特征值。则在 $x^*$ 的邻域内，$\dot x=F(x)$ 的流与 $\dot y=Jy$ 的流拓扑共轭。若 $J$ 的特征值实部都为负，则 $x^*$ 局部指数稳定。

**定理 B12.4（平稳分布收敛；Benaïm–Le Boudec）** 在定理 B11.1 的设定下，设状态空间紧，$\Pi^N$ 为 $X^N$ 的平稳分布。若 $\dot x=F(x)$ 有全局渐近稳定的平衡点 $x^*$，则 $\Pi^N$ 弱收敛到 $\delta_{x^*}$。

**定理 B12.5（Weber–Weiss 定理）** 设 restless bandit 的 $N$ 个臂同质且可索引，主动比例为 $\alpha$，$g^N$ 为 Whittle 指标策略下每臂的长期平均报酬，$g^{\mathrm{LP}}$ 为单臂流体 LP 的最优值（定义 B10.3、B10.5）。若该策略下的流体 ODE 有全局渐近稳定的平衡点，则 $g^N\to g^{\mathrm{LP}}$；不满足该条件时，存在 $g^N\not\to g^{\mathrm{LP}}$ 的反例。

### 延伸

**定理 B12.6（渐近伪轨道；Benaïm–Hirsch）** 设 $\Phi_s$ 为 $\dot x=F(x)$ 的流。称连续函数 $z$ 为渐近伪轨道，若对任意 $T>0$，$\lim_{t\to\infty}\sup_{0\le s\le T}|z(t+s)-\Phi_s(z(t))|=0$。若 $z$ 是有界的渐近伪轨道，且 $\dot x=F(x)$ 有全局渐近稳定的平衡点 $x^*$，则 $z(t)\to x^*$。

**定理 B12.7（LP 优先级策略的渐近最优性；Verloop）** 在定理 B12.5 的设定下（不要求可索引），记 $g^N$ 为 LP 优先级策略下每臂的长期平均报酬。若该策略下的流体 ODE 有全局渐近稳定的平衡点，则 $g^N\to g^{\mathrm{LP}}$。

**定理 B12.8（去掉全局吸引子假设；Hong–Xie–Chen–Wang）** 在定理 B12.7 的设定下，若流体 LP 最优策略下的单臂马氏链是非周期的单链，则存在策略使 $g^{\mathrm{LP}}-g^N=O(1/\sqrt{N})$。

**定理 B12.9（随机逼近的 ODE 方法；Kushner–Yin；Borkar）** 设 $\theta_{n+1}=\theta_n+\eta_n\big(F(\theta_n)+\varepsilon_{n+1}\big)$，$F$ 是 Lipschitz 的，$\sum_n\eta_n=\infty$，$\sum_n\eta_n^2<\infty$，$(\varepsilon_n)$ 为条件二阶矩有界的鞅差序列，且 $\sup_n|\theta_n|<\infty$ 几乎必然。若 $\dot\theta=F(\theta)$ 有全局渐近稳定的平衡点 $\theta^*$，则 $\theta_n\to\theta^*$ 几乎必然。

**定理 B12.10（平均报酬 TD 学习的收敛；Tsitsiklis–Van Roy）** 设有限马氏链不可约、非周期，转移矩阵为 $P$，平稳分布为 $\pi$，单步报酬为 $f$；特征矩阵 $\Phi$ 的列线性无关，且列空间不含常数向量。则步长满足 $\sum_n\eta_n=\infty$、$\sum_n\eta_n^2<\infty$ 的线性平均报酬 TD(0) 的参数几乎必然收敛到方程
$$\Phi\theta=\mathrm{Proj}_\pi\big(f-\pi(f)\mathbf{1}+P\Phi\theta\big)$$
的唯一解，其中 $\mathrm{Proj}_\pi$ 为 $L^2(\pi)$ 中到 $\Phi$ 列空间的正交投影。

**定理 B12.11（两选择的幂；Vvedenskaya–Dobrushin–Karpelevich；Mitzenmacher）** 设 $N$ 个服务台的服务时间服从均值为 $1$ 的指数分布，顾客按速率 $\lambda N$（$\lambda<1$）的 Poisson 过程到达，每个顾客随机抽取两个服务台并加入较短的队列。则当 $N\to\infty$ 时，稳态下队长至少为 $k$ 的服务台比例收敛到 $\lambda^{2^k-1}$。

**定理 B12.12（Dai 流体模型稳定性定理与 Rybko–Stolyar 反例）** 对开放多类排队网络，若其流体模型稳定（流体解都在有限时间内到达 $0$），则排队网络的马氏过程是正 Harris 常返的（Dai）。存在每个服务站负荷都小于 $1$、但在某个静态优先级策略下不稳定的两站网络（Rybko–Stolyar）。

## B13 与最优的差距（最优性间隙的阶）

### 核心

**定理 B13.1（Kurtz 定理的收敛速率）** 在定理 B11.1 的设定下，设 $F$ 是 $L$-Lipschitz 的。则对任意 $T>0$，存在与 $N$ 无关的常数 $C_T$，使
$$\mathbb{E}\sup_{0\le t\le T}|X^N(t)-x(t)|\le \Big(\mathbb{E}|X^N(0)-x_0|+\frac{C_T}{\sqrt{N}}\Big)e^{LT}.$$

**定理 B13.2（Hoffman 界）** 设 $A$ 为矩阵。则存在只依赖于 $A$ 的常数 $c_A$，使对任意 $b$ 和 $y$，只要 $\{y':\ Ay'\le b\}$ 非空，就有
$$\mathrm{dist}\big(y,\{y':\ Ay'\le b\}\big)\le c_A\,\big|(Ay-b)^+\big|.$$

**定理 B13.3（指数渐近最优；Gast–Gaujal–Yan）** 在定理 B12.7 的设定下，设 LP 优先级策略下的流体 ODE 有全局指数稳定的平衡点。则 $g^{\mathrm{LP}}-g^N=O(1/\sqrt{N})$；若流体 LP 还非退化（存在状态 $x$ 使 $\nu^*(x,0)>0$ 且 $\nu^*(x,1)>0$），则存在 $c>0$ 使 $g^{\mathrm{LP}}-g^N=O(e^{-cN})$。

### 延伸

**定理 B13.4（Freidlin–Wentzell 理论）** 设 $dX^\epsilon=F(X^\epsilon)\,dt+\sqrt{\epsilon}\,dB$，$X^\epsilon(0)=x$，$F$ 是 Lipschitz 的，$B$ 为标准布朗运动。则当 $\epsilon\to 0$ 时，$X^\epsilon$ 在 $C[0,T]$ 中以 $\epsilon$ 为尺度满足大偏差原理，速率函数为
$$I(\phi)=\frac12\int_0^T\big|\dot\phi(t)-F(\phi(t))\big|^2\,dt$$
（$\phi$ 绝对连续且 $\phi(0)=x$，否则 $I(\phi)=\infty$）。

**定理 B13.5（有限期 restless bandit；Zayas-Cabán–Jasin–Wang；Brown–Smith）** 对有限期 restless bandit，记每臂的流体 LP 上界为 $v^{\mathrm{LP}}$。则存在策略，其每臂的期望总报酬 $v^N$ 满足 $v^{\mathrm{LP}}-v^N=O(1/\sqrt{N})$。

**定理 B13.6（Beating the CLT；Zhang–Frazier）** 在定理 B13.5 的设定下，若流体 LP 非退化，则存在策略使 $v^{\mathrm{LP}}-v^N=O(1/N)$。

**定理 B13.7（网络收益管理的重解结果；Jasin–Kumar；Bumpensanti–Wang；Vera–Banerjee）** 设网络收益管理问题的容量与需求都按 $k$ 同比放大。非退化时，周期性重解确定性 LP 的策略相对 LP 上界的期望收益损失为 $O(1)$（Jasin–Kumar）；适当选择重解时刻，不需要非退化也能达到 $O(1)$（Bumpensanti–Wang）。基于补偿耦合的策略相对事后最优收益的期望遗憾为 $O(1)$（Vera–Banerjee）。

**定理 B13.8（均值场近似误差的 Stein 方法；Ying；Gast）** 在定理 B12.4 的设定下，设 $F$ 二阶连续可微，$DF(x^*)$ 的特征值实部都为负。则 $\mathbb{E}_{\Pi^N}|X^N-x^*|^2=O(1/N)$（Ying）；对任意二阶连续可微的 $\varphi$，$\mathbb{E}_{\Pi^N}\varphi(X^N)-\varphi(x^*)=O(1/N)$（Gast）。

## B14 确定性近似之外的波动（扩散近似）

### 核心

**定理 B14.1（Kurtz 扩散极限）** 在定理 B11.1 的设定下，设 $F$ 与各 $q_\ell$ 连续可微，记 $G(x)=\sum_{\ell\in L}\ell\ell^\top q_\ell(x)$。若 $\sqrt{N}(X^N(0)-x_0)\to U(0)$，则 $\sqrt{N}\big(X^N(t)-x(t)\big)$ 在 $D[0,T]$ 中依分布收敛到
$$dU(t)=DF(x(t))\,U(t)\,dt+G(x(t))^{1/2}\,dB(t)$$
的解，其中 $B$ 为 $d$ 维标准布朗运动。

**定理 B14.2（连续时间鞅泛函中心极限定理）** 设 $M_N$ 为 $\mathbb{R}^d$ 值局部鞅，$M_N(0)=0$，最大跳跃的期望趋于 $0$，且对任意 $t$，可料二次协变差 $\langle M_N\rangle_t$ 依概率收敛到连续的确定函数 $C(t)$。则 $M_N$ 依分布收敛到连续、增量独立、协方差为 $C(t)$ 的 Gauss 过程。

**定理 B14.3（Ornstein–Uhlenbeck 过程与 Lyapunov 方程）** 设 $dU=JU\,dt+\Sigma^{1/2}dB$，$J$ 的特征值实部都为负。则 $U$ 有唯一平稳分布 $N(0,S)$，$S$ 是 $JS+SJ^\top+\Sigma=0$ 的唯一解。

**定理 B14.4（线性噪声近似；van Kampen）** 在定理 B12.4 的设定下，设 $J=DF(x^*)$ 的特征值实部都为负，$G$ 如定理 B14.1。则在 $\Pi^N$ 下，$\sqrt{N}(X^N-x^*)$ 依分布收敛到 $N(0,S)$，其中 $JS+SJ^\top+G(x^*)=0$。

### 延伸

**定理 B14.5（Skorokhod 反射映射）** 对 $y\in D[0,\infty)$，$y(0)\ge 0$，令 $l(t)=\sup_{s\le t}(-y(s))^+$，$z=y+l$。则 $(z,l)$ 是唯一满足 $z\ge 0$、$l$ 非减、$l(0)=0$ 且 $l$ 只在 $z=0$ 时增加的一对函数；映射 $y\mapsto z$ 在上确界范数下是 $2$-Lipschitz 的。

**定理 B14.6（重交通扩散近似；Kingman；Iglehart–Whitt）** 设一列 GI/G/1 排队的增量（服务时间减到达间隔）均值为 $-\delta\to 0$，方差趋于 $\sigma^2$，且平方一致可积。则稳态等待时间 $W$ 满足 $\frac{2\delta}{\sigma^2}W$ 依分布收敛到参数为 $1$ 的指数分布（Kingman）。若 $\delta=\theta/\sqrt{n}$，则 $\big(W_{\lfloor nt\rfloor}/\sqrt{n}\big)_{t\ge 0}$ 依分布收敛到漂移为 $-\theta$、方差为 $\sigma^2$ 的布朗运动经定理 B14.5 的映射得到的反射布朗运动（Iglehart–Whitt）。

**定理 B14.7（Halfin–Whitt 定理）** 设 M/M/$N$ 排队的服务率为 $1$，到达率为 $\lambda_N$，且 $\sqrt{N}(1-\lambda_N/N)\to\beta>0$。则稳态下顾客需要等待的概率收敛到 $\big(1+\beta\Phi(\beta)/\phi(\beta)\big)^{-1}$，其中 $\phi,\Phi$ 为标准正态密度与分布函数。

**定理 B14.8（状态空间坍缩；Bramson；Williams）** 对多类排队网络，若流体模型的不变状态集具有一致吸引性，则重交通下扩散尺度的队长向量与该集合的距离依概率趋于 $0$（Bramson）；若再有反射矩阵满足 completely-$\mathcal{S}$ 条件，则扩散尺度的工作量过程依分布收敛到半鞅反射布朗运动（Williams）。

**定理 B14.9（重交通下的漂移法；Eryilmaz–Srikant）** 设离散时间单队列 $q_{n+1}=(q_n+A_n-U_n)^+$，到达 $A_n$ 与服务 $U_n$ 有界且独立同分布，$\epsilon=\mathbb{E}U_n-\mathbb{E}A_n>0$，方差分别趋于 $\sigma_A^2$ 与 $\sigma_U^2$。则稳态队长满足
$$\lim_{\epsilon\downarrow 0}\epsilon\,\mathbb{E}q=\frac{\sigma_A^2+\sigma_U^2}{2}.$$

**定理 B14.10（稳态扩散近似的 Stein 方法；Braverman–Dai–Feng）** 设 M/M/$N$ 排队处于 Halfin–Whitt 区域，$\tilde X^N$ 为中心化并除以 $\sqrt{N}$ 后的稳态顾客数，$Y$ 为对应扩散过程的平稳分布。则存在与 $N$ 无关的常数 $C$，使对任意 $1$-Lipschitz 函数 $\varphi$，$|\mathbb{E}\varphi(\tilde X^N)-\mathbb{E}\varphi(Y)|\le C/\sqrt{N}$。

**定理 B14.11（细化均值场；Gast–Van Houdt）** 在定理 B13.8 的条件下，存在只依赖于 $F$ 在 $x^*$ 处的一、二阶导数和 $G(x^*)$ 的向量 $\Delta$，使
$$\mathbb{E}_{\Pi^N}X^N=x^*+\frac{\Delta}{N}+o\Big(\frac1N\Big).$$
