---
title: "集中不等式谱系：独立和为什么偏离不了期望"
series: "鞅与集中不等式"
order: 2
date: 2026-11-28
---

## 写在前面

管理一家拥有上万种商品的零售仓库时，采购经理每天都在依赖一条朴素的信念：虽然单个顾客今天买不买某件衬衫完全随心情而定，但把一万个互不相识的顾客加在一起，全天的总销量几乎总是稳稳地落在历史均值附近，极少出现突然翻倍或归零的荒诞场面。

大数定律告诉我们，当独立样本的数量趋于无穷时，样本均值会收敛到真实期望；中心极限定理进一步描绘出，偏差的分布形状会逐渐贴近一口优美的高斯钟形曲线。但在真实的工程与运营决策里，“无穷大”太遥远了——仓库里只有五百件备货，促销期只有三十天。我们需要在**有限的样本量 $n$** 下，拿到一个毫不含糊的定量保证：总需求超出备货上限的概率，到底是十分之一，还是百万分之一？

回答这类“有限样本下随机变量在均值周围聚拢得有多紧”的工具，统称为**集中不等式（Concentration Inequalities）**。这是一条极其清晰的进化链条：你愿意向数学不等式里喂入多少关于随机变量精细结构的信息，数学就会回报给你多紧的尾部概率上界。

## 一、最粗糙的筛子：Markov 与 Chebyshev 不等式

让我们从信息最匮乏的极端出发。假设对于一个非负随机变量 $X$（比如明天的总退货量），你对它的分布形状一无所知，手里唯独攥着一个数字：它的平均值 $\mathbb{E}[X] = 10$。仅凭这一个数，能不能封住“明天退货量超过 $100$”的概率？

可以，而且背后只是一个简单的杠杆平衡常识。如果“退货量至少为 $100$”这件事发生的概率超过了十分之一，哪怕在其余九成的时间里退货量统统为零，光靠这一成极端情况撑起来的平均值也会超过 $100 \times \frac{1}{10} = 10$，直接与已知条件冲突。把这句大白话写成代数式，就是所有尾部估计的鼻祖——**Markov 不等式**。

几何上看，Markov 不等式做的是一次粗暴的“阶跃截断”：它在阈值 $a$ 处立起一道台阶，把原本平滑上升的恒等函数 $f(x)=x$ 替换成了在 $a$ 左侧贴地为零、在 $a$ 右侧高度恒为 $a$ 的矩形方块。

**定理（Markov 不等式）**　设 $X\ge0$，$a>0$，则

$$
\mathbb P(X\ge a)\le\frac{\mathbb E[X]}{a}.
$$

**证明**　对每个样本点都有 $a\,\mathbf 1_{\{X\ge a\}}\le X$：当 $X<a$ 时左边为 $0$；当 $X\ge a$ 时左边为 $a\le X$。两边取期望，得 $a\,\mathbb P(X\ge a)\le\mathbb E[X]$。$\square$

![](a2_markov.svg)

Markov 不等式虽然普适，但太松了：阈值 $a$ 翻十倍，概率上界才慢吞吞地降到十分之一（$1/a$ 阶衰减），而且它连随机变量聚不聚集都分辨不出来——一个恒等于 $10$ 的常数，和一个一半概率为 $0$、一半概率为 $20$ 的剧烈摇摆变量，在 Markov 眼里毫无区别。

要想区分波动大小，就必须引入方差。把随机变量 $X$ 减去它的均值 $\mu$ 再平方，得到非负的距离平方 $(X-\mu)^2$，然后对这个新变量套用一次 Markov 不等式，就立刻得到了 **Chebyshev 不等式**。

**定理（Chebyshev 不等式）**　设 $X$ 的均值为 $\mu$、方差为 $\sigma^2<\infty$，则对任意 $\varepsilon>0$，

$$
\mathbb P(|X-\mu|\ge\varepsilon)\le\frac{\sigma^2}{\varepsilon^2}.
$$

**证明**　事件 $\{|X-\mu|\ge\varepsilon\}$ 与 $\{(X-\mu)^2\ge\varepsilon^2\}$ 相同。对非负随机变量 $(X-\mu)^2$ 和阈值 $\varepsilon^2$ 用 Markov 不等式即得。$\square$

