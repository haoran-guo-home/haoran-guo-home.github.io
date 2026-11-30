---
title: "阶段一：没有决策时，过程的长期行为（B1–B4）"
series: "主线 B：马尔可夫系统的稳定性与控制"
order: 1
date: 2026-11-30
---

## B1 回到起点的概率与时间（随机游走与首达时）

### 核心

**定理 B1.1（Pólya 定理）** 称 $\mathbb{Z}^d$ 上每步等概率移到 $2d$ 个相邻点之一的随机游走为简单随机游走。设 $(S_n)$ 为从 $0$ 出发的简单随机游走。若 $d\le 2$，则 $\mathbb{P}(S_n=0\ \text{对无穷多个}\ n)=1$；若 $d\ge 3$，则该概率为 $0$。

**定理 B1.2（Chung–Fuchs 定理）** 设 $X_1,X_2,\dots$ 独立同分布，取值于 $\mathbb{R}$，$\mathbb{E}X_1=0$，$S_n=\sum_{i=1}^n X_i$。则对任意 $\varepsilon>0$，
$$\mathbb{P}\big(|S_n|<\varepsilon\ \text{对无穷多个}\ n\big)=1.$$

**命题 B1.3（非零漂移时暂留）** 设 $X_1,X_2,\dots$ 独立同分布，$\mathbb{E}X_1\neq 0$，$S_n=\sum_{i=1}^n X_i$。则 $|S_n|\to\infty$ 几乎必然成立。

**定理 B1.4（赌徒破产问题）** 设 $X_1,X_2,\dots$ 独立同分布，$\mathbb{P}(X_1=1)=p$，$\mathbb{P}(X_1=-1)=1-p$，$S_0=0$，$S_n=\sum_{i=1}^n X_i$；$a,b$ 为正整数，$\tau=\inf\{n:\ S_n\in\{-a,b\}\}$。
- (i) 若 $p=\frac12$，则 $\mathbb{P}(S_\tau=b)=\frac{a}{a+b}$，$\mathbb{E}\tau=ab$。
- (ii) 若 $p\neq\frac12$，记 $r=\frac{1-p}{p}$，则
$$\mathbb{P}(S_\tau=b)=\frac{1-r^a}{1-r^{a+b}},\qquad \mathbb{E}\tau=\frac{\mathbb{E}S_\tau}{2p-1}.$$

### 延伸

**定理 B1.5（反射原理）** 设 $(S_n)$ 为从 $0$ 出发的一维简单随机游走。则对任意正整数 $b$ 和整数 $y\le b$，
$$\mathbb{P}\Big(\max_{0\le k\le n}S_k\ge b,\ S_n=y\Big)=\mathbb{P}(S_n=2b-y).$$

**定理 B1.6（Hewitt–Savage 0-1 律）** 设 $X_1,X_2,\dots$ 独立同分布。若事件 $G\in\sigma(X_1,X_2,\dots)$ 在交换任意有限个 $X_i$ 的顺序后不变，则 $\mathbb{P}(G)\in\{0,1\}$。

**定理 B1.7（Wiener–Hopf 分解与 Spitzer 恒等式）** 设 $X_1,X_2,\dots$ 独立同分布，取值于 $\mathbb{R}$，$S_0=0$，$S_n=\sum_{i=1}^n X_i$；记 $\tau_+=\inf\{n\ge 1:\ S_n>0\}$，$\tau_-=\inf\{n\ge 1:\ S_n\le 0\}$。则对任意 $|s|<1$ 和 $\theta\in\mathbb{R}$，
- (i) $1-s\,\mathbb{E}e^{i\theta X_1}=\Big(1-\mathbb{E}\big[s^{\tau_+}e^{i\theta S_{\tau_+}};\ \tau_+<\infty\big]\Big)\Big(1-\mathbb{E}\big[s^{\tau_-}e^{i\theta S_{\tau_-}};\ \tau_-<\infty\big]\Big)$；
- (ii) $\displaystyle\sum_{n\ge 0}s^n\,\mathbb{E}e^{i\theta\max_{0\le k\le n}S_k}=\exp\Big(\sum_{n\ge 1}\frac{s^n}{n}\,\mathbb{E}e^{i\theta S_n^+}\Big)$。

