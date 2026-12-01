---
title: "B3 稳定性的漂移判据（Foster–Lyapunov 判据）"
series: "阶段一：没有决策时，过程的长期行为（B1–B4）"
seriesOrder: 6
order: 3
date: 2026-11-30
---

## 核心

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

## 延伸

**定理 B3.6（几何遍历定理；Meyn–Tweedie）** 设 $P$ 不可约、非周期，存在 $V\ge 1$、有限集 $C$、$\beta\in(0,1)$ 和 $b<\infty$，使 $PV\le\beta V+b\,\mathbb{1}_C$。则存在 $R<\infty$ 和 $r\in(0,1)$，使对任意 $x$ 和 $n$，
$$\sum_y|P^n(x,y)-\pi(y)|\,V(y)\le R\,V(x)\,r^n.$$

**定理 B3.7（Lamperti 问题）** 设 $(Y_n)$ 为取值于 $[0,\infty)$、增量有界的马氏链，且 $\limsup_nY_n=\infty$ 几乎必然。记 $\mu_1(y)=\mathbb{E}[Y_{n+1}-Y_n\mid Y_n=y]$，$\mu_2(y)=\mathbb{E}[(Y_{n+1}-Y_n)^2\mid Y_n=y]$。设存在 $\varepsilon>0$ 和 $y_0$。
- (i) 若对任意 $y\ge y_0$，$2y\mu_1(y)-\mu_2(y)\ge\varepsilon$，则 $Y_n\to\infty$ 几乎必然（暂留）。
- (ii) 若对任意 $y\ge y_0$，$2y\mu_1(y)+\mu_2(y)\le-\varepsilon$，则回到 $[0,y_0]$ 的时刻期望有限（正常返）。

**定理 B3.8（平稳分布的指数尾界；Bertsimas–Gamarnik–Tsitsiklis）** 设马氏链正常返，平稳分布为 $\pi$，$V\ge 0$，存在常数 $B$、$\varepsilon>0$ 和 $c>0$，使 $V(x)>B$ 时 $\mathbb{E}_xV(X_1)-V(x)\le-\varepsilon$，且 $|V(X_1)-V(X_0)|\le c$ 几乎必然。则对任意整数 $m\ge 0$，
$$\pi\big(\{x:\ V(x)>B+2cm\}\big)\le\Big(\frac{c}{c+\varepsilon}\Big)^{m+1}.$$

**定理 B3.9（MaxWeight 稳定性；Tassiulas–Ephremides）** 设队列向量满足 $Q(n+1)=(Q(n)-s(n))^++A(n)$，到达 $A(n)$ 独立同分布、均值为 $\lambda$、二阶矩有限，服务向量 $s(n)$ 取自有限集 $\mathcal{S}$。记 $\Lambda=\{\lambda:\ \lambda\le s\ \text{对某个}\ s\in\mathrm{conv}(\mathcal{S})\}$。若 $\lambda$ 位于 $\Lambda$ 的内部，则 MaxWeight 策略 $s(n)\in\arg\max_{s\in\mathcal{S}}Q(n)^\top s$ 下的队长马氏链正常返；若 $\lambda\notin\Lambda$，则任何策略下都不正常返。