**样本均值**　设 $X_1,\dots,X_n$ 独立同分布，均值为 $\mu$，方差为 $\sigma^2$，$\bar X_n=\frac1n\sum_{i=1}^nX_i$。独立性使交叉协方差全为零，

$$
\operatorname{Var}(\bar X_n)=\frac{1}{n^2}\sum_{i=1}^n\operatorname{Var}(X_i)=\frac{\sigma^2}{n},
$$

于是

$$
\mathbb P\big(|\bar X_n-\mu|\ge\varepsilon\big)\le\frac{\sigma^2}{n\varepsilon^2}.
$$

Chebyshev 让我们第一次尝到了独立求和的甜头：因为独立变量的方差只是线性相加，样本均值的方差缩水为原来的 $1/n$，偏离概率也随之按 $1/(n\varepsilon^2)$ 下降。

但 $1/\varepsilon^2$ 的多项式尾巴依然不够看。如果我们翻开正态分布表查一查就会发现，高斯分布偏离均值 $5$ 个标准差的概率大约是百万分之零点六，而 Chebyshev 给出的上界却是 $1/25 = 4\%$，足足虚报了好几个数量级！问题出在哪里？只用二阶矩（方差），相当于只拿一根二次抛物线去托底阶跃函数，对远处尾部的惩罚力度还是太温柔了。既然二次方比一次方紧，那如果用四次方、八次方，甚至直接把所有阶矩打包成指数函数呢？

## 二、Chernoff 指数扭转：把所有高阶矩装进一把锤子

对任意参数 $\lambda > 0$，指数函数 $x \mapsto e^{\lambda x}$ 严格单调递增，而且当 $x$ 跨过正阈值 $t$ 往右跑时，$e^{\lambda x}$ 会像火箭一样向上蹿升，对一切敢于偏离均值的极端样本施以重罚。事件 $\{X \ge t\}$ 与 $\{e^{\lambda X} \ge e^{\lambda t}\}$ 完全等价；对后者直接套用一次 Markov 不等式，就得到了 $\mathbb{P}(X \ge t) \le e^{-\lambda t} \mathbb{E}[e^{\lambda X}]$。

这里藏着一个极其高明的自由度：不等式对**任意**正数 $\lambda > 0$ 都成立！参数 $\lambda$ 就像相机镜头的焦距——$\lambda$ 太小，惩罚不够狠；$\lambda$ 太大，矩母函数 $\mathbb{E}[e^{\lambda X}]$ 自己又膨胀得太厉害。既然每个 $\lambda$ 都能给出一个合法的屋顶，最聪明的做法当然是拧动旋钮，挑那个把屋顶压到最低的最优 $\lambda^*$。这套“先套指数函数用 Markov，再对参数 $\lambda$ 取下确界”的组合拳，就是大名鼎鼎的 **Chernoff 方法**。

**Chernoff 界**　对随机变量 $X$ 和任意 $\lambda>0$，由于 $x\mapsto e^{\lambda x}$ 严格递增，对 $e^{\lambda X}$ 用 Markov 不等式：

$$
\mathbb P(X\ge t)=\mathbb P\big(e^{\lambda X}\ge e^{\lambda t}\big)\le e^{-\lambda t}\,\mathbb E\big[e^{\lambda X}\big]=\exp\big(-(\lambda t-\psi(\lambda))\big),
$$

其中 $\psi(\lambda)=\log\mathbb E[e^{\lambda X}]$ 是**对数矩母函数**。上式对每个 $\lambda>0$ 都成立，取其中最紧的一个：

$$
\mathbb P(X\ge t)\le\exp\big(-\psi^*(t)\big),\qquad \psi^*(t)=\sup_{\lambda>0}\big(\lambda t-\psi(\lambda)\big).
$$

$\psi^*$ 是 $\psi$ 的 Legendre–Fenchel 对偶，也称为率函数。

