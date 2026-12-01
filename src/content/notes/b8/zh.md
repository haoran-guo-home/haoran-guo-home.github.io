---
title: "B8 带平均约束的决策（约束 MDP）"
series: "阶段三：加入资源约束（B8–B10）"
seriesOrder: 8
order: 1
date: 2026-11-30
---

## 核心

**定义 B8.1（约束 MDP 与占用测度）** 设有限 MDP 是单链的，报酬为 $r(x,a)$，转移概率为 $P(y\mid x,a)$，成本向量为 $d(x,a)\in\mathbb{R}^m$，上限为 $D\in\mathbb{R}^m$。约束 MDP 是在平均成本不超过 $D$ 的策略中最大化平均报酬。记 $\langle r,\nu\rangle=\sum_{x,a}r(x,a)\nu(x,a)$，占用测度集合
$$\mathcal{N}=\Big\{\nu\ge 0:\ \sum_{x,a}\nu(x,a)=1,\ \sum_a\nu(y,a)=\sum_{x,a}\nu(x,a)P(y\mid x,a),\ \forall y\Big\}.$$

**定理 B8.2（平稳随机策略最优；Altman）** 若约束 MDP 可行，$\nu^*$ 为线性规划 $\max\{\langle r,\nu\rangle:\ \nu\in\mathcal{N},\ \langle d,\nu\rangle\le D\}$ 的最优解，则平稳随机策略 $\pi^*(a\mid x)=\nu^*(x,a)/\sum_{a'}\nu^*(x,a')$ 是最优的。

**定理 B8.3（随机化状态个数的上界）** 若约束 MDP 可行，则存在一个最优平稳策略，它至多在 $m$ 个状态上随机化。

**定理 B8.4（Lagrangian 对偶与鞍点）** 记平稳随机策略 $\pi$ 的平均报酬与平均成本向量分别为 $g_r^\pi$ 与 $g_d^\pi$。若存在策略使 $g_d^\pi<D$，则
$$\max_\pi\min_{\lambda\ge 0}\big\{g_r^\pi-\lambda^\top(g_d^\pi-D)\big\}=\min_{\lambda\ge 0}\max_\pi\big\{g_r^\pi-\lambda^\top(g_d^\pi-D)\big\},$$
且存在鞍点 $(\pi^*,\lambda^*)$，其中 $\pi^*$ 是约束 MDP 的最优策略。

**定理 B8.5（Beutler–Ross 定理）** 设 $m=1$，且存在策略使 $g_d^\pi<D$。则存在一个最优策略，它是两个至多在一个状态上不同的平稳确定性策略的随机混合。

## 延伸

**定理 B8.6（Carathéodory 定理）** $\mathbb{R}^d$ 中集合 $\Gamma$ 的凸包中的每个点，都是 $\Gamma$ 中至多 $d+1$ 个点的凸组合。

**定理 B8.7（Sion 极小极大定理）** 设 $\mathcal{U}$ 为紧凸集，$\mathcal{V}$ 为凸集，$\ell(u,v)$ 关于 $u$ 上半连续且拟凹、关于 $v$ 下半连续且拟凸。则
$$\max_{u\in\mathcal{U}}\inf_{v\in\mathcal{V}}\ell(u,v)=\inf_{v\in\mathcal{V}}\max_{u\in\mathcal{U}}\ell(u,v).$$
