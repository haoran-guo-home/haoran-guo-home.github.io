---
title: "B10 松弛问题的上界与策略（Lagrangian 松弛与流体松弛）"
series: "阶段三：加入资源约束（B8–B10）"
seriesOrder: 8
order: 3
date: 2026-11-30
---

## 核心

**定理 B10.1（Lagrangian 弱对偶上界）** 在定义 B9.1 的弱耦合 DP 中，记最优平均报酬为 $g^*$；对 $\lambda\ge 0$，记 $g_k(\lambda)$ 为子系统 $k$ 以 $r_k-\lambda^\top d_k$ 为报酬、不受联结约束时的最优平均报酬。则
$$g^*\le \lambda^\top D+\sum_{k=1}^Ng_k(\lambda).$$

**定理 B10.2（Lagrangian 对偶等于流体 LP）** 在定理 B10.1 的设定下，设各子系统有限且单链，$\mathcal{N}_k$ 为子系统 $k$ 的占用测度集合（定义 B8.1）。则
$$\min_{\lambda\ge 0}\Big\{\lambda^\top D+\sum_{k=1}^Ng_k(\lambda)\Big\}=\max\Big\{\sum_{k=1}^N\langle r_k,\nu_k\rangle:\ \nu_k\in\mathcal{N}_k,\ \sum_{k=1}^N\langle d_k,\nu_k\rangle\le D\Big\}.$$

**定义 B10.3（可索引性与 Whittle 指标）** 对 restless bandit 的单个臂，考虑被动时额外获得补贴 $\lambda$ 的单臂问题，记 $\mathcal{P}(\lambda)$ 为被动最优的状态集合。若 $\mathcal{P}(\lambda)$ 随 $\lambda$ 从空集单调增大到全部状态，称该臂可索引，称 $W(x)=\inf\{\lambda:\ x\in\mathcal{P}(\lambda)\}$ 为 Whittle 指标。Whittle 指标策略每期让 $W(x_k)$ 最大的 $M$ 个臂主动。

**定理 B10.4（阈值策略推出可索引）** 设单臂的状态集是全序的，且对任意 $\lambda$，存在最优的阈值策略（状态大于阈值 $\theta(\lambda)$ 时主动），$\theta(\lambda)$ 关于 $\lambda$ 非减。则该臂可索引。

**定义 B10.5（流体 LP 与 LP 优先级策略；Verloop；Gast–Gaujal–Yan）** 设 restless bandit 的 $N$ 个臂同质，主动比例为 $\alpha=M/N$。称
$$g^{\mathrm{LP}}=\max\Big\{\langle r,\nu\rangle:\ \nu\in\mathcal{N},\ \sum_x\nu(x,1)=\alpha\Big\}$$
为单臂流体 LP，$\nu^*$ 为其最优解。把状态排序，使 $\nu^*(x,0)=0$ 的状态在前、$\nu^*(x,1)=0$ 的状态在后，每期按此顺序把 $M$ 个主动名额分给排在前面的状态上的臂，这类策略称为 LP 优先级策略。

## 延伸

**定理 B10.6（部分守恒律判据；Niño-Mora）** 若单臂满足部分守恒律（PCL）条件，则它可索引，且 Whittle 指标可由自适应贪婪算法求得。

**定理 B10.7（可达区域与守恒律；Bertsimas–Niño-Mora）** 若多类排队系统的性能向量满足强守恒律，则其可达区域是扩展多拟阵，线性目标的最优值由某个优先级策略达到，该优先级可由自适应贪婪算法求得。

**定理 B10.8（Lagrangian 与 ALP 松弛的比较；Adelman–Mersereau）** 在折扣的弱耦合 DP 中，记最优值为 $V^*$，Lagrangian 松弛的上界为 $V^{\mathrm{LR}}$，以可分基函数构造的近似 LP 的上界为 $V^{\mathrm{ALP}}$。则 $V^*\le V^{\mathrm{ALP}}\le V^{\mathrm{LR}}$。

**定理 B10.9（信息松弛对偶；Brown–Smith–Sun）** 设有限期问题由独立的外生噪声 $\xi_1,\dots,\xi_T$ 驱动，最优值为 $V_0(x)$。若惩罚 $z_t$ 依赖于 $(X_t,A_t,X_{t+1})$，且 $\mathbb{E}[z_t\mid X_t,A_t]=0$，则
$$V_0(x)\le \mathbb{E}_x\Big[\max_{a_0,\dots,a_{T-1}}\sum_{t=0}^{T-1}\big(r_t(X_t,a_t)-z_t\big)+r_T(X_T)\Big],$$
其中内层最大化在 $\xi_1,\dots,\xi_T$ 已知的条件下进行。取 $z_t=V_{t+1}(X_{t+1})-\mathbb{E}[V_{t+1}(X_{t+1})\mid X_t,A_t]$ 时等号成立。

**定理 B10.10（网络收益管理的确定性 LP 上界与 bid price；Gallego–van Ryzin；Talluri–van Ryzin）** 设资源容量向量为 $D$，产品 $j$ 的票价为 $r_j$、占用资源向量为 $d_j$、总需求为 $\Lambda_j$。则最优期望收益不超过
$$\max_y\Big\{\sum_jr_jy_j:\ \sum_jd_jy_j\le D,\ 0\le y_j\le\mathbb{E}\Lambda_j\Big\}.$$
记 $\lambda^*$ 为容量约束的最优对偶解，bid price 策略在剩余容量足够且 $r_j\ge\lambda^{*\top}d_j$ 时接受产品 $j$。