**独立和**　若 $S_n=\sum_{i=1}^nX_i$，且 $X_i$ 相互独立，则 $\mathbb E[e^{\lambda S_n}]=\prod_{i=1}^n\mathbb E[e^{\lambda X_i}]$，即 $\psi_{S_n}(\lambda)=\sum_{i=1}^n\psi_{X_i}(\lambda)$。在独立同分布时，

$$
\mathbb P(S_n\ge nt)\le\exp\big(-n\,\psi_{X_1}^*(t)\big),
$$

概率随 $n$ 指数衰减。

**例：高斯变量**　若 $X\sim N(0,\sigma^2)$，则 $\psi(\lambda)=\lambda^2\sigma^2/2$，最优 $\lambda^*=t/\sigma^2$，$\psi^*(t)=t^2/(2\sigma^2)$，得到 $\mathbb P(X\ge t)\le e^{-t^2/(2\sigma^2)}$，与高斯尾部的真实衰减速度一致。

**指数扭转**　对 $\lambda>0$ 定义新的概率测度 $\mathbb Q_\lambda$：

$$
\frac{d\mathbb Q_\lambda}{d\mathbb P}=\frac{e^{\lambda X}}{\mathbb E[e^{\lambda X}]}.
$$

在 $\mathbb Q_\lambda$ 下，$X$ 的均值为 $\mathbb E_{\mathbb Q_\lambda}[X]=\mathbb E[Xe^{\lambda X}]/\mathbb E[e^{\lambda X}]=\psi'(\lambda)$。当 $\psi$ 可微时，最优的 $\lambda^*$ 满足一阶条件 $\psi'(\lambda^*)=t$，即扭转之后 $X$ 的均值恰好等于阈值 $t$。

为什么 Chernoff 方法能和“独立随机变量求和”产生奇妙的化学反应？因为指数函数天生能**把加法变成乘法**！当我们面对独立和 $S_n = \sum_{i=1}^n X_i$ 时，原本纠缠在一起的和的尾概率，经过指数映射后变成了乘积的期望 $\mathbb{E}[\prod_{i=1}^n e^{\lambda X_i}]$；再凭借独立性，乘积的期望直接拆成了期望的乘积 $\prod_{i=1}^n \mathbb{E}[e^{\lambda X_i}]$。高维的联合分布难题，瞬间瓦解成了 $n$ 个一维小积分的连乘。

除了代数上的漂亮拆解，Chernoff 优化最优参数 $\lambda^*$ 的过程还有一个深刻的概率图景，叫作**指数扭转（Exponential Tilting）**。原本极端事件 $\{S_n \ge t\}$ 在真实世界里极其罕见；当我们乘上权重 $e^{\lambda S_n}$ 时，实际上是人为地把概率质量往大数值的一端“倾斜”了，构造出了一个被扭曲的平行世界测度。而那个让 Chernoff 界达到最紧的最优参数 $\lambda^*$，不多不少，恰好是让新世界里的平均水平刚好搬家到目标阈值 $t$ 上的那股推力。

现在，框架已经搭好，剩下的全部工作都聚焦到了同一个地方：对于单个零均值随机变量 $X_i$，我们该如何干净利落地估计它的矩母函数 $\mathbb{E}[e^{\lambda X_i}]$？

## 三、Hoeffding 不等式：只要有界，尾巴就是次高斯的

在许多实际场景中，我们依然不知道单个随机变量 $X_i$ 长什么样——比如第 $i$ 个货架今天到底卖没卖空（取 $0$ 或 $1$），或者某位评审员打出的归一化偏差分（落在 $[-1, 1]$ 之间）——但我们确切地知道它的**上下界**：$a_i \le X_i \le b_i$，且均值为 $0$。

单凭“零均值”和“卡在区间 $[a_i, b_i]$ 里”这两条极简信息，能不能封死 $\mathbb{E}[e^{\lambda X_i}]$ 的上限？

看一眼指数函数 $y = e^{\lambda x}$ 的图像就全明白了。因为二阶导数恒正，指数曲线是一条向下凸的“碗状”曲线。既然 $x$ 被死死关在区间 $[a_i, b_i]$ 内部，那么连接曲线两端点 $(a_i, e^{\lambda a_i})$ 与 $(b_i, e^{\lambda b_i})$ 的那根笔直的**割线**，在区间内部就处处压在弯曲的指数曲线头顶上！

