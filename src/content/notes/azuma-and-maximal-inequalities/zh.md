---
title: "从单点到整条路径：Azuma 不等式、最大不等式与鞅的大数定律"
series: "鞅与集中不等式"
order: 4
date: 2026-11-28
---

## 写在前面

设想你正在监控一座自动化仓库的实时运行，或者追踪一套在线学习算法的长期表现。跟教科书里静态的抽样调查相比，眼前的真实系统要棘手得多，而且棘手在两个完全不同的维度上。

第一重棘手叫作**自适应耦合**。系统每周都在根据上周的盘点结果动态调整决策，第 $t$ 周发生突发坏事件的概率并不是一个固定的常数，而是随历史路径实时摇摆——我们最多只知道，不管过去发生了什么，下一周出乱子的条件概率绝不会超过 $5\%$。在失去独立性的情况下，运行一千周之后，坏事件发生的总频率还会老老实实被压在 $5\%$ 以内吗？

第二重棘手叫作**路径生存**。如果只保证“在年底盘点那一天，仓库大概率有货”，对客户来说毫无意义——只要在年中三百六十五天里的**任何一天**库存跌穿了零，供应链就已经断裂了。我们需要控制的不是某一个孤立时刻 $T$ 的切片，而是整条漫长样本路径上的最高峰或最低谷。

要把概率护栏从“独立单点”升级到“自适应全路径”，我们需要把鞅的正交结构、指数矩的集中放缩，以及停时的截断技巧熔铸到一炉里。

## 一、剥洋葱式的条件化：Azuma–Hoeffding 不等式

先处理第一重棘手：失去独立性之后，在某个固定时刻 $n$，过程偏离起点的概率怎么压？

为保证独立可读，我们先确认手头的对象：设 $\mathcal{F}_0 \subseteq \mathcal{F}_1 \subseteq \dots \subseteq \mathcal{F}_n$ 是随时间累积的历史信息流，过程 $M_t$ 满足每一步的条件期望等于上一步，即 $\mathbb{E}[M_t \mid \mathcal{F}_{t-1}] = M_{t-1}$（这就是**鞅**），并且每一步的增量 $D_t = M_t - M_{t-1}$ 虽然依赖历史，但波动幅度始终被有界卡住，比如 $|D_t| \le c_t$。

如果我们想模仿独立变量求和时的指数矩技巧（即利用 $\mathbb{P}(M_n - M_0 \ge x) \le e^{-\lambda x} \mathbb{E}[e^{\lambda (M_n - M_0)}]$），迎头就会撞上一堵墙：$M_n - M_0 = \sum_{t=1}^n D_t$ 里的各项 $D_t$ 彼此纠缠，指数的期望 $\mathbb{E}[\prod_{t=1}^n e^{\lambda D_t}]$ 根本不能直接拆成期望的乘积！

怎么拆开这串连乘积？答案不是一刀切碎，而是**从最外层（最后一步）开始，像剥洋葱一样一层一层往里剥**。

站在倒数第二步的历史 $\mathcal{F}_{n-1}$ 上往后看最后一步 $D_n$。此时，前 $n-1$ 步的增量 $D_1, \dots, D_{n-1}$ 全都已经发生完毕，在条件期望 $\mathbb{E}[\cdot \mid \mathcal{F}_{n-1}]$ 眼里，前 $n-1$ 项的指数乘积完全是一个已知的常数因子，可以直接提取到条件期望号外面去！而留在条件期望号里面的，只剩下孤零零的一项 $\mathbb{E}[e^{\lambda D_n} \mid \mathcal{F}_{n-1}]$。

就在这一刻，奇迹发生了：虽然 $D_n$ 的具体条件分布随历史 $\mathcal{F}_{n-1}$ 千变万化，但不管历史长什么样，它在给定 $\mathcal{F}_{n-1}$ 下的条件均值永远是 $0$，且取值永远卡在 $[-c_n, c_n]$ 之间！对下凸的指数曲线 $y = e^{\lambda u}$ 用连接两端点的直线割线做一次上界替换（即单步的 Hoeffding 放缩），那个令人头疼的随机条件期望 $\mathbb{E}[e^{\lambda D_n} \mid \mathcal{F}_{n-1}]$，瞬间被一个**完全不依赖历史路径的确定性常数** $\exp(\frac{1}{2}\lambda^2 c_n^2)$ 给封住了顶！