**定理 B1.8（Lindley 递推与 Loynes 定理）** 设 $X_1,X_2,\dots$ 独立同分布（第 $n$ 个顾客的服务时间减去下一个顾客的到达间隔），$S_0=0$，$S_n=\sum_{i=1}^n X_i$；等待时间满足 $W_0=0$，$W_{n+1}=(W_n+X_{n+1})^+$。则 $W_n$ 与 $\max_{0\le k\le n}S_k$ 同分布。若 $\mathbb{E}X_1<0$，则 $W_n$ 依分布收敛到几乎必然有限的 $\sup_{k\ge 0}S_k$；若 $\mathbb{E}X_1\ge 0$ 且 $X_1$ 不恒为 $0$，则对任意 $t$，$\mathbb{P}(W_n>t)\to 1$。

**定理 B1.9（Kingman 界）** 在定理 B1.8 的设定下，若 $\mathbb{E}X_1<0$ 且 $\mathrm{Var}(X_1)<\infty$，则
$$\mathbb{E}\sup_{k\ge 0}S_k\le \frac{\mathrm{Var}(X_1)}{2|\mathbb{E}X_1|}.$$

**定理 B1.10（Cramér–Lundberg 破产概率）** 设 $X_1,X_2,\dots$ 独立同分布、非格点，$\mathbb{E}X_1<0$，$S_n=\sum_{i=1}^n X_i$，$\psi(\lambda)=\log\mathbb{E}e^{\lambda X_1}$；设存在 $\lambda>0$ 使 $\psi(\lambda)=0$，且 $\psi'(\lambda)<\infty$。则存在常数 $c\in(0,1]$，使当 $t\to\infty$ 时，
$$\mathbb{P}\Big(\sup_{n\ge 0}S_n\ge t\Big)\sim c\,e^{-\lambda t}.$$

## B2 长期平均与平稳分布（马氏链遍历理论与更新理论）

### 核心

**定理 B2.1（强马氏性）** 设 $(X_n)_{n\ge 0}$ 为可数状态空间 $\mathcal{X}$ 上转移矩阵为 $P$ 的马氏链，即 $\mathbb{P}(X_{n+1}=y\mid X_0,\dots,X_n)=P(X_n,y)$；$\mathcal{F}_n=\sigma(X_0,\dots,X_n)$，$\tau$ 为停时，$\mathcal{F}_\tau=\{G:\ G\cap\{\tau\le n\}\in\mathcal{F}_n,\ \forall n\}$。则在 $\{\tau<\infty,\ X_\tau=x\}$ 上，$(X_{\tau+n})_{n\ge 0}$ 与 $\mathcal{F}_\tau$ 条件独立，且与从 $x$ 出发的该马氏链同分布。

**定理 B2.2（常返判据）** 记 $\mathbb{P}_x$ 为从 $x$ 出发的概率，$\tau_x=\inf\{n\ge 1:\ X_n=x\}$。则 $\mathbb{P}_x(\tau_x<\infty)=1$（$x$ 常返）当且仅当
$$\sum_{n\ge 1}P^n(x,x)=\infty.$$

**定理 B2.3（平稳分布与 Kac 公式）** 设 $P$ 不可约。称概率分布 $\pi$ 为平稳分布，若 $\pi P=\pi$。则平稳分布存在，当且仅当某个状态 $x$ 正常返（$\mathbb{E}_x\tau_x<\infty$）；此时所有状态都正常返，平稳分布唯一，且对任意 $x$，
$$\pi(x)=\frac{1}{\mathbb{E}_x\tau_x}.$$

**定理 B2.4（马氏链遍历定理）** 设 $P$ 不可约、正常返，平稳分布为 $\pi$，记 $\pi(f)=\sum_x\pi(x)f(x)$，并设 $\pi(|f|)<\infty$。则对任意初始分布，
$$\frac1n\sum_{k=0}^{n-1}f(X_k)\to\pi(f)\quad\text{几乎必然}.$$

**定理 B2.5（收敛定理）** 设 $P$ 不可约、非周期、正常返，平稳分布为 $\pi$。记 $\|P^n(x,\cdot)-\pi\|_{TV}=\sup_{A\subseteq\mathcal{X}}|P^n(x,A)-\pi(A)|$。则对任意 $x$，$\|P^n(x,\cdot)-\pi\|_{TV}\to 0$。

**定理 B2.6（基本更新定理）** 设 $T_1,T_2,\dots$ 独立同分布且取正值，$N(t)=\max\{n:\ T_1+\cdots+T_n\le t\}$。则当 $t\to\infty$ 时，
$$\frac{N(t)}{t}\to\frac{1}{\mathbb{E}T_1}\quad\text{几乎必然},\qquad \frac{\mathbb{E}N(t)}{t}\to\frac{1}{\mathbb{E}T_1}.$$

