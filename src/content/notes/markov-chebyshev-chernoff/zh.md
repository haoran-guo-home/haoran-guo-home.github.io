---
title: "A.1 Markov、Chebyshev 到 Chernoff"
order: 1
date: 2026-11-30
---

全程设 $X$ 是概率空间 $(\Omega,\mathcal{F},\mathbb{P})$ 上的实值随机变量。

**全局图景：** 在运筹、风控和算法分析里，我们常要评估极端情况发生的概率：比如库存不够卖的概率、排队等待超时的概率、或者样本均值偏离真实均值太远的概率。这类“随机变量超过某个阈值”的概率统称尾概率。麻烦在于，现实中我们往往**不知道随机变量的完整分布**，手里只有均值、方差或取值范围等局部信息；即便知道单个变量的分布，多个独立变量加起来后，和的精确分布算起来也很繁琐。既然算不出精确值，退而求其次的办法就是利用手头有限的信息，给尾概率找一个可靠的上界。

**引入：** 本篇主线是：掌握的分布信息越多，**尾概率上界越紧**。第 1 节从最少的信息起步，仅假设 $X$ 非负且已知均值，推导最基础的界并搭起方法框架。

## 1. Markov 不等式

**定理 1（Markov）.** 设 $X\ge 0$，$a>0$，则

$$\mathbb{P}(X\ge a)\le \frac{\mathbb{E}[X]}{a}.$$

证明：逐点有 $a\,\mathbf{1}\{X\ge a\}\le X$，两边取期望。

**几何直觉：** Markov 不等式是用斜线 $x/a$ 盖住示性函数的台阶。图 1 中，$\mathbf{1}\{x\ge a\}$ 是一级高度为 $1$ 的台阶，其期望等于尾概率 $\mathbb{P}(X\ge a)$。在 $x\ge 0$ 上**斜线处处不低于台阶**，两边取期望即得尾界，下文统称“用曲线盖台阶”。

![图 1](A1_fig1_markov.svg)

*图 1：直线 $x/a$ 盖住台阶 $\mathbf{1}\{x\ge a\}$，阴影是直线高出台阶的部分。*

**等号条件.** 等号成立当且仅当 $X\in\{0,a\}$ 几乎必然成立。所以只知道 $\mathbb{E}[X]$ 时，这个界不可改进。

**动机：** 期望是线性的，只知 $\mathbb{E}[X]$ 时只能用直线。但在 $(0,a)$ 上台阶为 $0$ 而直线斜向上升，若 $X$ 常落在此区间，多出的高度会**白白拉高期望**。若有更多矩信息，就能换更贴合台阶的曲线。

**推论 1（广义 Markov）.** 设 $\phi$ 非负、单调不减，且 $\phi(a)>0$，则

$$\mathbb{P}(X\ge a)\le \frac{\mathbb{E}[\phi(X)]}{\phi(a)}.$$

证明：$\{X\ge a\}\subseteq\{\phi(X)\ge\phi(a)\}$，对 $\phi(X)$ 用定理 1。后面所有的界都是在这里选不同的 $\phi$。

**几何直觉：** 广义 Markov 把直线换成了一般的单调非负曲线 $\phi(x)/\phi(a)$。因 $\phi$ 单调不减，曲线在 $x\ge a$ 处不低于 $1$，处处盖住台阶。**选不同的单调函数变形**，就能用高阶期望换取更紧的尾界。

## 2. Chebyshev 不等式与矩界

**动机：** 已知方差 $\sigma^2$，想估计偏差超过 $t$ 的概率。因 $X-\mu$ 可正可负，需**先取绝对值** $|X-\mu|$ 满足非负条件，再在推论 1 中取 $\phi(x)=x^2$，分子恰好就是 $\sigma^2$。

**定理 2（Chebyshev）.** 设 $\mathbb{E}[X]=\mu$，$\mathrm{Var}(X)=\sigma^2<\infty$，则对 $t>0$，

$$\mathbb{P}(|X-\mu|\ge t)\le \frac{\sigma^2}{t^2}.$$

证明：对 $|X-\mu|$ 取 $\phi(x)=x^2$。