这是一个神清气爽的几何放缩：弯曲的指数期望算不出来没关系，用上方那根一次线性割线把它替掉，而线性函数求期望只跟 $\mathbb{E}[X_i]=0$ 有关，所有未知的分布细节一笔勾销！经过这番割线替换与泰勒展开控制，我们得到**Hoeffding 引理**：任何有界零均值变量的矩母函数，都不会超过一个方差与区间宽度平方成正比的高斯变量。

**引理（Hoeffding 引理）**　设 $\mathbb E[X]=0$ 且 $a\le X\le b$。则对任意 $\lambda\in\mathbb R$，

$$
\mathbb E\big[e^{\lambda X}\big]\le\exp\Big(\frac{\lambda^2(b-a)^2}{8}\Big).
$$

**证明**　第一步，割线放缩。由 $\mathbb E[X]=0$ 知 $a\le0\le b$，不妨设 $a<b$。指数函数是凸函数。对 $x\in[a,b]$，把 $x$ 写成两个端点的凸组合 $x=\frac{b-x}{b-a}\,a+\frac{x-a}{b-a}\,b$，得到

$$
e^{\lambda x}\le\frac{b-x}{b-a}e^{\lambda a}+\frac{x-a}{b-a}e^{\lambda b}.
$$

用 $X$ 代入并取期望。右边是 $X$ 的线性函数，由 $\mathbb E[X]=0$，

$$
\mathbb E\big[e^{\lambda X}\big]\le\frac{b}{b-a}e^{\lambda a}-\frac{a}{b-a}e^{\lambda b}.
$$

第二步，分析右边。记 $\theta=\frac{-a}{b-a}\in[0,1]$，$u=\lambda(b-a)$，则 $\lambda a=-\theta u$，右边可以写成

$$
(1-\theta)e^{\lambda a}+\theta e^{\lambda b}=e^{-\theta u}\big(1-\theta+\theta e^{u}\big)=e^{L(u)},\qquad
L(u)=-\theta u+\log\big(1-\theta+\theta e^u\big).
$$

直接计算，$L(0)=0$，

$$
L'(u)=-\theta+\frac{\theta e^u}{1-\theta+\theta e^u},\qquad L'(0)=0,
$$

$$
L''(u)=\frac{\theta e^u(1-\theta)}{(1-\theta+\theta e^u)^2}=\pi(1-\pi)\le\frac14,\qquad \pi=\frac{\theta e^u}{1-\theta+\theta e^u}\in[0,1].
$$

由带拉格朗日余项的 Taylor 展开，存在介于 $0$ 与 $u$ 之间的 $v$，使 $L(u)=L(0)+L'(0)u+\frac12L''(v)u^2\le\frac{u^2}{8}$。代回 $u=\lambda(b-a)$ 即得结论。$\square$

![](a2_secant.svg)

**定理（Hoeffding 不等式）**　设 $X_1,\dots,X_n$ 相互独立，$a_i\le X_i\le b_i$，$S_n=\sum_{i=1}^n(X_i-\mathbb E[X_i])$。则对任意 $t>0$，

$$
\mathbb P(S_n\ge t)\le\exp\Big(-\frac{2t^2}{\sum_{i=1}^n(b_i-a_i)^2}\Big),\qquad
\mathbb P(|S_n|\ge t)\le2\exp\Big(-\frac{2t^2}{\sum_{i=1}^n(b_i-a_i)^2}\Big).
$$

**推导**　中心化后的 $X_i-\mathbb E[X_i]$ 均值为零，取值区间的宽度仍是 $b_i-a_i$，可以用 Hoeffding 引理。由 Chernoff 方法和独立性，对任意 $\lambda>0$，

$$
\mathbb P(S_n\ge t)\le e^{-\lambda t}\prod_{i=1}^n\mathbb E\big[e^{\lambda(X_i-\mathbb E[X_i])}\big]
\le\exp\Big(-\lambda t+\frac{\lambda^2}{8}\sum_{i=1}^n(b_i-a_i)^2\Big).
$$

