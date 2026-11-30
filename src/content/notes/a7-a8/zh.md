---
title: "阶段三：从一个时刻到整条路径（A7–A8）"
series: "主线 A：鞅的集中与极限"
order: 3
date: 2026-11-30
---

## A7 整条路径的最大偏离（极大不等式）

### 核心

**定理 7.1（Doob 极大不等式）** 设 $(X_n)_{n\ge 0}$ 为关于滤子 $(\mathcal{F}_n)_{n\ge 0}$ 的下鞅。则对任意 $t>0$，
$$t\,\mathbb{P}\Big(\max_{0\le k\le n}X_k\ge t\Big)\le \mathbb{E}X_n^+.$$

**定理 7.2（Doob $L^p$ 不等式）** 设 $(X_n)_{n\ge 0}$ 为鞅，$p>1$。则
$$\Big(\mathbb{E}\max_{0\le k\le n}|X_k|^p\Big)^{1/p}\le \frac{p}{p-1}\big(\mathbb{E}|X_n|^p\big)^{1/p}.$$

**定理 7.3（Ville 不等式）** 设 $(X_n)_{n\ge 0}$ 为非负上鞅。则对任意 $t>0$，
$$\mathbb{P}\Big(\sup_{n\ge 0}X_n\ge t\Big)\le \frac{\mathbb{E}X_0}{t}.$$

**定理 7.4（Kolmogorov 极大不等式）** 设 $X_1,\dots,X_n$ 独立，$\mathbb{E}X_i=0$，$\mathbb{E}X_i^2<\infty$，$S_k=\sum_{i=1}^k X_i$。则对任意 $t>0$，
$$\mathbb{P}\Big(\max_{1\le k\le n}|S_k|\ge t\Big)\le \frac{\mathbb{E}S_n^2}{t^2}.$$

### 延伸

**定理 7.5（Doob $L\log L$ 不等式）** 设 $(X_n)_{n\ge 0}$ 为下鞅，$\log^+x=\max\{\log x,0\}$。则
$$\mathbb{E}\Big[\max_{0\le k\le n}X_k^+\Big]\le \frac{e}{e-1}\Big(1+\mathbb{E}\big[X_n^+\log^+X_n^+\big]\Big).$$

**定理 7.6（Lévy 不等式）** 设 $X_1,\dots,X_n$ 独立，且每个 $X_i$ 与 $-X_i$ 同分布，$S_k=\sum_{i=1}^k X_i$。则对任意 $t>0$，
$$\mathbb{P}\Big(\max_{1\le k\le n}S_k\ge t\Big)\le 2\,\mathbb{P}(S_n\ge t).$$

**定理 7.7（Burkholder–Davis–Gundy 不等式）** 设 $(M_n)_{n\ge 0}$ 为鞅，$M_0=0$，记 $[M]_n=\sum_{k=1}^n(M_k-M_{k-1})^2$。对任意 $p\ge 1$，存在只依赖于 $p$ 的常数 $C_p$，使
$$C_p^{-1}\,\mathbb{E}\big[[M]_n^{p/2}\big]\le \mathbb{E}\Big[\max_{0\le k\le n}|M_k|^p\Big]\le C_p\,\mathbb{E}\big[[M]_n^{p/2}\big].$$

## A8 长期平均的收敛（鞅收敛定理与鞅强大数律）

### 核心

**定理 8.1（Doob 上穿不等式）** 设 $(X_n)_{n\ge 0}$ 为下鞅，$a<b$。记 $U_n$ 为 $X_0,\dots,X_n$ 从不超过 $a$ 到不小于 $b$ 的上穿次数。则
$$(b-a)\,\mathbb{E}U_n\le \mathbb{E}(X_n-a)^+-\mathbb{E}(X_0-a)^+.$$

**定理 8.2（Doob 鞅收敛定理）** 设 $(X_n)_{n\ge 0}$ 为鞅、上鞅或下鞅，且 $\sup_n\mathbb{E}|X_n|<\infty$。则存在可积的 $X_\infty$，使 $X_n\to X_\infty$ 几乎必然成立。

**定理 8.3（一致可积鞅的 $L^1$ 收敛与闭包）** 设 $(X_n)_{n\ge 0}$ 为关于滤子 $(\mathcal{F}_n)_{n\ge 0}$ 的鞅，且一致可积，即 $\lim_{K\to\infty}\sup_n\mathbb{E}\big[|X_n|\,\mathbb{1}\{|X_n|>K\}\big]=0$。则 $X_n$ 几乎必然且在 $L^1$ 中收敛到某个 $X_\infty$，且 $X_n=\mathbb{E}[X_\infty\mid\mathcal{F}_n]$。反之，对任意可积的 $X$，$\big(\mathbb{E}[X\mid\mathcal{F}_n]\big)$ 是一致可积鞅。