**几何直觉：** Chebyshev 不等式是用抛物线 $(x-\mu)^2/t^2$ 同时盖住两侧台阶。图 2 中，抛物线在**均值附近贴近零**，减少了中间区域的阴影浪费，使尾界随 $t$ 以 $1/t^2$ 收紧。

![图 2](A1_fig2_chebyshev.svg)

*图 2：抛物线盖住两侧的台阶，在 $\mu$ 处贴着 $0$。*

**推论 2（$k$ 阶矩界）.** 若 $\mathbb{E}|X-\mu|^k<\infty$，则 $\mathbb{P}(|X-\mu|\ge t)\le \mathbb{E}|X-\mu|^k/t^k$。

**动机：** 若还有高阶绝对中心矩 $\mathbb{E}|X-\mu|^k$，取 $\phi(x)=x^k$ 能让曲线在 $\mu$ 附近更贴近零，尾界以 $1/t^k$ 衰减。

**引入：** 许多场景只关心单侧右尾 $\mathbb{P}(X-\mu\ge t)$。直接套用 Chebyshev 会把左侧 $X-\mu\le -t$ 的抛物线高度也算进期望。Cantelli 不等式仍只用均值和方差，通过**省去左侧浪费**来压低单侧尾界。

**定理 3（Cantelli，单侧）.** 在定理 2 的条件下，

$$\mathbb{P}(X-\mu\ge t)\le \frac{\sigma^2}{\sigma^2+t^2}.$$

证明：对任意 $u\ge 0$，

$$\mathbb{P}(X-\mu\ge t)\le \mathbb{P}\big((X-\mu+u)^2\ge (t+u)^2\big)\le \frac{\sigma^2+u^2}{(t+u)^2},$$

取 $u=\sigma^2/t$。

**几何直觉：** Cantelli 通过左移抛物线顶点来收紧单侧尾界。图 3 中，新抛物线在 $\mu+t$ 右侧升得更缓且左侧远处更低，代价是在 $\mu$ 附近**不再贴着零**。取 $u=\sigma^2/t$ 是在两端压低与均值处抬高之间使总期望最小。

![图 3](A1_fig3_cantelli.svg)

*图 3：顶点左移到 $\mu-u$ 后的抛物线（实线）与原抛物线（虚线）。*

**引入：** 从单个变量转向 $n$ 个不相关变量的和 $S_n$。先直接用 Chebyshev 不等式估计样本均值 $S_n/n$ 的尾概率，看能得到怎样的衰减速度。

**推论 3（弱大数律）.** 设 $X_1,\dots,X_n$ 两两不相关，均值为 $\mu$，方差不超过 $\sigma^2$，$S_n=\sum_{i\le n}X_i$，则

$$\mathbb{P}\Big(\Big|\frac{S_n}{n}-\mu\Big|\ge\epsilon\Big)\le \frac{\sigma^2}{n\epsilon^2}.$$

证明：$\mathrm{Var}(S_n)=\sum_i \mathrm{Var}(X_i)\le n\sigma^2$，再用定理 2。这个界关于 $n$ 只有 $1/n$ 的衰减。

**动机：** 推论 3 的 $1/n$ 衰减在实际中太慢，所需样本量过大。若改用高阶矩 $\mathbb{E}|S_n-n\mu|^k$，展开后交叉项极多，无法简单拆成单变量矩之和。我们需要增长快于幂函数、且遇独立和能干净拆开的 $\phi$：**把加法变乘法**的指数函数 $e^{\lambda x}$。

## 3. 矩母函数与累积量母函数

**定义 1.** 矩母函数 $M_X(\lambda)=\mathbb{E}[e^{\lambda X}]\in(0,\infty]$，累积量母函数 $\psi_X(\lambda)=\log M_X(\lambda)$，定义域 $D_X=\{\lambda:M_X(\lambda)<\infty\}$。

**动机：** $M_X(\lambda)=\mathbb{E}[e^{\lambda X}]$ 就是放进推论 1 的分子。再取对数定义 $\psi_X(\lambda)=\log M_X(\lambda)$，是因为独立求和时 $M_{X+Y}=M_X M_Y$，取对数后**乘积变回相加**，便于后续优化。

