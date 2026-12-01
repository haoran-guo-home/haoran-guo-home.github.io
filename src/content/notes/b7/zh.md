---
title: "B7 决策问题的线性规划表示（占用测度 LP）"
series: "阶段二：加入决策（B5–B7）"
seriesOrder: 7
order: 3
date: 2026-11-30
---

## 核心

**定理 B7.1（占用测度刻画）** 设有限 MDP 是单链的。记 $\mathcal{N}$ 为满足以下条件的 $\nu\ge 0$ 的集合：
$$\sum_{x,a}\nu(x,a)=1,\qquad \sum_a\nu(y,a)=\sum_{x,a}\nu(x,a)P(y\mid x,a),\quad y\in\mathcal{X}.$$
- (i) 对任意平稳随机策略 $\pi$，其长期状态–动作频率 $\nu_\pi(x,a)=\lim_n\frac1n\sum_{t=0}^{n-1}\mathbb{P}^\pi(X_t=x,A_t=a)$ 属于 $\mathcal{N}$，且 $\pi$ 的平均报酬等于 $\sum_{x,a}r(x,a)\nu_\pi(x,a)$。
- (ii) 反之，对任意 $\nu\in\mathcal{N}$，令 $\pi(a\mid x)=\nu(x,a)/\sum_{a'}\nu(x,a')$（分母为零时任取），则 $\nu_\pi=\nu$。

**定理 B7.2（平稳策略的充分性；Derman）** 在有限 MDP 中，存在平稳确定性策略，它在所有（可依赖历史、可随机化的）策略中是平均报酬最优的。

**定理 B7.3（LP 强对偶与互补松弛）** 设有限 MDP 是单链的，$\mathcal{N}$ 如定理 B7.1。原问题与对偶问题
$$\max_{\nu\in\mathcal{N}}\sum_{x,a}r(x,a)\nu(x,a),\qquad \min_{g,h}\Big\{g:\ g+h(x)\ge r(x,a)+\sum_yP(y\mid x,a)h(y),\ \forall(x,a)\Big\}$$
的最优值相等，都等于最优平均报酬 $g^*$。若 $\nu^*$ 与 $(g^*,h^*)$ 分别为最优解，则 $\nu^*(x,a)>0$ 时，对偶约束在 $(x,a)$ 处取等号。

**定理 B7.4（基本可行解对应确定性策略）** 在定理 B7.1 的设定下，$\nu$ 是 $\mathcal{N}$ 的基本可行解，当且仅当存在平稳确定性策略 $\pi$ 使 $\nu=\nu_\pi$。

## 延伸

**定理 B7.5（折扣 MDP 的 LP 表述；d'Epenoux）** 设折扣 MDP 的状态与动作有限，报酬为 $r(x,a)$，转移概率为 $P(y\mid x,a)$，折扣因子 $\beta\in(0,1)$，最优值函数为 $V_\beta$；设 $w(x)>0$。则 $V_\beta$ 是线性规划
$$\min_V\Big\{\sum_xw(x)V(x):\ V(x)\ge r(x,a)+\beta\sum_yP(y\mid x,a)V(y),\ \forall(x,a)\Big\}$$
的唯一最优解。

**定理 B7.6（无穷维 LP；Hernández-Lerma–Lasserre）** 设状态与动作空间为紧度量空间，报酬连续，转移核弱连续，并满足适当的稳定性条件。则平均报酬问题的最优值等于以状态–动作空间上的概率测度为变量、以定理 B7.1 中的平衡条件为约束的无穷维线性规划的最优值，且该线性规划与其对偶之间无对偶间隙。

**定理 B7.7（近似 LP；de Farias–Van Roy）** 设 $r,P,\beta,V_\beta$ 如定理 B7.5，$\Phi$ 为基函数矩阵，其列空间包含常数向量；$w$ 为 $\mathcal{X}$ 上的概率分布；$\theta^*$ 为
$$\min_\theta\Big\{\sum_xw(x)\,(\Phi\theta)(x):\ (\Phi\theta)(x)\ge r(x,a)+\beta\sum_yP(y\mid x,a)(\Phi\theta)(y),\ \forall(x,a)\Big\}$$
的最优解。则 $\Phi\theta^*\ge V_\beta$，且
$$\sum_xw(x)\,\big|V_\beta(x)-(\Phi\theta^*)(x)\big|\le\frac{2}{1-\beta}\min_\theta\max_x\big|V_\beta(x)-(\Phi\theta)(x)\big|.$$
