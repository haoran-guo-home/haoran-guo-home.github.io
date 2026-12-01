---
title: "B2 长期平均与平稳分布（马氏链遍历理论与更新理论）"
series: "阶段一：没有决策时，过程的长期行为（B1–B4）"
seriesOrder: 6
order: 2
date: 2026-11-30
---

## 核心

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

## 延伸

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