既然封顶的是个常数，它就能大摇大摆地走出外层的全期望号。最后一层的洋葱皮被干净剥落，剩下的问题规模从 $n$ 步缩减到了 $n-1$ 步。照此一步步倒退回时刻 $0$，再对参数 $\lambda$ 取最优值，我们就得到了自适应世界里的定海神针——**Azuma–Hoeffding 不等式**。

**引理（条件 Hoeffding 引理）**　设 $\mathcal G$ 是子 $\sigma$-代数，$\mathbb E[D\mid\mathcal G]=0$，且 $|D|\le c$（$c$ 为常数）。则对任意 $\lambda\in\mathbb R$，

$$
\mathbb E\big[e^{\lambda D}\,\big|\,\mathcal G\big]\le\exp\Big(\frac{\lambda^2c^2}{2}\Big)\quad\text{a.s.}
$$

**证明**　指数函数是凸函数。对 $u\in[-c,c]$，用割线放缩，

$$
e^{\lambda u}\le\frac{c-u}{2c}\,e^{-\lambda c}+\frac{c+u}{2c}\,e^{\lambda c}.
$$

用 $D$ 代入并对 $\mathcal G$ 取条件期望。右边是 $D$ 的线性函数，由 $\mathbb E[D\mid\mathcal G]=0$，

$$
\mathbb E\big[e^{\lambda D}\,\big|\,\mathcal G\big]\le\cosh(\lambda c)
=\sum_{k\ge0}\frac{(\lambda c)^{2k}}{(2k)!}\le\sum_{k\ge0}\frac{(\lambda c)^{2k}}{2^kk!}=\exp\Big(\frac{\lambda^2c^2}{2}\Big),
$$

其中用了 $(2k)!\ge2^kk!$。$\square$

**定理（Azuma–Hoeffding 不等式）**　设 $\{M_t\}_{t=0}^n$ 是鞅，增量 $D_t=M_t-M_{t-1}$ 满足 $|D_t|\le c_t$（$c_t$ 为常数）。则对任意 $x>0$，

$$
\mathbb P(M_n-M_0\ge x)\le\exp\Big(-\frac{x^2}{2\sum_{t=1}^nc_t^2}\Big),\qquad
\mathbb P(|M_n-M_0|\ge x)\le2\exp\Big(-\frac{x^2}{2\sum_{t=1}^nc_t^2}\Big).
$$

**推导**　$|M_n-M_0|\le\sum_tc_t$，下面所有期望都有限。$e^{\lambda(M_{n-1}-M_0)}$ 是 $\mathcal F_{n-1}$-可测的，用塔性质和提取已知量，再对 $D_n$ 用条件 Hoeffding 引理：

$$
\mathbb E\big[e^{\lambda(M_n-M_0)}\big]
=\mathbb E\Big[e^{\lambda(M_{n-1}-M_0)}\,\mathbb E\big[e^{\lambda D_n}\,\big|\,\mathcal F_{n-1}\big]\Big]
\le e^{\lambda^2c_n^2/2}\,\mathbb E\big[e^{\lambda(M_{n-1}-M_0)}\big].
$$

对 $n-1,n-2,\dots,1$ 重复这一步，得

$$
\mathbb E\big[e^{\lambda(M_n-M_0)}\big]\le\exp\Big(\frac{\lambda^2}{2}\sum_{t=1}^nc_t^2\Big).
$$

由 Chernoff 方法，对任意 $\lambda>0$，

$$
\mathbb P(M_n-M_0\ge x)\le\exp\Big(-\lambda x+\frac{\lambda^2}{2}\sum_{t=1}^nc_t^2\Big).
$$