**定理 B2.7（更新报酬定理）** 设 $(T_1,R_1),(T_2,R_2),\dots$ 独立同分布，$T_i>0$，$\mathbb{E}T_1<\infty$，$\mathbb{E}|R_1|<\infty$；$N(t)$ 如定理 B2.6，$R(t)=\sum_{i=1}^{N(t)}R_i$。则
$$\frac{R(t)}{t}\to\frac{\mathbb{E}R_1}{\mathbb{E}T_1}\quad\text{几乎必然},\qquad \frac{\mathbb{E}R(t)}{t}\to\frac{\mathbb{E}R_1}{\mathbb{E}T_1}.$$

### 延伸

**定理 B2.8（Perron–Frobenius 定理）** 设 $A$ 为不可约的非负方阵，$r(A)$ 为其谱半径。则 $r(A)>0$ 是 $A$ 的单重特征值，对应的左、右特征向量可取为严格正向量。若 $A$ 还是非周期的，则其余特征值的模都严格小于 $r(A)$。

**定理 B2.9（Doeblin 条件与一致遍历）** 设存在概率分布 $\nu$、$\varepsilon>0$ 和正整数 $m$，使对任意 $x$，$P^m(x,\cdot)\ge\varepsilon\,\nu(\cdot)$。则平稳分布 $\pi$ 存在且唯一，并且对任意 $n$，
$$\sup_x\|P^n(x,\cdot)-\pi\|_{TV}\le (1-\varepsilon)^{\lfloor n/m\rfloor}.$$

**定理 B2.10（Blackwell 更新定理与关键更新定理）** 设 $T_1,T_2,\dots$ 与 $N(t)$ 如定理 B2.6，且 $T_1$ 非格点。则对任意 $h>0$，$\mathbb{E}[N(t+h)-N(t)]\to h/\mathbb{E}T_1$。若 $g\ge 0$ 直接 Riemann 可积，则
$$\int_0^t g(t-s)\,d\,\mathbb{E}N(s)\to\frac{1}{\mathbb{E}T_1}\int_0^\infty g(s)\,ds.$$

**定理 B2.11（Harris 常返与 Nummelin 分裂）** 设 $(X_n)$ 为一般状态空间上的马氏链。若存在集合 $C$、$\varepsilon>0$ 和概率测度 $\nu$，使对任意 $x\in C$，$P(x,\cdot)\ge\varepsilon\,\nu(\cdot)$，且从任意状态出发 $C$ 都几乎必然被无穷多次访问，则可构造随机时刻 $R_1<R_2<\cdots$，使各段 $(X_{R_k},\dots,X_{R_{k+1}-1})$ 独立同分布。若 $\mathbb{E}(R_2-R_1)<\infty$，则存在唯一平稳分布 $\pi$，且对任意 $\pi(|f|)<\infty$ 和任意初始状态，$\frac1n\sum_{k=0}^{n-1}f(X_k)\to\pi(f)$ 几乎必然。

**定理 B2.12（Little 定律）** 设第 $k$ 个顾客在 $t_k$ 时刻到达、在系统中停留 $W_k$，$A(t)$ 为 $[0,t]$ 内的到达数，$Q(t)$ 为 $t$ 时刻系统内的顾客数。若极限 $\lambda=\lim_{t\to\infty}A(t)/t$ 与 $\bar W=\lim_{n\to\infty}\frac1n\sum_{k=1}^n W_k$ 存在且有限，则
$$\lim_{t\to\infty}\frac1t\int_0^t Q(s)\,ds=\lambda\bar W.$$

**定理 B2.13（PASTA；Wolff）** 设 $N(t)$ 为 Poisson 到达过程，$Q(t)$ 为左连续过程，且对任意 $t$，$t$ 之后的到达与 $\{Q(u)\}_{u\le t}$ 独立。则对任意集合 $B$，若右端的极限存在，则左端的极限也存在且二者相等：
$$\lim_{t\to\infty}\frac{1}{N(t)}\int_0^t\mathbb{1}\{Q(s)\in B\}\,dN(s)=\lim_{t\to\infty}\frac1t\int_0^t\mathbb{1}\{Q(s)\in B\}\,ds\quad\text{几乎必然}.$$

**定理 B2.14（Pollaczek–Khinchine 公式）** 设 M/G/1 先到先服务排队的到达率为 $\lambda$，服务时间 $U$ 独立同分布，$\mathbb{E}U^2<\infty$，$\rho=\lambda\mathbb{E}U<1$。则稳态排队等待时间 $W$ 满足
$$\mathbb{E}W=\frac{\lambda\,\mathbb{E}U^2}{2(1-\rho)}.$$