**定理 8.4（平方可积鞅的收敛）** 设 $(M_n)_{n\ge 0}$ 为关于滤子 $(\mathcal{F}_n)_{n\ge 0}$ 的鞅，且每个 $\mathbb{E}M_n^2<\infty$。记
$$\langle M\rangle_n=\sum_{k=1}^n\mathbb{E}\big[(M_k-M_{k-1})^2\mid\mathcal{F}_{k-1}\big],\qquad \langle M\rangle_\infty=\lim_{n\to\infty}\langle M\rangle_n.$$
则在事件 $\{\langle M\rangle_\infty<\infty\}$ 上，$M_n$ 几乎必然收敛到有限的极限。

**引理 8.5（Kronecker 引理）** 设 $0<b_n\uparrow\infty$，$x_n\in\mathbb{R}$。若 $\sum_{n\ge 1}x_n/b_n$ 收敛，则
$$\frac{1}{b_n}\sum_{k=1}^n x_k\to 0.$$

**定理 8.6（鞅强大数律）** 设 $(M_n)$ 与 $\langle M\rangle$ 如定理 8.4。则在事件 $\{\langle M\rangle_\infty=\infty\}$ 上，
$$\frac{M_n}{\langle M\rangle_n}\to 0\quad\text{几乎必然}.$$

### 延伸

**定理 8.7（Lévy 向上定理与 0-1 律）** 设 $X$ 可积，$\mathcal{F}_\infty=\sigma\big(\bigcup_n\mathcal{F}_n\big)$。则
$$\mathbb{E}[X\mid\mathcal{F}_n]\to\mathbb{E}[X\mid\mathcal{F}_\infty]$$
几乎必然且在 $L^1$ 中成立。特别地，对任意 $G\in\mathcal{F}_\infty$，$\mathbb{E}[\mathbb{1}_G\mid\mathcal{F}_n]\to\mathbb{1}_G$ 几乎必然成立。

**定理 8.8（反向鞅收敛定理）** 设 $\mathcal{G}_0\supseteq\mathcal{G}_1\supseteq\cdots$ 为递减的 σ-代数列，$X$ 可积。则
$$\mathbb{E}[X\mid\mathcal{G}_n]\to\mathbb{E}\Big[X\ \Big|\ \bigcap_{n}\mathcal{G}_n\Big]$$
几乎必然且在 $L^1$ 中成立。

**定理 8.9（条件 Borel–Cantelli 引理）** 设对任意 $n\ge 1$，$G_n\in\mathcal{F}_n$。则几乎必然地，
$$\{G_n\ \text{发生无穷多次}\}=\Big\{\sum_{n\ge 1}\mathbb{E}[\mathbb{1}_{G_n}\mid\mathcal{F}_{n-1}]=\infty\Big\}.$$

**定理 8.10（Kolmogorov 三级数定理）** 设 $X_1,X_2,\dots$ 独立，$K>0$。则 $\sum_{n\ge 1}X_n$ 几乎必然收敛，当且仅当以下三个级数都收敛：
$$\sum_{n\ge 1}\mathbb{P}(|X_n|>K),\qquad \sum_{n\ge 1}\mathbb{E}\big[X_n\mathbb{1}\{|X_n|\le K\}\big],\qquad \sum_{n\ge 1}\mathrm{Var}\big(X_n\mathbb{1}\{|X_n|\le K\}\big).$$

**定理 8.11（Riesz 分解）** 设 $(X_n)_{n\ge 0}$ 为上鞅，且 $\inf_n\mathbb{E}X_n>-\infty$。则 $X_n$ 可以唯一地分解为 $X_n=Y_n+Z_n$，其中 $(Y_n)$ 为鞅，$(Z_n)$ 为非负上鞅且 $\mathbb{E}Z_n\to 0$。

**定理 8.12（Robbins–Siegmund 定理）** 设 $X_n,\alpha_n,\beta_n,\gamma_n$ 非负且是 $\mathcal{F}_n$-可测的，满足
$$\mathbb{E}[X_{n+1}\mid\mathcal{F}_n]\le (1+\alpha_n)X_n+\beta_n-\gamma_n.$$
则在事件 $\big\{\sum_n\alpha_n<\infty,\ \sum_n\beta_n<\infty\big\}$ 上，$X_n$ 几乎必然收敛到有限的极限，且 $\sum_n\gamma_n<\infty$。

**定理 8.13（Robbins–Monro 随机逼近）** 设 $h:\mathbb{R}\to\mathbb{R}$ 连续，对任意 $\theta\neq\theta^*$，$(\theta-\theta^*)h(\theta)>0$，且 $|h(\theta)|\le K(1+|\theta|)$。迭代
$$\theta_{n+1}=\theta_n-\eta_n\big(h(\theta_n)+\varepsilon_{n+1}\big),$$
其中步长 $\eta_n>0$ 满足 $\sum_n\eta_n=\infty$，$\sum_n\eta_n^2<\infty$；$(\varepsilon_n)$ 适应，且 $\mathbb{E}[\varepsilon_{n+1}\mid\mathcal{F}_n]=0$，$\mathbb{E}[\varepsilon_{n+1}^2\mid\mathcal{F}_n]\le K$。则 $\theta_n\to\theta^*$ 几乎必然成立。