取 $\lambda^*=x/\sum_tc_t^2$，即得单边界。$-M_t$ 也是鞅，增量满足同样的界；对它重复论证，再取并集，得双边界。$\square$

这个结果的威力在于它的“对历史免疫性”：哪怕对手是一个极其狡猾的自适应环境，每一步都根据你此前的轨迹调整局部分布，只要他每一步不能打破“条件零均值”和“步幅有界 $c_t$”这两条底线，总偏离超过 $x$ 的概率依然逃不出高斯型的指数铁笼 $\exp\left(-\frac{x^2}{2\sum c_t^2}\right)$。

## 二、自适应系统中的长期频率：从 Borel–Cantelli 到鞅大数定律

有了有限步 $n$ 的指数级尾部控制，我们立刻可以回答文章开头的第一个实战问题：在一个自适应运行的系统里，记 $I_t \in \{0, 1\}$ 为第 $t$ 周是否发生某种“异常坏事件”（比如某批货物滞销或服务超时）的指示变量。因为系统每周都在调整策略，$I_t$ 既不独立也不同分布；但通过局部机制设计，我们知道无论过去历史 $\mathcal{F}_{t-1}$ 如何演化，下一周出异常的条件概率都有一个统一天花板：$p_t = \mathbb{P}(I_t = 1 \mid \mathcal{F}_{t-1}) \le p$。请问当时间 $n \to \infty$ 时，异常事件发生的真实长期频率 $\frac{1}{n}\sum_{t=1}^n I_t$，会不会几乎处处不超过 $p$？

先别急着对 $I_t$ 直接下手，因为它的条件均值 $p_t$ 不是零。顺着把“可预见的趋势”与“纯粹的意外”拆开的思路，我们把每一步真实发生的 $I_t$ 减去它前一步的条件概率 $p_t$，构造出累积残差 $M_n = \sum_{t=1}^n (I_t - p_t)$。容易验证，$M_n$ 是一个每步增量绝对值不超过 $1$ 的标准鞅！

对这个鞅直接套用刚才证好的 Azuma 不等式：在任意给定的步数 $n$ 上，平均残差 $\frac{1}{n} M_n$ 超过任意小正数 $\varepsilon > 0$ 的概率，至多只有 $\exp\left(-\frac{1}{2} n \varepsilon^2\right)$。

请注意这是“在某一个固定 $n$ 上”偏离的概率很小；要想断言“随着 $n \to \infty$，样本路径几乎必然永远不再越界（即以概率 $1$ 收敛）”，我们需要完成从“单点概率趋于零”到“无穷远处几乎绝迹”的跨越。架起这座桥梁的经典工具叫作**第一 Borel–Cantelli 引理**：对于一列无穷多个坏事件 $E_1, E_2, \dots$，如果把它们的发生概率全都加起来是一个有限的数（$\sum_{n=1}^\infty \mathbb{P}(E_n) < \infty$），那么一个样本点同时掉进无穷多个坏事件里的概率就严格等于 $0$——换句话说，几乎每一条路径最多只会犯有限次错，过了某个时间点之后就永远老实了！

**引理（第一 Borel–Cantelli 引理）**　设 $E_1,E_2,\dots$ 是一列事件，$\sum_{n=1}^\infty\mathbb P(E_n)<\infty$。则

$$
\mathbb P(E_n\ \text{发生无穷多次})=0,\qquad\text{其中}\quad \{E_n\ \text{发生无穷多次}\}=\bigcap_{N\ge1}\bigcup_{n\ge N}E_n .
$$

**证明**　对每个 $N$，

$$
\mathbb P(E_n\ \text{发生无穷多次})\le\mathbb P\Big(\bigcup_{n\ge N}E_n\Big)\le\sum_{n\ge N}\mathbb P(E_n).
$$

右边是收敛级数的尾项，令 $N\to\infty$ 趋于 $0$。$\square$

