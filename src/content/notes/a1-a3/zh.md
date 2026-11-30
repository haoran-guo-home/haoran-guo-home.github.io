---
title: "阶段一：独立和偏离均值多远（A1–A3）"
series: "主线 A：鞅的集中与极限"
order: 1
date: 2026-11-30
---

## A1 偏离均值的概率（Markov、Chebyshev 到 Chernoff）

### 核心

**定理 1.1（Markov 不等式）** 若 $X\ge 0$，则对任意 $t>0$，
$$\mathbb{P}(X\ge t)\le \frac{\mathbb{E}X}{t}.$$

**定理 1.2（Chebyshev 不等式）** 若 $\mathrm{Var}(X)<\infty$，则对任意 $t>0$，
$$\mathbb{P}(|X-\mathbb{E}X|\ge t)\le \frac{\mathrm{Var}(X)}{t^2}.$$

**定理 1.3（Cramér–Chernoff 方法）** 记对数矩母函数 $\psi_X(\lambda)=\log\mathbb{E}e^{\lambda X}$，Cramér 变换 $\psi_X^*(t)=\sup_{\lambda\ge 0}\{\lambda t-\psi_X(\lambda)\}$。则对任意 $t\in\mathbb{R}$，
$$\mathbb{P}(X\ge t)\le e^{-\psi_X^*(t)}.$$
若 $X_1,\dots,X_n$ 独立同分布，$S_n=\sum_{i=1}^n X_i$，则
$$\mathbb{P}(S_n\ge nt)\le e^{-n\psi_{X_1}^*(t)}.$$

**命题 1.4（对数矩母函数与 Cramér 变换）** 设 $\psi_X,\psi_X^*$ 如定理 1.3。
- (i) $\{\lambda:\psi_X(\lambda)<\infty\}$ 是包含 $0$ 的区间，$\psi_X$ 在其上是凸函数，在其内部无穷可微。若 $0$ 在其内部，则 $\psi_X'(0)=\mathbb{E}X$，$\psi_X''(0)=\mathrm{Var}(X)$。
- (ii) 若 $\mathbb{E}|X|<\infty$，则 $\psi_X^*$ 凸、非负、非减。当 $t\le\mathbb{E}X$ 时 $\psi_X^*(t)=0$；当 $t\ge\mathbb{E}X$ 时，
$$\psi_X^*(t)=\sup_{\lambda\in\mathbb{R}}\{\lambda t-\psi_X(\lambda)\}.$$
- (iii) 若 $\lambda>0$ 位于 $\{\lambda:\psi_X(\lambda)<\infty\}$ 的内部且 $\psi_X'(\lambda)=t$，则 $\psi_X^*(t)=\lambda t-\psi_X(\lambda)$。

### 延伸

**定理 1.5（Paley–Zygmund 不等式）** 若 $X\ge 0$，$\mathbb{E}X^2<\infty$，则对任意 $\theta\in[0,1]$，
$$\mathbb{P}(X>\theta\,\mathbb{E}X)\ge (1-\theta)^2\frac{(\mathbb{E}X)^2}{\mathbb{E}X^2}.$$

**定理 1.6（Bertsimas–Popescu 最优矩界）** 设 $I\subseteq\mathbb{R}$ 为有限个区间的并，$\mu_0=1$，向量 $(\mu_0,\mu_1,\dots,\mu_d)$ 位于矩锥内部。则
$$
\sup\big\{\mathbb{P}(X\in I):\ \mathbb{E}X^j=\mu_j,\ j=1,\dots,d\big\}
=\min\Big\{\sum_{j=0}^d y_j\mu_j:\ \sum_{j=0}^d y_jx^j\ge \mathbb{1}\{x\in I\}\ \ \forall x\in\mathbb{R}\Big\},
$$
且右端可化为半定规划。

**定理 1.7（Scarf 分布无关报童；Gallego–Moon）** 设需求 $X\ge 0$ 满足 $\mathbb{E}X=\mu$，$\mathrm{Var}(X)=\sigma^2$；售价 $p$，单位成本 $c$，$0<c<p$；订货量 $q$ 的期望成本为
$$f(q)=\mathbb{E}\big[c(q-X)^++(p-c)(X-q)^+\big].$$
- (i) 对任意 $q$，在均值为 $\mu$、方差为 $\sigma^2$ 的实值分布中，
$$\sup\ \mathbb{E}(X-q)^+=\frac{\sqrt{\sigma^2+(q-\mu)^2}-(q-\mu)}{2},$$
上确界由两点分布达到。
- (ii) 若 $\frac{p-c}{c}>\frac{\sigma^2}{\mu^2}$，则 $\min_q\sup_X f(q)$ 的最优解为
$$q^*=\mu+\frac{\sigma}{2}\left(\sqrt{\frac{p-c}{c}}-\sqrt{\frac{c}{p-c}}\right);$$
否则 $q^*=0$。

## A2 有界变量的集中（Hoeffding 引理与次高斯）

### 核心

