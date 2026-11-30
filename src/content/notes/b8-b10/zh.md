---
title: "阶段三：加入资源约束（B8–B10）"
series: "主线 B：马尔可夫系统的稳定性与控制"
order: 3
date: 2026-11-30
---

## B8 带平均约束的决策（约束 MDP）

### 核心

**定义 B8.1（约束 MDP 与占用测度）** 设有限 MDP 是单链的，报酬为 $r(x,a)$，转移概率为 $P(y\mid x,a)$，成本向量为 $d(x,a)\in\mathbb{R}^m$，上限为 $D\in\mathbb{R}^m$。约束 MDP 是在平均成本不超过 $D$ 的策略中最大化平均报酬。记 $\langle r,\nu\rangle=\sum_{x,a}r(x,a)\nu(x,a)$，占用测度集合
$$\mathcal{N}=\Big\{\nu\ge 0:\ \sum_{x,a}\nu(x,a)=1,\ \sum_a\nu(y,a)=\sum_{x,a}\nu(x,a)P(y\mid x,a),\ \forall y\Big\}.$$

**定理 B8.2（平稳随机策略最优；Altman）** 若约束 MDP 可行，$\nu^*$ 为线性规划 $\max\{\langle r,\nu\rangle:\ \nu\in\mathcal{N},\ \langle d,\nu\rangle\le D\}$ 的最优解，则平稳随机策略 $\pi^*(a\mid x)=\nu^*(x,a)/\sum_{a'}\nu^*(x,a')$ 是最优的。

**定理 B8.3（随机化状态个数的上界）** 若约束 MDP 可行，则存在一个最优平稳策略，它至多在 $m$ 个状态上随机化。

**定理 B8.4（Lagrangian 对偶与鞍点）** 记平稳随机策略 $\pi$ 的平均报酬与平均成本向量分别为 $g_r^\pi$ 与 $g_d^\pi$。若存在策略使 $g_d^\pi<D$，则
$$\max_\pi\min_{\lambda\ge 0}\big\{g_r^\pi-\lambda^\top(g_d^\pi-D)\big\}=\min_{\lambda\ge 0}\max_\pi\big\{g_r^\pi-\lambda^\top(g_d^\pi-D)\big\},$$
且存在鞍点 $(\pi^*,\lambda^*)$，其中 $\pi^*$ 是约束 MDP 的最优策略。

**定理 B8.5（Beutler–Ross 定理）** 设 $m=1$，且存在策略使 $g_d^\pi<D$。则存在一个最优策略，它是两个至多在一个状态上不同的平稳确定性策略的随机混合。

### 延伸

**定理 B8.6（Carathéodory 定理）** $\mathbb{R}^d$ 中集合 $\Gamma$ 的凸包中的每个点，都是 $\Gamma$ 中至多 $d+1$ 个点的凸组合。

**定理 B8.7（Sion 极小极大定理）** 设 $\mathcal{U}$ 为紧凸集，$\mathcal{V}$ 为凸集，$\ell(u,v)$ 关于 $u$ 上半连续且拟凹、关于 $v$ 下半连续且拟凸。则
$$\max_{u\in\mathcal{U}}\inf_{v\in\mathcal{V}}\ell(u,v)=\inf_{v\in\mathcal{V}}\max_{u\in\mathcal{U}}\ell(u,v).$$

## B9 共享资源的多个子系统（弱耦合 DP 与 restless bandit）

### 核心

**定义 B9.1（弱耦合 DP 与 restless bandit；Whittle）** 设有 $N$ 个子系统，子系统 $k$ 在状态 $x_k$ 选择动作 $a_k$，获得报酬 $r_k(x_k,a_k)$，并按 $P_k(\cdot\mid x_k,a_k)$ 独立转移；各子系统只通过每期的联结约束 $\sum_{k=1}^Nd_k(x_k,a_k)\le D$ 相互耦合，其中 $d_k,D\in\mathbb{R}^m$。称之为弱耦合 DP。若 $a_k\in\{0,1\}$，且联结约束为 $\sum_{k=1}^Na_k=M$，称之为 restless bandit，$a_k=1$ 称为主动。

**定理 B9.2（Gittins 指标定理）** 在 restless bandit 中，设 $M=1$，被动的臂状态不变且无报酬，目标为折扣因子 $\beta\in(0,1)$ 下的期望折扣总报酬。定义
$$G_k(x)=\sup_{\tau\ge 1}\frac{\mathbb{E}_x\sum_{t=0}^{\tau-1}\beta^tr_k(X_t,1)}{\mathbb{E}_x\sum_{t=0}^{\tau-1}\beta^t},$$
其中 $X_t$ 为一直主动时臂 $k$ 的状态，$\tau$ 取遍停时。则每期选择 $G_k(x_k)$ 最大的臂是最优的。

**定理 B9.3（Papadimitriou–Tsitsiklis 定理）** 判定 restless bandit 的最优平均报酬是否超过给定阈值，是 PSPACE-hard 问题。

### 延伸

**定理 B9.4（Gittins 指标的退休表述；Whittle）** 在定理 B9.2 的设定下，对单个臂 $k$，记 $R_k(x)$ 为“继续玩或永久退出并一次性获得 $R$”的问题中，在状态 $x$ 立即退出为最优的最小 $R$。则 $G_k(x)=(1-\beta)R_k(x)$。

**定理 B9.5（Klimov 模型）** 在多类 M/G/1 排队中，第 $i$ 类顾客服务完成后以概率 $p_{ij}$ 变为第 $j$ 类或离开系统，单位时间持有成本为 $c_i$。则在非抢占、不空闲的策略中，按 Klimov 算法计算的类别指标给予优先级，使长期平均持有成本最小。