回头看看 Azuma 给我们的那串坏事件概率 $\exp(-\frac{1}{2} n \varepsilon^2)$：这是一串随着 $n$ 指数衰减的几何级数，从 $n=1$ 加到无穷大当然完美收敛！Borel–Cantelli 引理当场拍板：对任意小的 $\varepsilon$，$\frac{1}{n}M_n$ 最终都会被死死按在 $\varepsilon$ 以下，这意味着 $\frac{1}{n}\sum_{t=1}^n (I_t - p_t) \to 0$ 以概率 $1$ 成立！既然每一项的真实条件概率 $p_t$ 都不超过上界 $p$，移项过去立刻得出：自适应系统中坏事件的长期实际发生频率 $\limsup_{n\to\infty} \frac{1}{n}\sum_{t=1}^n I_t$，以概率 $1$ 绝不会超过局部条件概率天花板 $p$。

**定理（有界鞅差的强大数定律）**　设 $\{M_n\}$ 是鞅，$M_0=0$，且增量满足 $|M_t-M_{t-1}|\le c$。则

$$
\frac{M_n}{n}\to0\quad\text{a.s.}
$$

**证明**　由 Azuma 不等式（取 $c_t=c$，$x=n\varepsilon$），对任意 $\varepsilon>0$，

$$
\mathbb P\Big(\Big|\frac{M_n}{n}\Big|\ge\varepsilon\Big)\le2\exp\Big(-\frac{n^2\varepsilon^2}{2nc^2}\Big)=2\exp\Big(-\frac{n\varepsilon^2}{2c^2}\Big).
$$

右边对 $n$ 求和是收敛的几何级数。记 $E_n(\varepsilon)=\{|M_n/n|\ge\varepsilon\}$，由第一 Borel–Cantelli 引理，$\mathbb P(E_n(\varepsilon)\ \text{发生无穷多次})=0$，即

$$
\mathbb P\Big(\limsup_{n\to\infty}\Big|\frac{M_n}{n}\Big|\le\varepsilon\Big)=1 .
$$

这对每个固定的 $\varepsilon$ 成立。取 $\varepsilon_k=1/k$，$k=1,2,\dots$，可数个概率为 $1$ 的事件之交仍然概率为 $1$：

$$
\mathbb P\Big(\bigcap_{k\ge1}\Big\{\limsup_{n\to\infty}\Big|\frac{M_n}{n}\Big|\le\frac1k\Big\}\Big)=1 .
$$

在这个事件上 $\limsup_n|M_n/n|=0$，即 $M_n/n\to0$。$\square$

**长期频率上界**　回到坏事件。$I_t$ 是 $\mathcal F_t$-可测的，$p_t=\mathbb E[I_t\mid\mathcal F_{t-1}]\le p$。令 $M_n=\sum_{t=1}^n(I_t-p_t)$，则

$$
\mathbb E[I_t-p_t\mid\mathcal F_{t-1}]=0,\qquad |I_t-p_t|\le1,
$$

所以 $M_n$ 是增量有界的鞅（$c=1$）。由上面的定理，$M_n/n\to0$ a.s.。于是

$$
\frac1n\sum_{t=1}^nI_t=\frac1n\sum_{t=1}^np_t+\frac{M_n}{n}\le p+\frac{M_n}{n},
\qquad
\limsup_{n\to\infty}\frac1n\sum_{t=1}^nI_t\le p\quad\text{a.s.}
$$

这就是鞅强大数定律最接地气的一种形态：哪怕环境与决策千丝万缕地动态咬合，只要你在每一个局部当下守住了条件概率的底线，大数定律依然会在漫长的时间尽头为你兑现承诺。

## 三、统御整条路径：Doob 最大不等式与 Ville 不等式

解决了长期渐近频率，现在轮到最惊心动魄的第二重挑战了：**有限或无限时间窗口内的全路径生存控制**。

假设一家仓库的库存赤字过程（或者风险敞口）可以用一个非负下鞅或非负鞅来刻画，我们最害怕的事情不是第 $T$ 天盘点时赤字超标，而是在 $0 \le t \le T$ 的**全过程最高峰** $\max_{0 \le t \le T} X_t$ 触碰到了破产红线 $a > 0$。