**定理 2.1（Hoeffding 引理）** 若 $a\le X\le b$，则对任意 $\lambda\in\mathbb{R}$，
$$\log\mathbb{E}e^{\lambda X}\le \lambda\,\mathbb{E}X+\frac{\lambda^2(b-a)^2}{8}.$$

**定理 2.2（Hoeffding 不等式）** 设 $X_1,\dots,X_n$ 独立，$a_i\le X_i\le b_i$，$S_n=\sum_{i=1}^n X_i$。则对任意 $t>0$，
$$\mathbb{P}(S_n-\mathbb{E}S_n\ge t)\le \exp\left(-\frac{2t^2}{\sum_{i=1}^n(b_i-a_i)^2}\right),$$
$$\mathbb{P}(|S_n-\mathbb{E}S_n|\ge t)\le 2\exp\left(-\frac{2t^2}{\sum_{i=1}^n(b_i-a_i)^2}\right).$$

**定义 2.3（次高斯）** 若 $\mathbb{E}X=0$ 且对任意 $\lambda\in\mathbb{R}$，
$$\mathbb{E}e^{\lambda X}\le e^{\lambda^2\sigma^2/2},$$
称 $X$ 为方差代理 $\sigma^2$ 的次高斯变量。此时 $\mathrm{Var}(X)\le\sigma^2$，且对任意 $t>0$，
$$\mathbb{P}(|X|\ge t)\le 2e^{-t^2/(2\sigma^2)}.$$

**定理 2.4（次高斯的等价刻画）** 存在绝对常数 $C$，使下列各条中任一条以参数 $K>0$ 成立时，其余各条以参数 $CK$ 成立（第 (iv) 条另需 $\mathbb{E}X=0$）：
- (i) 对任意 $t\ge 0$，$\mathbb{P}(|X|\ge t)\le 2e^{-t^2/K^2}$；
- (ii) 对任意 $p\ge 1$，$(\mathbb{E}|X|^p)^{1/p}\le K\sqrt{p}$；
- (iii) $\mathbb{E}e^{X^2/K^2}\le 2$；
- (iv) 对任意 $\lambda\in\mathbb{R}$，$\mathbb{E}e^{\lambda X}\le e^{K^2\lambda^2}$。

记 $\|X\|_{\psi_2}=\inf\{K>0:\ \mathbb{E}e^{X^2/K^2}\le 2\}$。

**定理 2.5（独立次高斯之和）** 设 $X_1,\dots,X_n$ 独立，$X_i$ 为方差代理 $\sigma_i^2$ 的次高斯变量，$S_n=\sum_{i=1}^n X_i$。则 $S_n$ 为方差代理 $\sum_{i=1}^n\sigma_i^2$ 的次高斯变量，从而
$$\mathbb{P}(|S_n|\ge t)\le 2\exp\left(-\frac{t^2}{2\sum_{i=1}^n\sigma_i^2}\right).$$
以范数表示：若 $X_1,\dots,X_n$ 独立且 $\mathbb{E}X_i=0$，则
$$\|S_n\|_{\psi_2}^2\le C\sum_{i=1}^n\|X_i\|_{\psi_2}^2,$$
其中 $C$ 为绝对常数。

### 延伸

**定理 2.6（Khintchine 不等式）** 设 $X_1,\dots,X_n$ 独立，$\mathbb{P}(X_i=1)=\mathbb{P}(X_i=-1)=\frac12$，$w_1,\dots,w_n\in\mathbb{R}$。对任意 $p\in(0,\infty)$，存在只依赖于 $p$ 的常数 $C_p$，使
$$C_p^{-1}\Big(\sum_{i=1}^n w_i^2\Big)^{1/2}\le \Big(\mathbb{E}\Big|\sum_{i=1}^n w_iX_i\Big|^p\Big)^{1/p}\le C_p\Big(\sum_{i=1}^n w_i^2\Big)^{1/2}.$$
当 $p\ge 2$ 时，左端常数可取 $1$，右端常数可取 $C\sqrt{p}$，$C$ 为绝对常数。

**定理 2.7（Pinsker 不等式）** 对同一空间上的概率测度 $P,Q$，
$$\sup_A|P(A)-Q(A)|\le \sqrt{\tfrac12\,\mathrm{KL}(P\,\|\,Q)},\qquad \mathrm{KL}(P\,\|\,Q)=\mathbb{E}_P\log\frac{dP}{dQ}.$$

**定理 2.8（UCB 遗憾界；Auer–Cesa-Bianchi–Fischer）** 设有 $m$ 个臂，臂 $k$ 的报酬独立同分布、取值于 $[0,1]$、均值为 $\mu_k$；记 $\mu^*=\max_k\mu_k$，$\Delta_k=\mu^*-\mu_k$。记 $N_k(s)$ 和 $\hat\mu_k(s)$ 为前 $s$ 轮中臂 $k$ 的被选次数和样本均值。UCB1 先将每个臂各选一次，之后在第 $s$ 轮选择
$$\arg\max_k\left\{\hat\mu_k(s-1)+\sqrt{\frac{2\log s}{N_k(s-1)}}\right\}.$$
则对任意 $n$，
$$\sum_{k=1}^m\Delta_k\,\mathbb{E}N_k(n)\le \sum_{k:\Delta_k>0}\frac{8\log n}{\Delta_k}+\Big(1+\frac{\pi^2}{3}\Big)\sum_{k=1}^m\Delta_k.$$

