---
title: "B6 长期平均报酬下的最优决策（平均报酬 MDP）"
series: "阶段二：加入决策（B5–B7）"
seriesOrder: 7
order: 2
date: 2026-11-30
---

## 核心

**定理 B6.1（Banach 不动点定理与折扣最优方程）** 设状态集 $\mathcal{X}$ 与动作集 $\mathcal{A}(x)$ 有限，平稳报酬 $r(x,a)$，转移概率 $P(y\mid x,a)$，折扣因子 $\beta\in(0,1)$。
- (i) Banach 不动点定理：完备度量空间上模为 $\beta<1$ 的压缩映射有唯一不动点，且从任意点出发的迭代以 $\beta^n$ 的速度收敛到它。
- (ii) 算子 $(\mathcal{T}V)(x)=\max_{a}\big\{r(x,a)+\beta\sum_yP(y\mid x,a)V(y)\big\}$ 在上确界范数下是模为 $\beta$ 的压缩映射；其不动点 $V_\beta$ 是最优折扣值函数，选取最大化动作的平稳确定性策略是最优的。

**定理 B6.2（消失折扣法）** 在定理 B6.1 的有限 MDP 中，记最优平均报酬
$$g^*(x)=\sup_\pi\liminf_{n\to\infty}\frac1n\mathbb{E}^\pi_x\sum_{t=0}^{n-1}r(X_t,A_t).$$
则对任意 $x$，$\lim_{\beta\uparrow 1}(1-\beta)V_\beta(x)=g^*(x)$。

**定理 B6.3（平均报酬最优方程的验证定理）** 在有限 MDP 中，若常数 $g$ 与函数 $h:\mathcal{X}\to\mathbb{R}$ 满足
$$g+h(x)=\max_{a\in\mathcal{A}(x)}\Big\{r(x,a)+\sum_yP(y\mid x,a)h(y)\Big\},\qquad x\in\mathcal{X},$$
则对任意 $x$，$g^*(x)=g$，且选取上式最大化动作的平稳确定性策略是平均报酬最优的。

**定理 B6.4（单链 MDP 的最优方程）** 称有限 MDP 是单链的，若每个平稳确定性策略诱导的马氏链只有一个常返类（另可有暂留状态）。在单链 MDP 中，定理 B6.3 中的平均报酬最优方程有解，从而最优平均报酬与初始状态无关。

**定理 B6.5（策略迭代与相对值迭代的收敛）** 设有限 MDP 是单链的。
- (i) 策略迭代：交替求解当前策略的 $(g,h)$ 并按 $\max_a\{r(x,a)+\sum_yP(y\mid x,a)h(y)\}$ 更新策略，在有限步内终止于平均报酬最优策略。
- (ii) 相对值迭代：固定状态 $z$，令 $(\mathcal{T}h)(x)=\max_a\{r(x,a)+\sum_yP(y\mid x,a)h(y)\}$，$h_{n+1}=\mathcal{T}h_n-(\mathcal{T}h_n)(z)$。若所有平稳确定性策略诱导的马氏链都是非周期的，则 $h_n$ 收敛到最优方程的一个解 $h$，且 $(\mathcal{T}h_n)(z)\to g^*$。

## 延伸

**定理 B6.6（Blackwell 最优与 Laurent 展开）** 在定理 B6.1 的有限 MDP 中，记平稳策略 $\pi$ 的折扣值为 $V_\beta^\pi$，平均报酬为 $g^\pi$。
- (i) 极限 $h^\pi=\lim_{\beta\uparrow 1}\big(V_\beta^\pi-\frac{g^\pi}{1-\beta}\big)$ 存在（称为 $\pi$ 的偏差）。
- (ii) 存在平稳确定性策略 $\pi^*$ 和 $\beta_0<1$，使 $\pi^*$ 对所有 $\beta\in(\beta_0,1)$ 都是折扣最优的。

**定理 B6.7（平均报酬最优不等式；Sennott）** 设状态集可数、动作集有限，$r\le 0$。设存在状态 $z$、常数 $N\ge 0$ 和函数 $M\ge 0$，使对任意 $\beta\in(0,1)$ 和 $x$，$V_\beta(x)>-\infty$，
$$-M(x)\le V_\beta(x)-V_\beta(z)\le N,$$
且 $\sum_yP(y\mid x,a)M(y)<\infty$。则存在常数 $g$ 和满足 $-M\le h\le N$ 的函数 $h$，使
$$g+h(x)\le\max_{a\in\mathcal{A}(x)}\Big\{r(x,a)+\sum_yP(y\mid x,a)h(y)\Big\},$$
且选取右端最大化动作的平稳策略是平均报酬最优的，最优平均报酬为 $g$。

**定理 B6.8（Hardy–Littlewood Tauberian 定理）** 设 $a_n\ge 0$。若当 $\beta\uparrow 1$ 时 $(1-\beta)\sum_{n\ge 0}\beta^na_n\to L$，则 $\frac1n\sum_{k=0}^{n-1}a_k\to L$。

**定理 B6.9（Lippman 一致化）** 设连续时间 MDP 的状态与动作有限，在 $(x,a)$ 处转到 $y\ne x$ 的速率为 $q(y\mid x,a)$，总速率 $q(x,a)=\sum_{y\ne x}q(y\mid x,a)\le\Lambda$，报酬率为 $r(x,a)$，折现率为 $\alpha>0$。令离散时间 MDP 的转移概率为 $\tilde P(y\mid x,a)=q(y\mid x,a)/\Lambda$（$y\ne x$），$\tilde P(x\mid x,a)=1-q(x,a)/\Lambda$，单期报酬为 $r(x,a)/(\alpha+\Lambda)$，折扣因子为 $\Lambda/(\alpha+\Lambda)$。则两个问题有相同的最优值函数和相同的最优平稳策略。

**定理 B6.10（排队准入控制的阈值最优；Naor；Stidham）** 设 M/M/1 排队的到达率为 $\lambda$、服务率为 $\mu$，每服务一个顾客获得报酬 $R$，每个顾客在系统中每单位时间产生持有成本 $c$，系统可根据当前顾客数决定是否接纳新到顾客。
- (i) 使长期平均净收益最大的策略是阈值策略：系统内顾客数小于某个 $n^*$ 时接纳，否则拒绝。
- (ii) 自利的顾客在系统内顾客数小于 $n_e=\lfloor R\mu/c\rfloor$ 时加入，且 $n^*\le n_e$。