## B3 稳定性的漂移判据（Foster–Lyapunov 判据）

### 核心

**定理 B3.1（Foster 定理）** 设 $P$ 为可数状态空间 $\mathcal{X}$ 上不可约的转移矩阵，记 $PV(x)=\sum_yP(x,y)V(y)$。若存在 $V:\mathcal{X}\to[0,\infty)$、有限集 $C$ 和 $\varepsilon>0$，使
$$PV(x)\le V(x)-\varepsilon\quad(x\notin C),\qquad PV(x)<\infty\quad(x\in C),$$
则该马氏链正常返。

**定理 B3.2（离散版 Dynkin 公式）** 设 $V\ge 0$，$\tau$ 为停时，且下式各项有限。则对任意 $x$ 和 $n$，
$$\mathbb{E}_xV(X_{\tau\wedge n})=V(x)+\mathbb{E}_x\sum_{k=0}^{\tau\wedge n-1}\big(PV(X_k)-V(X_k)\big).$$

**定理 B3.3（比较定理；Meyn–Tweedie）** 设 $V,f,s:\mathcal{X}\to[0,\infty)$ 满足 $PV\le V-f+s$。则对任意停时 $\tau$ 和任意 $x$，
$$\mathbb{E}_x\sum_{k=0}^{\tau-1}f(X_k)\le V(x)+\mathbb{E}_x\sum_{k=0}^{\tau-1}s(X_k).$$

**定理 B3.4（由漂移推出平稳矩界）** 设马氏链正常返，平稳分布为 $\pi$，$V,f\ge 0$，$b$ 为常数，且 $PV\le V-f+b$。则 $\pi(f)\le b$。

**定理 B3.5（Hajek 引理）** 设实值过程 $(Y_n)$ 关于滤子 $(\mathcal{F}_n)$ 适应，存在常数 $b$ 和 $\varepsilon>0$，使在 $\{Y_n>b\}$ 上 $\mathbb{E}[Y_{n+1}-Y_n\mid\mathcal{F}_n]\le-\varepsilon$；且给定 $\mathcal{F}_n$ 时，$|Y_{n+1}-Y_n|$ 随机地被某个有指数矩的随机变量控制。则存在 $\eta>0$，使 $\mathbb{E}e^{\eta Y_0}<\infty$ 时，
$$\sup_n\mathbb{E}\,e^{\eta Y_n}<\infty.$$

### 延伸

**定理 B3.6（几何遍历定理；Meyn–Tweedie）** 设 $P$ 不可约、非周期，存在 $V\ge 1$、有限集 $C$、$\beta\in(0,1)$ 和 $b<\infty$，使 $PV\le\beta V+b\,\mathbb{1}_C$。则存在 $R<\infty$ 和 $r\in(0,1)$，使对任意 $x$ 和 $n$，
$$\sum_y|P^n(x,y)-\pi(y)|\,V(y)\le R\,V(x)\,r^n.$$

**定理 B3.7（Lamperti 问题）** 设 $(Y_n)$ 为取值于 $[0,\infty)$、增量有界的马氏链，且 $\limsup_nY_n=\infty$ 几乎必然。记 $\mu_1(y)=\mathbb{E}[Y_{n+1}-Y_n\mid Y_n=y]$，$\mu_2(y)=\mathbb{E}[(Y_{n+1}-Y_n)^2\mid Y_n=y]$。设存在 $\varepsilon>0$ 和 $y_0$。
- (i) 若对任意 $y\ge y_0$，$2y\mu_1(y)-\mu_2(y)\ge\varepsilon$，则 $Y_n\to\infty$ 几乎必然（暂留）。
- (ii) 若对任意 $y\ge y_0$，$2y\mu_1(y)+\mu_2(y)\le-\varepsilon$，则回到 $[0,y_0]$ 的时刻期望有限（正常返）。

**定理 B3.8（平稳分布的指数尾界；Bertsimas–Gamarnik–Tsitsiklis）** 设马氏链正常返，平稳分布为 $\pi$，$V\ge 0$，存在常数 $B$、$\varepsilon>0$ 和 $c>0$，使 $V(x)>B$ 时 $\mathbb{E}_xV(X_1)-V(x)\le-\varepsilon$，且 $|V(X_1)-V(X_0)|\le c$ 几乎必然。则对任意整数 $m\ge 0$，
$$\pi\big(\{x:\ V(x)>B+2cm\}\big)\le\Big(\frac{c}{c+\varepsilon}\Big)^{m+1}.$$