初学者的第一反应往往是用“并集界（Union Bound）”硬算：把每天越界的概率加起来，$\mathbb{P}(\max_{t \le T} X_t \ge a) \le \sum_{t=0}^T \mathbb{P}(X_t \ge a)$。这招在 $T$ 很大时败得一塌糊涂——如果监控期有十万个时间步，哪怕单步越界概率只有十万分之一，乘以十万之后上界直接爆成毫无用处的 $1$！并集界之所以如此浪费，是因为它忽略了路径的连续演化关联：如果在周二就已经冲过了红线 $a$，那么在周三、周四继续停留在 $a$ 附近的概率其实非常高，并集界把同一次越界事故反反复复重复计费了无数遍。

怎样才能做到“每一次越界事故只精确计费一次，绝不重复算账”？

答案就在**首次触线停时**里！令 $\tau = \inf\{t \le T : X_t \ge a\}$ 为过程首次撞上或越过红线 $a$ 的那一瞬间（若直到 $T$ 都没撞线，则记作未发生）。仔细体会这个等价关系：“整条路径的最大值曾经达到过 $a$”（即 $\{\max_{0 \le t \le T} X_t \ge a\}$），与“首次撞线事件发生在 $T$ 之前”是百分百同一个事件！

现在，追踪一条在途中时刻 $\tau$ 撞上了红线 $a$ 的路径。在它撞线的那一刻，它的高度当然至少是 $a$（$X_\tau \ge a$）。如果 $X_t$ 是一个**非负下鞅**（趋势不减，未来期望不低于现在：$\mathbb{E}[X_T \mid \mathcal{F}_\tau] \ge X_\tau$），那么从撞线那一刻 $\tau$ 往后看直到终局时刻 $T$，这条曾经撞过线的路径在终点 $T$ 处的平均高度，非但不会缩水，反而至少还保持在 $a$ 以上！

看清楚这记漂亮的乾坤大挪移了吗？原本散落在 $0, 1, \dots, T$ 各个不同时刻首次撞线的路径，顺着下鞅“未来期望不低于当前”的顺风车一路漂到终点 $T$，把它们撞线时的能量一分不少地全都投射到了**同一个终点切片 $X_T$** 上！我们根本不需要对 $T$ 个时刻求和，仅仅检查终点 $X_T$ 在这群曾撞线路径上的期望积分，就能一举锁死整条路径的最大值概率——这就是概率论中极具美感的 **Doob 最大不等式**：$\mathbb{P}\left(\max_{0 \le t \le T} X_t \ge a\right) \le \frac{\mathbb{E}[X_T \mathbf{1}_{\{\max_{t \le T} X_t \ge a\}}]}{a} \le \frac{\mathbb{E}[X_T]}{a}$！

**定理（Doob 最大不等式）**　设 $\{X_t\}_{t=0}^T$ 是非负下鞅，$a>0$。则

$$
a\,\mathbb P\Big(\max_{0\le t\le T}X_t\ge a\Big)\le\mathbb E\Big[X_T\,\mathbf 1_{\{\max_{0\le t\le T}X_t\ge a\}}\Big]\le\mathbb E[X_T].
$$

**证明**　令 $\tau=\inf\{t\le T:\ X_t\ge a\}$，并令

$$
E_k=\{\tau=k\}=\{X_0<a,\dots,X_{k-1}<a,\ X_k\ge a\},\qquad k=0,1,\dots,T .
$$

$E_0,\dots,E_T$ 两两不交，并集恰为 $\{\max_{t\le T}X_t\ge a\}$；$E_k\in\mathcal F_k$，且在 $E_k$ 上 $X_k\ge a$。由下鞅性质和塔性质，对 $k\le T$ 有 $\mathbb E[X_T\mid\mathcal F_k]\ge X_k$。于是

