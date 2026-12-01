---
title: "B5 有限期的序贯决策（有限期 DP）"
series: "阶段二：加入决策（B5–B7）"
seriesOrder: 7
order: 1
date: 2026-11-30
---

## 核心

**定理 B5.1（Bellman 最优性原理与逆向归纳）** 设状态集 $\mathcal{X}$ 与各状态的动作集 $\mathcal{A}(x)$ 有限，时期 $t=0,1,\dots,T-1$；在 $t$ 期于状态 $x$ 采取动作 $a$ 获得报酬 $r_t(x,a)$，并以概率 $P_t(y\mid x,a)$ 转到 $y$；终端报酬为 $r_T(x)$。令 $V_T=r_T$，
$$V_t(x)=\max_{a\in\mathcal{A}(x)}\Big\{r_t(x,a)+\sum_yP_t(y\mid x,a)V_{t+1}(y)\Big\},\qquad t=T-1,\dots,0.$$
- (i) $V_0(x)$ 等于从 $x$ 出发、在所有（可依赖历史、可随机化的）策略中可达到的最大期望总报酬；在每个 $(t,x)$ 选取上式最大化动作的策略是最优的。
- (ii) 若策略 $\pi^*$ 最优，则对任意 $t$ 和在 $\pi^*$ 下以正概率到达的状态 $x$，$\pi^*$ 在 $t$ 期及以后的部分对从 $(t,x)$ 出发的子问题也是最优的。

**定理 B5.2（Topkis 单调比较静态定理）** 设 $\mathcal{X},\mathcal{A}\subseteq\mathbb{R}$，$\mathcal{A}$ 有限，$g:\mathcal{X}\times\mathcal{A}\to\mathbb{R}$ 具有递增差分：对任意 $x\le x'$ 和 $a\le a'$，
$$g(x',a')-g(x',a)\ge g(x,a')-g(x,a).$$
则 $a^*(x)=\max\arg\max_{a\in\mathcal{A}}g(x,a)$ 关于 $x$ 非减。

**定理 B5.3（DP 中凹性与凸性的保持）**
- (i) 设 $G(x,a)$ 关于 $(x,a)$ 联合凹，且 $\{(x,a):\ a\in\mathcal{A}(x)\}$ 为凸集。则 $\max_{a\in\mathcal{A}(x)}G(x,a)$ 关于 $x$ 凹。
- (ii) 设状态与动作取值于欧氏空间，各 $r_t$ 联合凹，$r_T$ 凹，可行集为凸集，且 $X_{t+1}$ 是 $(X_t,A_t)$ 的仿射函数加上独立噪声。则定理 B5.1 中的各 $V_t$ 都是凹函数（最小化成本时相应地为凸函数）。

**定理 B5.4（交换论证）** 设 $n$ 个作业的排列 $\sigma$ 的成本为 $F(\sigma)$，且存在指标 $\psi$，使对任意排列，若作业 $i$ 紧排在作业 $j$ 之前且 $\psi(i)<\psi(j)$，则交换 $i,j$ 不增加成本。则按 $\psi$ 非增的顺序排列是最优的。

## 延伸

**定理 B5.5（报童问题的临界分位数）** 设需求 $X$ 的分布函数为 $F$，售价 $p$，单位成本 $c$，$0<c<p$，订货量 $q$ 的期望成本为
$$f(q)=\mathbb{E}\big[c(q-X)^++(p-c)(X-q)^+\big].$$
则 $q^*=\inf\big\{q:\ F(q)\ge\frac{p-c}{p}\big\}$ 是最优订货量。

**定理 B5.6（$(s,S)$ 策略的最优性；Scarf）** 称 $g$ 为 $K$-凸的，若对任意 $z$、$u\ge 0$ 和 $v>0$，
$$K+g(z+u)\ge g(z)+u\,\frac{g(z)-g(z-v)}{v}.$$
设单期需求独立同分布，订货有固定成本 $K>0$ 与单位成本 $c$，订货后库存水平 $y$ 的单期期望持有与缺货成本 $L(y)$ 为凸函数，且 $|y|\to\infty$ 时 $L(y)\to\infty$。则在有限期库存问题中，对每个 $t$，订货后的目标函数是 $K$-凸的，且存在 $s_t\le S_t$，使库存低于 $s_t$ 时订货至 $S_t$、否则不订货的策略最优。

**定理 B5.7（Clark–Scarf 多级库存）** 在无固定订货成本、需求独立同分布、缺货回补的串行多级库存系统中，级库存基础库存策略最优，且各级的最优级库存水平可以从下游到上游逐级求解一列单级问题得到。

**定理 B5.8（单资源收益管理的单调阈值结构；Lee–Hersh）** 设单一资源的容量为整数，时期 $t=0,\dots,T-1$，第 $t$ 期至多到达一个请求，其票价 $R_t\ge 0$ 相互独立（$R_t=0$ 表示无请求）。令 $V_T\equiv 0$，$V_t(0)=0$，
$$V_t(x)=\mathbb{E}\max\big\{V_{t+1}(x),\ R_t+V_{t+1}(x-1)\big\},\qquad x\ge 1.$$
则 $V_t(x)-V_t(x-1)$ 关于 $x$ 非增、关于 $t$ 非增，且在 $t$ 期剩余容量为 $x$ 时，接受票价为 $R_t$ 的请求当且仅当 $R_t\ge V_{t+1}(x)-V_{t+1}(x-1)$。

**定理 B5.9（Smith 规则与 $c\mu$ 规则）**
- (i) Smith 规则：单机上有 $n$ 个作业，作业 $j$ 的加工时间为 $1/\mu_j$、权重为 $c_j$。则按 $c_j\mu_j$ 非增的顺序加工，使加权完工时间和 $\sum_jc_jC_j$ 最小，其中 $C_j$ 为作业 $j$ 的完工时刻。
- (ii) $c\mu$ 规则：多类 M/G/1 排队中，第 $i$ 类顾客的平均服务时间为 $1/\mu_i$，单位时间持有成本为 $c_i$。在非抢占、不空闲的策略中，按 $c_i\mu_i$ 从大到小给予优先级，使长期平均持有成本 $\sum_ic_i\,\mathbb{E}Q_i$ 最小，其中 $Q_i$ 为稳态下第 $i$ 类的顾客数。

**定理 B5.10（$L^\natural$-凸性的保持；Zipkin）** 称凸函数 $g:\mathbb{R}^d\to\mathbb{R}$ 为 $L^\natural$-凸的，若对任意 $x,y\in\mathbb{R}^d$ 和 $\alpha\ge 0$，
$$g(x)+g(y)\ge g\big((x-\alpha\mathbf{1})\vee y\big)+g\big(x\wedge(y+\alpha\mathbf{1})\big).$$
若 $g(x,y)$ 关于 $(x,y)$ 是 $L^\natural$-凸的，则 $\min_yg(x,y)$ 关于 $x$ 是 $L^\natural$-凸的。