**定理 B3.9（MaxWeight 稳定性；Tassiulas–Ephremides）** 设队列向量满足 $Q(n+1)=(Q(n)-s(n))^++A(n)$，到达 $A(n)$ 独立同分布、均值为 $\lambda$、二阶矩有限，服务向量 $s(n)$ 取自有限集 $\mathcal{S}$。记 $\Lambda=\{\lambda:\ \lambda\le s\ \text{对某个}\ s\in\mathrm{conv}(\mathcal{S})\}$。若 $\lambda$ 位于 $\Lambda$ 的内部，则 MaxWeight 策略 $s(n)\in\arg\max_{s\in\mathcal{S}}Q(n)^\top s$ 下的队长马氏链正常返；若 $\lambda\notin\Lambda$，则任何策略下都不正常返。

## B4 各状态与长期平均的偏差（Poisson 方程）

### 核心

**定理 B4.1（Poisson 方程解的存在唯一性）** 设 $P$ 为可数状态空间上不可约、正常返的转移矩阵，平稳分布为 $\pi$，$\pi(|f|)<\infty$，$\bar f=\pi(f)$。固定状态 $z$，记 $\tau_z=\inf\{n\ge 1:\ X_n=z\}$。则
$$h(x)=\mathbb{E}_x\sum_{k=0}^{\tau_z-1}\big(f(X_k)-\bar f\big)$$
有限，且满足 Poisson 方程 $\sum_yP(x,y)h(y)-h(x)=-\big(f(x)-\bar f\big)$。若 $h_1,h_2$ 都是解且 $h_1-h_2$ 有界，则 $h_1-h_2$ 为常数。

**定理 B4.2（基本矩阵）** 设 $P$ 为有限状态空间上不可约的转移矩阵，平稳分布为 $\pi$，$\Pi$ 为每行都等于 $\pi$ 的矩阵，$\mathbf{1}$ 为全 $1$ 向量。则 $I-P+\Pi$ 可逆，且 $h=(I-P+\Pi)^{-1}(f-\bar f\,\mathbf{1})$ 是 Poisson 方程满足 $\pi h=0$ 的解。

**定理 B4.3（Poisson 方程的鞅分解与马氏链中心极限定理）** 设 $h$ 是定理 B4.1 中 Poisson 方程的解，$Ph(x)=\sum_yP(x,y)h(y)$。则
$$\sum_{k=0}^{n-1}\big(f(X_k)-\bar f\big)=M_n+h(X_0)-h(X_n),\qquad M_n=\sum_{k=1}^n\big(h(X_k)-Ph(X_{k-1})\big),$$
其中 $(M_n)$ 为鞅。若 $\pi(h^2)<\infty$，则对任意初始分布（$\Rightarrow$ 表示依分布收敛），
$$\frac{1}{\sqrt{n}}\sum_{k=0}^{n-1}\big(f(X_k)-\bar f\big)\Rightarrow N(0,\sigma^2),\qquad \sigma^2=2\,\pi\big((f-\bar f)h\big)-\pi\big((f-\bar f)^2\big).$$

**定理 B4.4（Glynn–Meyn 定理）** 设 $P$ 不可约，存在 $V\ge 0$、$g\ge 1$、有限集 $C$ 和 $b<\infty$，使 $PV\le V-g+b\,\mathbb{1}_C$，且 $|f|\le g$。则 Poisson 方程存在解 $h$，且存在常数 $c$ 使 $|h|\le c\,(V+1)$。

### 延伸

**定理 B4.5（Gordin 方法）** 设 $(Z_k)_{k\in\mathbb{Z}}$ 为平稳遍历序列，$Z_k$ 是 $\mathcal{F}_k$-可测的，$\mathbb{E}Z_0=0$，$\mathbb{E}Z_0^2<\infty$，且
$$\sum_{k\ge 0}\big(\mathbb{E}\big[\mathbb{E}[Z_k\mid\mathcal{F}_0]^2\big]\big)^{1/2}<\infty.$$
则 $\sigma^2=\mathbb{E}Z_0^2+2\sum_{k\ge 1}\mathbb{E}[Z_0Z_k]$ 收敛，且 $\frac{1}{\sqrt{n}}\sum_{k=1}^n Z_k\Rightarrow N(0,\sigma^2)$。