$$
a\,\mathbb P(E_k)\le\mathbb E\big[X_k\mathbf 1_{E_k}\big]\le\mathbb E\big[\mathbb E[X_T\mid\mathcal F_k]\,\mathbf 1_{E_k}\big]=\mathbb E\big[X_T\mathbf 1_{E_k}\big].
$$

对 $k=0,\dots,T$ 求和，左边得 $a\,\mathbb P(\max_tX_t\ge a)$，右边得 $\mathbb E[X_T\mathbf 1_{\{\max_tX_t\ge a\}}]$。由 $X_T\ge0$，它不超过 $\mathbb E[X_T]$。$\square$

![](a4_doob.svg)

看着结果 $\mathbb{E}[X_T]/a$，你一定会惊叹：这不就跟只管终点单点的 Markov 不等式长得一模一样吗？！是的，借助下鞅的结构，把保护范围从“单单一个终点 $T$”免费升级到“从 $0$ 到 $T$ 的全部 $T+1$ 个时刻”，概率上界竟然没有损失哪怕一丁点因子！而且，既然凸函数作用在鞅上就会变成下鞅（比如对零均值鞅 $M_t$ 取指数 $X_t = e^{\lambda M_t}$，由条件 Jensen 不等式它天然是个非负下鞅），把 Doob 最大不等式直接套在 $e^{\lambda M_t}$ 上，刚才单点的 Azuma 指数界立刻原封不动地升级为**整条路径最大偏离的指数界**！

最后，再多看一种在库存与资金破产分析中同样致命的搭档：如果手头的过程 $W_t$ 是一个**非负上鞅**（期望步步不增，比如不断消耗或带有安全垫折算的风险指标，满足 $W_t \ge 0$ 且 $\mathbb{E}[W_{t+1} \mid \mathcal{F}_t] \le W_t$），它的趋势是往下走的，没法顺风投射到终点 $T$，那怎么控制它冲高越过红线 $a$ 的概率呢？

更简单！直接用“触线即停”把过程原地定格在 $W_{t \wedge \tau}$。上鞅被停时截断后依然是上鞅，所以它的期望永远超不过初始值 $\mathbb{E}[W_0]$；另一方面，只要它曾经冲过 $a$，定格下来的非负变量 $W_{t \wedge \tau}$ 在越界事件上就至少贡献了 $a$。于是对任意 $T$ 都有 $a \cdot \mathbb{P}(\max_{t \le T} W_t \ge a) \le \mathbb{E}[W_0]$。注意右边只跟起点 $\mathbb{E}[W_0]$ 有关，跟时间跨度 $T$ 半毛钱关系都没有！直接令 $T \to \infty$，我们就拿到了统御**无穷时间全路径**的 **Ville 最大不等式**：$\mathbb{P}\left(\sup_{t \ge 0} W_t \ge a\right) \le \frac{\mathbb{E}[W_0]}{a}$。

**凸函数把鞅变成下鞅**　设 $\{M_t\}$ 是鞅，$\lambda\in\mathbb R$，且对每个 $t$ 都有 $\mathbb E[e^{\lambda M_t}]<\infty$。由条件 Jensen 不等式（指数函数是凸函数），

$$
\mathbb E\big[e^{\lambda M_{t+1}}\,\big|\,\mathcal F_t\big]\ge e^{\lambda\,\mathbb E[M_{t+1}\mid\mathcal F_t]}=e^{\lambda M_t},
$$

所以 $X_t=e^{\lambda M_t}$ 是非负下鞅。

**路径级 Azuma 不等式**　在 Azuma 不等式的条件下，对任意 $x>0$，

$$
\mathbb P\Big(\max_{0\le t\le n}(M_t-M_0)\ge x\Big)\le\exp\Big(-\frac{x^2}{2\sum_{t=1}^nc_t^2}\Big).
$$

**推导**　$M_t-M_0$ 是鞅，且增量有界，指数矩有限。取 $\lambda>0$，$X_t=e^{\lambda(M_t-M_0)}$ 是非负下鞅，且 $\{\max_t(M_t-M_0)\ge x\}=\{\max_tX_t\ge e^{\lambda x}\}$。由 Doob 最大不等式和 Azuma 推导中的指数矩估计，