**命题 1（基本性质）.**

1. $D_X$ 是包含 $0$ 的区间，$\psi_X(0)=0$。
2. $\psi_X$ 在 $D_X$ 上是凸函数。
3. 若 $0$ 是 $D_X$ 的内点，则 $X$ 的各阶矩有限，且 $\psi_X'(0)=\mathbb{E}[X]$，$\psi_X''(0)=\mathrm{Var}(X)$。
4. $\psi_X(\lambda)\ge \lambda\,\mathbb{E}[X]$。
5. 可加性：若 $X,Y$ 独立，则 $\psi_{X+Y}=\psi_X+\psi_Y$。

证明：第 2 条由 Hölder 不等式 $M(\theta\lambda_1+(1-\theta)\lambda_2)\le M(\lambda_1)^{\theta}M(\lambda_2)^{1-\theta}$ 得到。第 4 条是 Jensen 不等式。第 5 条因为独立时 $\mathbb{E}[e^{\lambda(X+Y)}]=\mathbb{E}[e^{\lambda X}]\,\mathbb{E}[e^{\lambda Y}]$。

**几何直觉：** 累积量母函数 $\psi_X(\lambda)$ 是一条过原点且向上弯的凸曲线（见后文图 5）。它在原点的切线斜率为 $\mathbb{E}[X]$、曲率由 $\mathrm{Var}(X)$ 决定，整条曲线**位于原点切线上方**。

## 4. Chernoff 界与 Cramér 变换

**引入：** 将 $\phi(x)=e^{\lambda x}$（$\lambda>0$）代入推论 1 即得 Chernoff 界。每个 $\lambda\ge 0$ 都给出合法上界，下一步自然是**挑最优参数**使上界最小。

**定理 4（Chernoff）.** 对任意 $t\in\mathbb{R}$ 和 $\lambda\ge 0$，

$$\mathbb{P}(X\ge t)\le e^{-\lambda t}M_X(\lambda)=\exp\big(-(\lambda t-\psi_X(\lambda))\big).$$

证明：$\lambda>0$ 时，在推论 1 中取 $\phi(x)=e^{\lambda x}$；$\lambda=0$ 时右边为 1。

**几何直觉：** Chernoff 方法是用过 $(t,1)$ 的指数曲线族 $e^{\lambda(x-t)}$ 盖住台阶。图 4 中，$\lambda$ 越大，$t$ 左侧越贴近 $0$，但 $t$ 右侧翘起越猛。**参数不能盲目取大**，需结合 $X$ 的分布权衡出最优的 $\lambda$。

![图 4](A1_fig4_chernoff.svg)

*图 4：两条指数曲线都过 $(t,1)$；$\lambda$ 越大，左边越低，右边越陡。*

**定义 2（Cramér 变换）.** $\psi_X^*(t)=\sup_{\lambda\ge 0}\{\lambda t-\psi_X(\lambda)\}$。

**推论 4.** $\mathbb{P}(X\ge t)\le \exp(-\psi_X^*(t))$。

**动机：** 因 $\exp(-u)$ 严格递减，最小化定理 4 的尾界等价于**最大化指数部分** $\lambda t-\psi_X(\lambda)$。定义 2 的 Cramér 变换 $\psi_X^*(t)$ 正是在 $\lambda\ge 0$ 上取这一最大值，把问题转化为 $\lambda$ 轴上的求极值。

**命题 2（$\psi^*$ 的性质）.**

1. $\psi_X^*\ge 0$，是凸函数，且 $\psi_X^*(\mathbb{E}[X])=0$。
2. 当 $t\ge \mathbb{E}[X]$ 时，$\psi_X^*(t)=\sup_{\lambda\in\mathbb{R}}\{\lambda t-\psi_X(\lambda)\}$，即 $\psi_X$ 的 Legendre 变换。
3. $\psi_X^*$ 在 $[\mathbb{E}[X],\infty)$ 上单调不减。

证明：第 2 条因为 $\lambda<0$ 时，由命题 1 第 4 条，$\lambda t-\psi_X(\lambda)\le \lambda(t-\mathbb{E}[X])\le 0$。

