---
title: "阶段二：加入决策（B5–B7）"
series: "主线 B：马尔可夫系统的稳定性与控制"
order: 2
date: 2026-11-30
---

## B5 有限期的序贯决策（有限期 DP）

### 核心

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

### 延伸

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

## B6 长期平均报酬下的最优决策（平均报酬 MDP）

### 核心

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

### 延伸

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

## B7 决策问题的线性规划表示（占用测度 LP）

### 核心

**定理 B7.1（占用测度刻画）** 设有限 MDP 是单链的。记 $\mathcal{N}$ 为满足以下条件的 $\nu\ge 0$ 的集合：
$$\sum_{x,a}\nu(x,a)=1,\qquad \sum_a\nu(y,a)=\sum_{x,a}\nu(x,a)P(y\mid x,a),\quad y\in\mathcal{X}.$$
- (i) 对任意平稳随机策略 $\pi$，其长期状态–动作频率 $\nu_\pi(x,a)=\lim_n\frac1n\sum_{t=0}^{n-1}\mathbb{P}^\pi(X_t=x,A_t=a)$ 属于 $\mathcal{N}$，且 $\pi$ 的平均报酬等于 $\sum_{x,a}r(x,a)\nu_\pi(x,a)$。
- (ii) 反之，对任意 $\nu\in\mathcal{N}$，令 $\pi(a\mid x)=\nu(x,a)/\sum_{a'}\nu(x,a')$（分母为零时任取），则 $\nu_\pi=\nu$。

**定理 B7.2（平稳策略的充分性；Derman）** 在有限 MDP 中，存在平稳确定性策略，它在所有（可依赖历史、可随机化的）策略中是平均报酬最优的。

**定理 B7.3（LP 强对偶与互补松弛）** 设有限 MDP 是单链的，$\mathcal{N}$ 如定理 B7.1。原问题与对偶问题
$$\max_{\nu\in\mathcal{N}}\sum_{x,a}r(x,a)\nu(x,a),\qquad \min_{g,h}\Big\{g:\ g+h(x)\ge r(x,a)+\sum_yP(y\mid x,a)h(y),\ \forall(x,a)\Big\}$$
的最优值相等，都等于最优平均报酬 $g^*$。若 $\nu^*$ 与 $(g^*,h^*)$ 分别为最优解，则 $\nu^*(x,a)>0$ 时，对偶约束在 $(x,a)$ 处取等号。

**定理 B7.4（基本可行解对应确定性策略）** 在定理 B7.1 的设定下，$\nu$ 是 $\mathcal{N}$ 的基本可行解，当且仅当存在平稳确定性策略 $\pi$ 使 $\nu=\nu_\pi$。

### 延伸

**定理 B7.5（折扣 MDP 的 LP 表述；d'Epenoux）** 设折扣 MDP 的状态与动作有限，报酬为 $r(x,a)$，转移概率为 $P(y\mid x,a)$，折扣因子 $\beta\in(0,1)$，最优值函数为 $V_\beta$；设 $w(x)>0$。则 $V_\beta$ 是线性规划
$$\min_V\Big\{\sum_xw(x)V(x):\ V(x)\ge r(x,a)+\beta\sum_yP(y\mid x,a)V(y),\ \forall(x,a)\Big\}$$
的唯一最优解。

**定理 B7.6（无穷维 LP；Hernández-Lerma–Lasserre）** 设状态与动作空间为紧度量空间，报酬连续，转移核弱连续，并满足适当的稳定性条件。则平均报酬问题的最优值等于以状态–动作空间上的概率测度为变量、以定理 B7.1 中的平衡条件为约束的无穷维线性规划的最优值，且该线性规划与其对偶之间无对偶间隙。

**定理 B7.7（近似 LP；de Farias–Van Roy）** 设 $r,P,\beta,V_\beta$ 如定理 B7.5，$\Phi$ 为基函数矩阵，其列空间包含常数向量；$w$ 为 $\mathcal{X}$ 上的概率分布；$\theta^*$ 为
$$\min_\theta\Big\{\sum_xw(x)\,(\Phi\theta)(x):\ (\Phi\theta)(x)\ge r(x,a)+\beta\sum_yP(y\mid x,a)(\Phi\theta)(y),\ \forall(x,a)\Big\}$$
的最优解。则 $\Phi\theta^*\ge V_\beta$，且
$$\sum_xw(x)\,\big|V_\beta(x)-(\Phi\theta^*)(x)\big|\le\frac{2}{1-\beta}\min_\theta\max_x\big|V_\beta(x)-(\Phi\theta)(x)\big|.$$