**定理 2.9（数据驱动库存的样本复杂度；Levi–Roundy–Shmoys）** 设需求 $X$ 的分布未知；售价 $p$，单位成本 $c$，$0<c<p$；订货量 $q$ 的期望成本为
$$f(q)=\mathbb{E}\big[c(q-X)^++(p-c)(X-q)^+\big].$$
设 $X_1,\dots,X_n$ 为 $X$ 的独立同分布样本，$\hat q$ 为样本均值近似问题
$$\min_q\ \frac1n\sum_{i=1}^n\big[c(q-X_i)^++(p-c)(X_i-q)^+\big]$$
的解。存在绝对常数 $C$，使对任意 $\varepsilon\in(0,1]$ 和 $\delta\in(0,1)$，若
$$n\ge \frac{C\,p^2}{\varepsilon^2\min\{c,\,p-c\}^2}\log\frac{2}{\delta},$$
则以至少 $1-\delta$ 的概率，$f(\hat q)\le (1+\varepsilon)\min_q f(q)$。

## A3 方差较小时的集中（Bernstein 与次指数）

### 核心

**定理 3.1（Bernstein 不等式）** 设 $X_1,\dots,X_n$ 独立，$\mathbb{E}X_i=0$，$X_i\le b$，$S_n=\sum_{i=1}^n X_i$，$v=\sum_{i=1}^n\mathbb{E}X_i^2$。则对任意 $t>0$，
$$\mathbb{P}(S_n\ge t)\le \exp\left(-\frac{t^2}{2(v+bt/3)}\right).$$

**定理 3.2（Bennett 不等式）** 在定理 3.1 的条件下，对任意 $t>0$，
$$\mathbb{P}(S_n\ge t)\le \exp\left(-\frac{v}{b^2}\,h\Big(\frac{bt}{v}\Big)\right),\qquad h(u)=(1+u)\log(1+u)-u.$$

**定理 3.3（次指数的等价刻画）** 存在绝对常数 $C$，使下列各条中任一条以参数 $K>0$ 成立时，其余各条以参数 $CK$ 成立（第 (iv) 条另需 $\mathbb{E}X=0$）：
- (i) 对任意 $t\ge 0$，$\mathbb{P}(|X|\ge t)\le 2e^{-t/K}$；
- (ii) 对任意 $p\ge 1$，$(\mathbb{E}|X|^p)^{1/p}\le Kp$；
- (iii) $\mathbb{E}e^{|X|/K}\le 2$；
- (iv) 对任意 $|\lambda|\le 1/K$，$\mathbb{E}e^{\lambda X}\le e^{K^2\lambda^2}$。

记 $\|X\|_{\psi_1}=\inf\{K>0:\ \mathbb{E}e^{|X|/K}\le 2\}$。

**定理 3.4（次指数和的 Bernstein 不等式）** 设 $X_1,\dots,X_n$ 独立，$\mathbb{E}X_i=0$，$\|X_i\|_{\psi_1}<\infty$，$S_n=\sum_{i=1}^n X_i$。则存在绝对常数 $C$，使对任意 $t\ge 0$，
$$\mathbb{P}(|S_n|\ge t)\le 2\exp\left(-\frac1C\min\left\{\frac{t^2}{\sum_{i=1}^n\|X_i\|_{\psi_1}^2},\ \frac{t}{\max_i\|X_i\|_{\psi_1}}\right\}\right).$$

**命题 3.5（次高斯与次指数的关系）** 记 $\|X\|_{\psi_2}=\inf\{K>0:\ \mathbb{E}e^{X^2/K^2}\le 2\}$。对实值随机变量 $X,Y$，
$$\|X^2\|_{\psi_1}=\|X\|_{\psi_2}^2,\qquad \|XY\|_{\psi_1}\le \|X\|_{\psi_2}\|Y\|_{\psi_2},\qquad \|X-\mathbb{E}X\|_{\psi_1}\le C\|X\|_{\psi_1},$$
其中 $C$ 为绝对常数。

### 延伸

**定理 3.6（Hanson–Wright 不等式）** 设 $X=(X_1,\dots,X_n)^\top$，$X_1,\dots,X_n$ 独立，$\mathbb{E}X_i=0$，$\|X_i\|_{\psi_2}\le K$；$A\in\mathbb{R}^{n\times n}$，$\|A\|_F$ 为其 Frobenius 范数，$\|A\|$ 为其算子范数。则存在绝对常数 $C$，使对任意 $t\ge 0$，
$$\mathbb{P}\big(|X^\top AX-\mathbb{E}X^\top AX|\ge t\big)\le 2\exp\left(-\frac1C\min\left\{\frac{t^2}{K^4\|A\|_F^2},\ \frac{t}{K^2\|A\|}\right\}\right).$$
