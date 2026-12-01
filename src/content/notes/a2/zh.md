---
title: "A2 有界变量的集中（Hoeffding 引理与次高斯）"
series: "阶段一：独立和偏离均值多远（A1–A3）"
seriesOrder: 1
order: 2
date: 2026-11-30
---

## 核心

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

## 延伸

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