**几何直觉：** $\psi_X^*(t)$ 是直线 $\lambda t$ 高出凸曲线 $\psi_X(\lambda)$ 的**最大竖直距离**。下方的图 5 中，双向箭头标出了 $\lambda\ge 0$ 上 $\lambda t-\psi_X(\lambda)$ 的上确界。

![图 5](A1_fig5_cramer.svg)

*图 5：$\psi_X^*(t)$ 是直线 $\lambda t$ 高出曲线 $\psi_X(\lambda)$ 的最大竖直距离。*

**几何直觉：** 图 5 直接给出了 $\psi_X^*(t)$ 的三条性质。当 $t>\mathbb{E}[X]$ 且存在 $\lambda>0$ 使 $M_X(\lambda)<\infty$ 时，直线斜率大于原点切线斜率，在原点右侧附近**跑在曲线上方**，故 $\psi_X^*(t)>0$ 且随 $t$ 增大而增大。在 $\lambda<0$ 一侧直线位于切线及曲线下方，距离不超过 $0$，放宽到 $\mathbb{R}$ 不改最大值。

**左尾.** 对 $-X$ 用同样的结论：

$$\mathbb{P}(X\le t)\le \exp\Big(-\sup_{\lambda\ge 0}\{-\lambda t-\psi_X(-\lambda)\}\Big).$$

**适用条件.** 右尾的界非平凡，当且仅当存在 $\lambda>0$ 使 $M_X(\lambda)<\infty$。重尾分布不满足这一条，只能用矩界。

**动机：** 估计左尾 $\mathbb{P}(X\le t)$ 只需改写为 $\mathbb{P}(-X\ge -t)$，对 $-X$ 套用右尾公式。适用条件则指出了方法边界：**重尾分布的尾部**比指数衰减更慢，对任意 $\lambda>0$ 都有 $M_X(\lambda)=\infty$，此时 Chernoff 界退化为 $1$，只能退回用矩界。

## 5. 独立和

**引入：** 回到估计独立和 $S_n$ 尾概率的问题，利用 $\psi$ 的**对数可加性**将 $1/n$ 衰减提升为指数衰减。

**定理 5.** 设 $X_1,\dots,X_n$ 独立，$S_n=\sum_{i\le n}X_i$，则

$$\mathbb{P}(S_n\ge t)\le \exp\Big(-\sup_{\lambda\ge 0}\Big\{\lambda t-\sum_{i\le n}\psi_{X_i}(\lambda)\Big\}\Big).$$

若进一步同分布，则

$$\mathbb{P}(S_n\ge nt)\le e^{-n\psi_X^*(t)}.$$

证明：命题 1 第 5 条加推论 4。当 $t>\mathbb{E}[X]$ 且 $\psi_X^*(t)>0$ 时，界关于 $n$ 指数衰减。

**几何直觉：** 独立同分布求和把图 5 在竖直方向整体放大了 $n$ 倍。直线 $\lambda(nt)$ 与曲线 $n\psi_X(\lambda)$ 的最大竖直距离变为 $n\psi_X^*(t)$，使尾界 $e^{-n\psi_X^*(t)}$ 随 $n$ **指数级衰减**。

## 6. 标准例子

**引入：** 以高斯和二项分布为例具体算出 $\psi_X^*(t)$，并展示实际分析中如何进一步放缩简化。

**高斯.** $X\sim N(\mu,\sigma^2)$ 时，$\psi_X(\lambda)=\lambda\mu+\lambda^2\sigma^2/2$，$\psi_X^*(t)=\frac{(t-\mu)^2}{2\sigma^2}$，所以

$$\mathbb{P}(X-\mu\ge t)\le e^{-t^2/(2\sigma^2)}.$$

**Bernoulli 与二项.** $X\sim\mathrm{Bernoulli}(p)$ 时，$\psi_X(\lambda)=\log(1-p+pe^{\lambda})$。对 $t\in[p,1]$，

$$\psi_X^*(t)=\mathrm{KL}(t\,\|\,p)=t\log\frac{t}{p}+(1-t)\log\frac{1-t}{1-p},$$

