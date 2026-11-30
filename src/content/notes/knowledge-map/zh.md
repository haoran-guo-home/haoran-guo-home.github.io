---
title: "知识点主线：噪声与漂移"
order: 0
date: 2026-11-30
---

任何随机过程的增量都可以拆成漂移加鞅差（Doob 分解）。主线 A 研究鞅差有多大，主线 B 研究漂移把系统带到哪里。每条主线从一个起点问题出发，分阶段生长，每个阶段回答上一阶段留下的问题。

每个知识点下列出需要了解的定理：核心为必须掌握；延伸只列重要的定理、有名的结果，以及与 OM 应用相关的结果。

## 主线 A：鞅的集中与极限

### 阶段一：独立和偏离均值多远

1. **偏离均值的概率**（Markov、Chebyshev 到 Chernoff）
   - 核心：Markov 不等式；Chebyshev 不等式；Cramér–Chernoff 方法（指数 Markov，再对 $\lambda$ 取最优）；对数矩母函数的凸性与 Legendre 变换
   - 延伸：Paley–Zygmund 不等式；Bertsimas–Popescu 最优矩界；Scarf 分布无关报童（Gallego–Moon）
2. **有界变量的集中**（Hoeffding 引理与次高斯）
   - 核心：Hoeffding 引理；Hoeffding 不等式；次高斯的等价刻画（尾、矩、矩母函数、$\psi_2$ 范数）；独立次高斯之和仍是次高斯（方差代理相加）
   - 延伸：Khintchine 不等式；Pinsker 不等式；UCB 遗憾界（Auer–Cesa-Bianchi–Fischer）；数据驱动库存的样本复杂度（Levi–Roundy–Shmoys）
3. **方差较小时的集中**（Bernstein 与次指数）
   - 核心：Bernstein 不等式；Bennett 不等式；次指数的等价刻画（$\psi_1$ 范数）；次高斯变量的平方是次指数
   - 延伸：Hanson–Wright 不等式

### 阶段二：增量依赖历史时还剩什么结构

4. **给定历史的最优预测**（条件期望与滤子）
   - 核心：Radon–Nikodym 定理（条件期望的存在性）；条件期望的基本性质（塔性质、提出已知因子、独立性、条件 Jensen）；$L^2$ 正交投影刻画；条件形式的单调收敛、Fatou 引理、控制收敛
   - 延伸：Doob–Dynkin 引理；Dynkin $\pi$-$\lambda$ 定理
5. **漂移与噪声的分解**（鞅、上鞅与 Doob 分解）
   - 核心：Doob 分解定理；鞅变换定理（可料的 $H$ 下 $(H\cdot M)_n$ 仍是鞅）；凸函数作用于鞅得到下鞅；鞅差正交与 $\mathbb{E}[M_n^2]$ 的分解；可料二次变差 $\langle M\rangle_n$（$M_n^2-\langle M\rangle_n$ 是鞅）
6. **随机时刻停止时的公平性**（停时与可选停时定理）
   - 核心：停时与 $\mathcal{F}_\tau$；停止过程 $M_{n\wedge\tau}$ 仍是鞅；可选停时定理（三类条件：有界停时；$\mathbb{E}\tau<\infty$ 且增量有界；一致可积）；Wald 第一、第二恒等式
   - 延伸：Doob 可选抽样定理；Wald 基本恒等式；de la Vallée-Poussin 判据与 Vitali 收敛定理

### 阶段三：从一个时刻到整条路径

7. **整条路径的最大偏离**（极大不等式）
   - 核心：Doob 极大不等式（弱型）；Doob $L^p$ 不等式（$p>1$，常数 $\frac{p}{p-1}$）；Ville 不等式；Kolmogorov 极大不等式
   - 延伸：Doob $L\log L$ 不等式；Lévy 不等式；Burkholder–Davis–Gundy 不等式
8. **长期平均的收敛**（鞅收敛定理与鞅强大数律）
   - 核心：Doob 上穿不等式；Doob 鞅收敛定理（$L^1$ 有界即几乎必然收敛）；一致可积鞅的 $L^1$ 收敛与闭包；平方可积鞅在 $\{\langle M\rangle_\infty<\infty\}$ 上收敛；Kronecker 引理；鞅强大数律（$\langle M\rangle_n\to\infty$ 时 $M_n/\langle M\rangle_n\to 0$）
   - 延伸：Lévy 向上定理与 0-1 律；反向鞅收敛定理；条件 Borel–Cantelli 引理；Kolmogorov 三级数定理；Riesz 分解；Robbins–Siegmund 定理与 Robbins–Monro 随机逼近的收敛