指数是 $\lambda$ 的二次函数。对 $\lambda$ 求导并令其为零，得 $\lambda^*=\dfrac{4t}{\sum_i(b_i-a_i)^2}$，代回即得单边界。对 $-S_n$ 重复同样的论证，再取并集，得到双边界。$\square$

看着最终推导出的 **Hoeffding 不等式**，那个熟悉的 $\exp\left(-\frac{2t^2}{\sum (b_i-a_i)^2}\right)$ 令人安心：原本 Chebyshev 里慢吞吞的 $1/t^2$ 尾巴，彻底蜕变成了干净利落的高斯型指数衰减 $\exp(-c t^2)$。回到开头零售仓库的例子：哪怕一万名顾客每个人的购买概率各不相同，只要每个人最多买一件（取值在 $[0,1]$），总销量偏离期望超过几百件的概率，就会被这道指数铁闸死死按在接近于零的地板上。

不过，仔细端详 Hoeffding 不等式的分母 $\sum (b_i - a_i)^2$，一个隐忧浮现了出来。Hoeffding 在放缩时，眼里只有区间的最大跨度 $b_i - a_i$，却完全无视了真实的方差！设想仓库里有一万件极冷门的备件，每件备件每天被索取的概率只有万分之一（绝大多数时候是 $0$，极偶尔跳到 $1$）。每个变量依然卡在 $[0,1]$ 里，区间跨度照样是 $1$，Hoeffding 给出的波动范围还在傻乎乎地按 $\sqrt{10000} = 100$ 的量级去虚报；可实际上，全天冷门备件的总需求期望才只有 $1$ 件，真实标准差也只有 $1$ 左右！在极其稀疏的二项分布面前，只看外框、不看方差的 Hoeffding 不等式变得过于保守了。

## 四、Bernstein 不等式：当方差远小于取值范围时

为什么 Hoeffding 会对稀疏随机变量“误判”？因为它在第一步用割线把整个 $e^{\lambda x}$ 粗暴地线性化了，连带把展开式里的二阶项 $\frac{1}{2}\lambda^2 X_i^2$ 也按最坏情况（样本全部堆在区间两端点）给放大掉了。

要救回稀疏场景下的精度，思路非常直接：**保住二阶项的真实方差，只对三阶及以上的尾巴动用有界性去封顶**。

把指数函数 $e^{\lambda X_i}$ 按泰勒级数拆开：$1 + \lambda X_i + \frac{\lambda^2}{2} X_i^2 + \frac{\lambda^3}{6} X_i^3 + \dots$。求期望时，一次项因为零均值直接消失；二次项 $\mathbb{E}[X_i^2] = \sigma_i^2$ 保留着珍贵的真实方差，千万别丢；至于后面所有的 $X_i^k$（$k \ge 3$），我们可以把它们统一拆成 $X_i^2 \cdot X_i^{k-2}$，前头的 $X_i^2$ 继续贡献真实方差 $\sigma_i^2$，后头的 $X_i^{k-2}$ 再用单边上界 $M^{k-2}$ 兜住。把这一串无穷级数重新收拢，再次拧动 Chernoff 旋钮优化 $\lambda$，就诞生了兼顾方差与上界的 **Bernstein 不等式**。

**定理（Bernstein 不等式）**　设 $X_1,\dots,X_n$ 相互独立，$\mathbb E[X_i]=0$，$|X_i|\le M$，记 $\sigma^2=\sum_{i=1}^n\mathbb E[X_i^2]$。则对任意 $t>0$，

$$
\mathbb P\Big(\sum_{i=1}^nX_i\ge t\Big)\le\exp\Big(-\frac{t^2/2}{\sigma^2+Mt/3}\Big).
$$

（只假设单边上界 $X_i\le M$ 时结论仍然成立，但证明需要更细的论证，这里取双边界以保持简洁。）

**证明**　第一步，用 Taylor 展开估计单个变量的矩母函数。记 $\sigma_i^2=\mathbb E[X_i^2]$。对 $k\ge2$，$|X_i|^k=X_i^2|X_i|^{k-2}\le X_i^2M^{k-2}$，所以 $\mathbb E[X_i^k]\le\sigma_i^2M^{k-2}$。又因为 $k!\ge2\cdot3^{k-2}$，对 $0<\lambda<3/M$，