## B10 松弛问题的上界与策略（Lagrangian 松弛与流体松弛）

### 核心

**定理 B10.1（Lagrangian 弱对偶上界）** 在定义 B9.1 的弱耦合 DP 中，记最优平均报酬为 $g^*$；对 $\lambda\ge 0$，记 $g_k(\lambda)$ 为子系统 $k$ 以 $r_k-\lambda^\top d_k$ 为报酬、不受联结约束时的最优平均报酬。则
$$g^*\le \lambda^\top D+\sum_{k=1}^Ng_k(\lambda).$$

**定理 B10.2（Lagrangian 对偶等于流体 LP）** 在定理 B10.1 的设定下，设各子系统有限且单链，$\mathcal{N}_k$ 为子系统 $k$ 的占用测度集合（定义 B8.1）。则
$$\min_{\lambda\ge 0}\Big\{\lambda^\top D+\sum_{k=1}^Ng_k(\lambda)\Big\}=\max\Big\{\sum_{k=1}^N\langle r_k,\nu_k\rangle:\ \nu_k\in\mathcal{N}_k,\ \sum_{k=1}^N\langle d_k,\nu_k\rangle\le D\Big\}.$$

**定义 B10.3（可索引性与 Whittle 指标）** 对 restless bandit 的单个臂，考虑被动时额外获得补贴 $\lambda$ 的单臂问题，记 $\mathcal{P}(\lambda)$ 为被动最优的状态集合。若 $\mathcal{P}(\lambda)$ 随 $\lambda$ 从空集单调增大到全部状态，称该臂可索引，称 $W(x)=\inf\{\lambda:\ x\in\mathcal{P}(\lambda)\}$ 为 Whittle 指标。Whittle 指标策略每期让 $W(x_k)$ 最大的 $M$ 个臂主动。

**定理 B10.4（阈值策略推出可索引）** 设单臂的状态集是全序的，且对任意 $\lambda$，存在最优的阈值策略（状态大于阈值 $\theta(\lambda)$ 时主动），$\theta(\lambda)$ 关于 $\lambda$ 非减。则该臂可索引。

**定义 B10.5（流体 LP 与 LP 优先级策略；Verloop；Gast–Gaujal–Yan）** 设 restless bandit 的 $N$ 个臂同质，主动比例为 $\alpha=M/N$。称
$$g^{\mathrm{LP}}=\max\Big\{\langle r,\nu\rangle:\ \nu\in\mathcal{N},\ \sum_x\nu(x,1)=\alpha\Big\}$$
为单臂流体 LP，$\nu^*$ 为其最优解。把状态排序，使 $\nu^*(x,0)=0$ 的状态在前、$\nu^*(x,1)=0$ 的状态在后，每期按此顺序把 $M$ 个主动名额分给排在前面的状态上的臂，这类策略称为 LP 优先级策略。

### 延伸

**定理 B10.6（部分守恒律判据；Niño-Mora）** 若单臂满足部分守恒律（PCL）条件，则它可索引，且 Whittle 指标可由自适应贪婪算法求得。

**定理 B10.7（可达区域与守恒律；Bertsimas–Niño-Mora）** 若多类排队系统的性能向量满足强守恒律，则其可达区域是扩展多拟阵，线性目标的最优值由某个优先级策略达到，该优先级可由自适应贪婪算法求得。

**定理 B10.8（Lagrangian 与 ALP 松弛的比较；Adelman–Mersereau）** 在折扣的弱耦合 DP 中，记最优值为 $V^*$，Lagrangian 松弛的上界为 $V^{\mathrm{LR}}$，以可分基函数构造的近似 LP 的上界为 $V^{\mathrm{ALP}}$。则 $V^*\le V^{\mathrm{ALP}}\le V^{\mathrm{LR}}$。

**定理 B10.9（信息松弛对偶；Brown–Smith–Sun）** 设有限期问题由独立的外生噪声 $\xi_1,\dots,\xi_T$ 驱动，最优值为 $V_0(x)$。若惩罚 $z_t$ 依赖于 $(X_t,A_t,X_{t+1})$，且 $\mathbb{E}[z_t\mid X_t,A_t]=0$，则
$$V_0(x)\le \mathbb{E}_x\Big[\max_{a_0,\dots,a_{T-1}}\sum_{t=0}^{T-1}\big(r_t(X_t,a_t)-z_t\big)+r_T(X_T)\Big],$$
其中内层最大化在 $\xi_1,\dots,\xi_T$ 已知的条件下进行。取 $z_t=V_{t+1}(X_{t+1})-\mathbb{E}[V_{t+1}(X_{t+1})\mid X_t,A_t]$ 时等号成立。

**定理 B10.10（网络收益管理的确定性 LP 上界与 bid price；Gallego–van Ryzin；Talluri–van Ryzin）** 设资源容量向量为 $D$，产品 $j$ 的票价为 $r_j$、占用资源向量为 $d_j$、总需求为 $\Lambda_j$。则最优期望收益不超过
$$\max_y\Big\{\sum_jr_jy_j:\ \sum_jd_jy_j\le D,\ 0\le y_j\le\mathbb{E}\Lambda_j\Big\}.$$
记 $\lambda^*$ 为容量约束的最优对偶解，bid price 策略在剩余容量足够且 $r_j\ge\lambda^{*\top}d_j$ 时接受产品 $j$。