### 阶段四：鞅的集中（前三个阶段的汇合）

9. **依赖增量之和的集中**（Azuma–Hoeffding 与 Freedman 不等式）
   - 核心：条件 Hoeffding 引理；指数上鞅构造；Azuma–Hoeffding 不等式；Freedman 不等式；鞅 Bernstein 不等式（确定性方差界版）
   - 延伸：Rosenthal 不等式
10. **一般函数的集中**（Doob 鞅与 McDiarmid）
    - 核心：Doob 鞅（暴露鞅）构造；有界差分条件推出鞅差有界；McDiarmid 不等式
    - 延伸：Efron–Stein 不等式；熵方法与对数 Sobolev 不等式；经验 Bernstein 不等式（Maurer–Pontil）；Talagrand 凸距离不等式；高斯 Lipschitz 集中（Tsirelson–Ibragimov–Sudakov）；Beardwood–Halton–Hammersley 定理与随机 TSP、装箱问题的集中（Steele；Rhee–Talagrand）
11. **对所有时刻同时成立的界**（时间一致界）
    - 核心：Ville 不等式；线交叉不等式（指数上鞅加 Ville）；混合方法（Robbins）；迭代对数律的上界一半（Kolmogorov、Hartman–Wintner），它说明时间一致界的速率是 $\sqrt{n\log\log n}$
    - 延伸：置信序列（Darling–Robbins）；时间一致 Chernoff 界（Howard–Ramdas–McAuliffe–Sekhon）；de la Peña 自正规化不等式；线性 bandit 的自正规化界（Abbasi-Yadkori–Pál–Szepesvári，动态定价中常用）；e-过程与 testing by betting；A/B 测试的 always-valid p 值（Johari–Koomen–Pekelis–Walsh）

### 阶段五：界是否紧，波动的精确尺度是什么

12. **尾概率的精确指数**（指数鞅、测度变换与大偏差）
    - 核心：指数倾斜（Esscher 变换）与似然比鞅；Cramér 定理；Gärtner–Ellis 定理；Sanov 定理
    - 延伸：收缩原理；Varadhan 引理；迭代对数律的下界一半（说明 $\sqrt{n\log\log n}$ 不能再改进）；Lundberg 不等式；序贯概率比检验 SPRT 及其最优性（Wald–Wolfowitz）；稀有事件模拟中指数倾斜的渐近最优性（Siegmund）；SAA 的指数收敛（Kleywegt–Shapiro–Homem-de-Mello）
13. **波动的精确尺度**（鞅中心极限定理）
    - 核心：Lindeberg–Feller CLT；鞅 CLT（条件方差收敛加条件 Lindeberg 条件；Brown、McLeish、Hall–Heyde）；Donsker 不变原理；鞅泛函 CLT
    - 延伸：Berry–Esseen 定理；Slutsky 定理、Cramér–Wold 技巧、连续映射定理；Prohorov 定理；Bahadur–Rao 精确渐近；Skorokhod 嵌入与 Strassen 不变原理；KMT 强逼近；Girsanov 定理

## 主线 B：马尔可夫系统的稳定性与控制

### 阶段一：没有决策时，过程的长期行为

1. **回到起点的概率与时间**（随机游走与首达时）
   - 核心：Pólya 定理（简单随机游走 1、2 维常返，$\ge 3$ 维暂留）；Chung–Fuchs 定理（零均值一维游走常返）；由强大数律推出非零漂移时暂留；赌徒破产概率（用可选停时求解）；用 Wald 恒等式求期望首达时
   - 延伸：反射原理；Hewitt–Savage 0-1 律；Wiener–Hopf 分解与 Spitzer 恒等式；Lindley 递推与 Loynes 定理；Kingman 界；Cramér–Lundberg 破产概率