$$
\mathbb E\big[e^{\lambda X_i}\big]=1+\sum_{k\ge2}\frac{\lambda^k\,\mathbb E[X_i^k]}{k!}
\le1+\frac{\lambda^2\sigma_i^2}{2}\sum_{k\ge2}\Big(\frac{\lambda M}{3}\Big)^{k-2}
=1+\frac{\lambda^2\sigma_i^2}{2(1-\lambda M/3)}
\le\exp\Big(\frac{\lambda^2\sigma_i^2}{2(1-\lambda M/3)}\Big),
$$

其中一次项因 $\mathbb E[X_i]=0$ 消失，最后一步用了 $1+x\le e^x$。

第二步，代入 Chernoff 框架。由独立性，

$$
\mathbb P\Big(\sum_iX_i\ge t\Big)\le\exp\Big(-\lambda t+\frac{\lambda^2\sigma^2}{2(1-\lambda M/3)}\Big).
$$

取 $\lambda=\dfrac{t}{\sigma^2+Mt/3}$，它满足 $\lambda M/3<1$。此时 $1-\lambda M/3=\dfrac{\sigma^2}{\sigma^2+Mt/3}$，指数变为

$$
-\frac{t^2}{\sigma^2+Mt/3}+\frac{t^2}{2(\sigma^2+Mt/3)}=-\frac{t^2/2}{\sigma^2+Mt/3}.\qquad\square
$$

Bernstein 不等式的指数分母长成了一副极富物理直觉的模样：$\frac{t^2/2}{\sum \sigma_i^2 + M t / 3}$。这一项分母精准地描绘了两种不同尺度的行为切换：
* **温和偏离区（次高斯区）**：当偏离量 $t$ 不算太大，满足 $Mt \lesssim \sum \sigma_i^2$ 时，分母由真实总方差 $\sum \sigma_i^2$ 主导，上界退化为 $\exp\left(-\frac{t^2}{2\sum \sigma_i^2}\right)$，完美复现了中心极限定理预言的高斯尾巴，彻底治好了 Hoeffding 在稀疏小概率场景下的虚胖症。
* **极端偏离区（次指数/泊松区）**：当 $t$ 大到离谱，超出了总方差能解释的范畴时，分母里的线性项 $Mt/3$ 接管大局，尾巴自动切换成单指数衰减 $\exp\left(-\frac{3t}{2M}\right)$——这恰恰反映了极端罕见事件（如泊松分布远端）由少数几个触碰上界 $M$ 的大跳变所主导的真实物理机制。

## 小结与预告

沿着 Markov $\to$ Chebyshev $\to$ Chernoff $\to$ Hoeffding $\to$ Bernstein 一路走来，我们看到的不是五个孤立的公式，而是一套层层递进的信息兑换法则：一阶矩换来 $1/t$ 的粗筛，二阶矩换来 $1/t^2$ 的收敛，而指数矩配合区间边界与方差，最终为我们铸造出了指数级衰减的精密护栏。

但请回头看一眼支撑起 Chernoff、Hoeffding 和 Bernstein 大厦的那根承重柱：每一步推导能把“和的指数期望”拆成“指数期望的乘积”，全仰仗着 $X_1, \dots, X_n$ **相互独立**。可如果这是一个自适应调整的系统呢？在强化学习、序贯实验或动态库存调节里，第 $i$ 步的随机结果直接受前 $i-1$ 步历史路径的影响，独立性荡然无存；更有甚者，在真实运营中，我们往往不是在固定的第 $n$ 天才去盘点成败，而是只要账户余额或仓库库存**在途中任何一个随机时刻**跌破红线，游戏就当场结束。

在正式把集中不等式推广到动态过程之前，我们必须先学会驾驭这种“依赖路径的随机停止时刻”。下一篇，我们将暂时把目光转向停时与可选停止定理，看看当允许参与者在随机时刻喊停时，公平博弈的期望守恒会发生什么奇妙的变化，并顺手解开一个经典的随机游走悖论。

