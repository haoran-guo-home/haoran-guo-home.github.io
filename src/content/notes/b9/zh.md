---
title: "B9 共享资源的多个子系统（弱耦合 DP 与 restless bandit）"
series: "阶段三：加入资源约束（B8–B10）"
seriesOrder: 8
order: 2
date: 2026-11-30
---

## 核心

**定义 B9.1（弱耦合 DP 与 restless bandit；Whittle）** 设有 $N$ 个子系统，子系统 $k$ 在状态 $x_k$ 选择动作 $a_k$，获得报酬 $r_k(x_k,a_k)$，并按 $P_k(\cdot\mid x_k,a_k)$ 独立转移；各子系统只通过每期的联结约束 $\sum_{k=1}^Nd_k(x_k,a_k)\le D$ 相互耦合，其中 $d_k,D\in\mathbb{R}^m$。称之为弱耦合 DP。若 $a_k\in\{0,1\}$，且联结约束为 $\sum_{k=1}^Na_k=M$，称之为 restless bandit，$a_k=1$ 称为主动。

**定理 B9.2（Gittins 指标定理）** 在 restless bandit 中，设 $M=1$，被动的臂状态不变且无报酬，目标为折扣因子 $\beta\in(0,1)$ 下的期望折扣总报酬。定义
$$G_k(x)=\sup_{\tau\ge 1}\frac{\mathbb{E}_x\sum_{t=0}^{\tau-1}\beta^tr_k(X_t,1)}{\mathbb{E}_x\sum_{t=0}^{\tau-1}\beta^t},$$
其中 $X_t$ 为一直主动时臂 $k$ 的状态，$\tau$ 取遍停时。则每期选择 $G_k(x_k)$ 最大的臂是最优的。

**定理 B9.3（Papadimitriou–Tsitsiklis 定理）** 判定 restless bandit 的最优平均报酬是否超过给定阈值，是 PSPACE-hard 问题。

## 延伸

**定理 B9.4（Gittins 指标的退休表述；Whittle）** 在定理 B9.2 的设定下，对单个臂 $k$，记 $R_k(x)$ 为“继续玩或永久退出并一次性获得 $R$”的问题中，在状态 $x$ 立即退出为最优的最小 $R$。则 $G_k(x)=(1-\beta)R_k(x)$。

**定理 B9.5（Klimov 模型）** 在多类 M/G/1 排队中，第 $i$ 类顾客服务完成后以概率 $p_{ij}$ 变为第 $j$ 类或离开系统，单位时间持有成本为 $c_i$。则在非抢占、不空闲的策略中，按 Klimov 算法计算的类别指标给予优先级，使长期平均持有成本最小。