2. **长期平均与平稳分布**（马氏链遍历理论与更新理论）
   - 核心：强马氏性；常返判据 $\sum_n P^n(x,x)=\infty$；正常返等价于存在平稳分布，且 $\pi(x)=1/\mathbb{E}_x\tau_x$（Kac 公式）；马氏链遍历定理；收敛定理（不可约、非周期、正常返时 $P^n(x,\cdot)\to\pi$，用耦合证明）；基本更新定理；更新报酬定理
   - 延伸：Perron–Frobenius 定理；Doeblin 条件与一致遍历；Blackwell 更新定理与关键更新定理；Harris 常返与 Nummelin 分裂；Little 定律；PASTA（Wolff）；Pollaczek–Khinchine 公式
3. **稳定性的漂移判据**（Foster–Lyapunov 判据）
   - 核心：Foster 定理；离散版 Dynkin 公式；比较定理（Meyn–Tweedie）；由漂移推出平稳矩界；Hajek 引理
   - 延伸：几何遍历定理（Meyn–Tweedie）；Lamperti 问题；平稳分布的指数尾界（Bertsimas–Gamarnik–Tsitsiklis）；MaxWeight 稳定性（Tassiulas–Ephremides）
4. **各状态与长期平均的偏差**（Poisson 方程）
   - 核心：Poisson 方程解的存在唯一性（用回复时间表示 $h(x)=\mathbb{E}_x\sum_{k<\tau_z}(f(X_k)-\bar f)$，解唯一到差一个常数）；基本矩阵 $Z=(I-P+\Pi)^{-1}$；Poisson 方程的鞅分解，由此得到马氏链 CLT 和渐近方差公式；Glynn–Meyn 定理（漂移条件下 $|h|\le c(V+1)$）
   - 延伸：Gordin 方法

### 阶段二：加入决策

5. **有限期的序贯决策**（有限期 DP）
   - 核心：Bellman 最优性原理；逆向归纳的最优性定理；Topkis 单调比较静态定理（超模推出最优解单调）；DP 中凹性和凸性的保持；交换论证
   - 延伸：报童问题的临界分位数；Scarf 的 $(s,S)$ 最优性（$K$-凸性）；Clark–Scarf 多级库存；单资源收益管理的单调阈值结构（Lee–Hersh）；$c\mu$ 规则与 Smith 规则；$L^\natural$-凸性（Zipkin）
6. **长期平均报酬下的最优决策**（平均报酬 MDP）
   - 核心：Banach 不动点定理（折扣 Bellman 算子是压缩映射）；消失折扣法（$(1-\beta)V_\beta\to g$）；平均报酬最优方程的验证定理；单链与多链分类；策略迭代与相对值迭代的收敛
   - 延伸：Blackwell 最优与 Laurent 展开；平均报酬最优不等式（Sennott）；Hardy–Littlewood Tauberian 定理；Lippman 一致化；排队准入控制的阈值最优（Naor；Stidham）
7. **决策问题的线性规划表示**（占用测度 LP）
   - 核心：占用测度刻画（满足流平衡约束的测度与平稳随机策略一一对应）；平稳策略的充分性（Derman）；LP 强对偶与互补松弛（对偶变量即 $g,h$）；基本可行解对应确定性策略
   - 延伸：Manne 与 d'Epenoux 的 LP 表述；无穷维 LP（Hernández-Lerma–Lasserre）；近似 LP（de Farias–Van Roy）

### 阶段三：加入资源约束

8. **带平均约束的决策**（约束 MDP）
   - 核心：约束 MDP 中平稳随机策略最优（Altman）；数基本可行解的非零分量，推出至多在 $m$ 个状态上随机化；Lagrangian 对偶无间隙与鞍点刻画；Beutler–Ross 定理（单约束情形）
   - 延伸：Carathéodory 定理；Sion 极小极大定理
9. **共享资源的多个子系统**（弱耦合 DP 与 restless bandit）
   - 核心：Gittins 指标定理（臂独立且无约束时指标策略最优；Weber 的交换证明）；Papadimitriou–Tsitsiklis 定理（restless bandit 求最优策略是 PSPACE-hard）；弱耦合 DP 与 restless bandit 的标准形式（Hawkins；Adelman–Mersereau；Whittle）
   - 延伸：Gittins 指标的退休表述（Whittle）；Klimov 模型