$$
\mathbb P\Big(\max_{0\le t\le n}(M_t-M_0)\ge x\Big)\le e^{-\lambda x}\,\mathbb E\big[e^{\lambda(M_n-M_0)}\big]\le\exp\Big(-\lambda x+\frac{\lambda^2}{2}\sum_{t=1}^nc_t^2\Big).
$$

右边与单点版本完全相同，取同一个 $\lambda^*$ 即得结论。

**定理（Ville 最大不等式）**　设 $\{W_t\}_{t\ge0}$ 是非负上鞅，$a>0$。则

$$
\mathbb P\big(\text{存在 }t\ge0\text{ 使 }W_t\ge a\big)\le\frac{\mathbb E[W_0]}{a}.
$$

**证明**　令 $\tau=\inf\{t\ge0:\ W_t\ge a\}$，它是停时。用 $H_s=\mathbf 1_{\{\tau\ge s\}}$ 的鞅变换（$H_s\ge0$ 且可预测），

$$
\mathbb E\big[W_{(t+1)\wedge\tau}-W_{t\wedge\tau}\,\big|\,\mathcal F_t\big]=\mathbf 1_{\{\tau\ge t+1\}}\,\mathbb E\big[W_{t+1}-W_t\,\big|\,\mathcal F_t\big]\le0,
$$

所以停止过程 $W_{t\wedge\tau}$ 仍是上鞅，对任意 $T$ 有 $\mathbb E[W_{T\wedge\tau}]\le\mathbb E[W_0]$。在 $\{\tau\le T\}$ 上 $W_{T\wedge\tau}=W_\tau\ge a$，其余地方 $W_{T\wedge\tau}\ge0$，因此

$$
a\,\mathbb P(\tau\le T)\le\mathbb E\big[W_{T\wedge\tau}\big]\le\mathbb E[W_0].
$$

事件 $\{\tau\le T\}$ 随 $T$ 单调递增，并集为 $\{\tau<\infty\}$。由单调收敛定理（作用于示性函数），令 $T\to\infty$ 得 $a\,\mathbb P(\tau<\infty)\le\mathbb E[W_0]$，而 $\{\tau<\infty\}$ 正是“存在 $t$ 使 $W_t\ge a$”。$\square$

若要写成 $\sup_{t\ge0}W_t\ge a$ 的形式：对任意 $a'<a$，$\{\sup_tW_t\ge a\}$ 包含在“存在 $t$ 使 $W_t\ge a'$”之中，所以 $\mathbb P(\sup_tW_t\ge a)\le\mathbb E[W_0]/a'$；令 $a'\uparrow a$ 即得 $\mathbb P(\sup_{t\ge0}W_t\ge a)\le\mathbb E[W_0]/a$。

在库存不断货证明或序贯假设检验（随时看数据、随时决定停不停的实验）里，Ville 不等式是一把真正的尚方宝剑：只要你能通过指数变换把库存短缺风险包装成一个初始值为 $1$ 的非负上鞅 $W_t$，那么在未来无穷无尽的岁月里，库存**哪怕只有一秒钟**跌穿安全底线的总概率，也会被干净利落地封死在一个极小的常数之内，彻底摆脱时间长度 $T$ 的诅咒。

## 小结

回望这四篇文章走过的路，整套理论大厦其实都生长自同一颗种子：面对随时间耦合演化的不确定性，我们用滤子锁定因果边界，把条件期望看作空间里的正交投影，从而提炼出“每步意外与过去垂直”的鞅结构。在此之上，指数矩扭转赋予了我们把尾部概率压成指数衰减的力量，而停时则赋予了我们在路径关键节点精准落刀的自由——当这两股力量在最后这一篇汇合时，无论是自适应系统的长期规律，还是漫长样本路径上的极端风浪，都稳稳落入了清晰可控的数学边界之中。

（《鞅与集中不等式》系列全文完。）