所以 $S_n\sim\mathrm{Bin}(n,p)$ 满足 $\mathbb{P}(S_n\ge nt)\le e^{-n\,\mathrm{KL}(t\|p)}$。

**乘法形式.** 设 $X_i\in\{0,1\}$ 独立，$\mathbb{E}[X_i]=p_i$，$\mu=\sum_i p_i$。由 $1+x\le e^x$ 得 $\psi_{S_n}(\lambda)\le \mu(e^{\lambda}-1)$，于是

$$\mathbb{P}\big(S_n\ge(1+\delta)\mu\big)\le\Big(\frac{e^{\delta}}{(1+\delta)^{1+\delta}}\Big)^{\mu}\le e^{-\delta^2\mu/(2+\delta)},\qquad \delta>0,$$

$$\mathbb{P}\big(S_n\le(1-\delta)\mu\big)\le\Big(\frac{e^{-\delta}}{(1-\delta)^{1-\delta}}\Big)^{\mu}\le e^{-\delta^2\mu/2},\qquad 0<\delta<1.$$

**动机：** 同分布时 $\psi_X^*(t)$ 恰好是相对熵 $\mathrm{KL}(t\,\|\,p)$；但当成功概率 $p_i$ 各异时，直接对 $\sum_i \log(1-p_i+p_i e^\lambda)$ 求极值很繁琐。乘法形式**用紧度换简洁**：先由 $1+x\le e^x$ 将 $\psi_{S_n}(\lambda)$ 放缩为 $\mu(e^\lambda-1)$，求极值后再放缩对数项，最终得到仅依赖 $\mu$ 和 $\delta$ 的实用公式。

## 7. 矩界与 Chernoff 界的关系

**动机：** Chernoff 界在独立和上的指数衰减容易让人误以为：对单个变量，指数函数也比幂函数盖得更紧。第 7 节直接比较**最优阶数的矩界**与最优参数的 Chernoff 界，澄清这一误区。

**命题 3.** 设 $X\ge 0$，$t>0$，则

$$\inf_{k\ge 0}\frac{\mathbb{E}[X^k]}{t^k}\le \inf_{\lambda\ge 0}e^{-\lambda t}M_X(\lambda).$$

证明：对任意 $\lambda\ge 0$，

$$e^{-\lambda t}M_X(\lambda)=\sum_{k\ge 0}e^{-\lambda t}\frac{(\lambda t)^k}{k!}\cdot\frac{\mathbb{E}[X^k]}{t^k}\ge \inf_{k\ge 0}\frac{\mathbb{E}[X^k]}{t^k},$$

因为权重 $e^{-\lambda t}(\lambda t)^k/k!$ 是 Poisson 概率，和为 1。

**含义.** 最优的矩界不弱于 Chernoff 界。Chernoff 方法的价值在于可加性：独立和的 $\psi$ 直接相加，而高阶矩没有这样简单的结构。

**动机：** 泰勒展开表明，Chernoff 界是各阶矩界 $\mathbb{E}[X^k]/t^k$ 按 Poisson 分布的**加权平均**，自然不小于其中最小的一项。因此 Chernoff 方法的真正优势不在单变量的紧度，而在对数可加性能拆开高阶矩算不动的独立和。

## 8. A.1 留下的问题

Chernoff 界要求知道 $\psi_X$ 或它的上界。在不知道分布的情况下如何控制 $\psi_X$，是 A.2（Hoeffding 引理）和 A.3（Bernstein）要回答的。

**全局图景：** 回顾整篇 A.1，我们已经搭好了处理独立和尾概率的完整流水线：通过指数函数把尾概率转化成控制 $\psi_{S_n}(\lambda)$，再利用独立性拆成单个变量的 $\sum_i \psi_{X_i}(\lambda)$。但回到最开始的前提——现实中我们往往不知道 $X_i$ 的具体分布，算不出精确的 $\psi_{X_i}(\lambda)$，手里只有“变量落在 $[a,b]$ 区间”或者“均值与方差已知”这类粗略条件。怎么仅凭这些局部条件给未知的 $\psi_{X_i}(\lambda)$ 扣上一个好算的上界（就像第 6 节乘法形式里做的那样），正是接下来 A.2 和 A.3 要接着解决的事。