10. **松弛问题的上界与策略**（Lagrangian 松弛与流体松弛）
    - 核心：Lagrangian 弱对偶上界；Lagrangian 对偶等于流体 LP；Whittle 指标与可索引性（阈值策略最优即可索引）；LP 优先级策略（Verloop；Gast–Gaujal–Yan）
    - 延伸：部分守恒律判据（Niño-Mora）；可达区域与守恒律（Bertsimas–Niño-Mora）；Lagrangian 与 ALP 松弛的比较（Adelman–Mersereau）；信息松弛对偶（Brown–Smith–Sun）；网络收益管理的确定性 LP 上界与 bid price（Gallego–van Ryzin；Talluri–van Ryzin）

### 阶段四：大系统中松弛何时是紧的

11. **大系统的确定性近似**（均值场极限，Kurtz 定理）
    - 核心：Kurtz 定理（密度依赖马氏链的流体极限）；Grönwall 不等式；Picard–Lindelöf 定理（Lipschitz 漂移下 ODE 解存在唯一）；用 Doob 极大不等式控制鞅部分
    - 延伸：Ethier–Kurtz 的鞅问题方法；Benaïm–Le Boudec 均值场交互模型；混沌传播（Sznitman）；漂移不连续时的微分包含（Gast–Gaujal）
12. **松弛策略的渐近最优性**（不动点与全局吸引子）
    - 核心：ODE 的 Lyapunov 稳定性定理；LaSalle 不变原理；Hartman–Grobman 定理（由 Jacobian 判断局部稳定）；Benaïm–Le Boudec 平稳分布收敛（全局吸引子时平稳分布集中到不动点，从而两个极限可交换）；Weber–Weiss 定理（Whittle 指标的渐近最优性及其反例）
    - 延伸：Benaïm–Hirsch 渐近伪轨道理论；LP 优先级的渐近最优（Verloop）；去掉全局吸引子假设（Hong–Xie–Chen–Wang）；随机逼近的 ODE 方法（Kushner–Yin；Borkar）；平均报酬 TD 学习的收敛（Tsitsiklis–Van Roy）；两选择的幂（Vvedenskaya–Dobrushin–Karpelevich；Mitzenmacher）；Dai 流体模型稳定性定理与 Rybko–Stolyar 反例
13. **与最优的差距**（最优性间隙的阶）
    - 核心：$O(1/\sqrt{N})$ 来自 Kurtz 定理的收敛速率 $\mathbb{E}\sup_{t\le T}|X^N_t-x_t|=O(1/\sqrt{N})$（Doob $L^2$ 不等式加 Grönwall）和 LP 值的 Lipschitz 性；指数小来自非退化条件、Hoffman 界（LP 解对参数 Lipschitz）以及大偏差估计；Gast–Gaujal–Yan 指数渐近最优定理
    - 延伸：Freidlin–Wentzell 理论；有限期 restless bandit 的 $O(1/\sqrt{N})$ 间隙（Zayas-Cabán–Jasin–Wang；Brown–Smith）；Beating the CLT（Zhang–Frazier，有限期且非退化时间隙为 $O(1)$）；网络收益管理的重解结果（Jasin–Kumar；Bumpensanti–Wang；Vera–Banerjee 的补偿耦合）；均值场近似误差的 Stein 方法（Ying；Gast）
14. **确定性近似之外的波动**（扩散近似）
    - 核心：Kurtz 扩散极限（密度依赖过程的 CLT）；鞅泛函 CLT；Ornstein–Uhlenbeck 过程，及求平稳协方差的 Lyapunov 方程 $JS+SJ^\top+\Sigma=0$；线性噪声近似（van Kampen 系统规模展开）
    - 延伸：重交通扩散近似（Iglehart–Whitt；Kingman）；Halfin–Whitt QED 区域；Skorokhod 反射映射与反射布朗运动；状态空间坍缩（Bramson；Williams）；重交通下的漂移法（Eryilmaz–Srikant）；稳态扩散近似的 Stein 方法（Braverman–Dai–Feng）；细化均值场（Gast–Van Houdt）

## B 在哪些地方调用 A

- **B3** 用 A5、A6（Doob 分解加可选停时），Hajek 引理用 A9（指数上鞅）。
- **B11** 用 A7（极大不等式）或 A9（Freedman）。
- **B13** 的 $O(1/\sqrt{N})$ 用 A7（Doob $L^2$ 不等式），指数小用 A12。
- **B14** 用 A13 的泛函形式。

主线 A 自成一体，可以先学；主线 B 的阶段一和阶段四依赖 A，阶段二和阶段三基本独立。
