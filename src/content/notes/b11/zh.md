---
title: "B11 大系统的确定性近似（均值场极限，Kurtz 定理）"
series: "阶段四：大系统中松弛何时是紧的（B11–B14）"
seriesOrder: 9
order: 1
date: 2026-11-30
---

## 核心

**定理 B11.1（Kurtz 定理）** 设 $L\subseteq\mathbb{R}^d$ 为有限的跳跃向量集合，连续时间马氏链 $X^N$ 在状态 $x$ 处以速率 $Nq_\ell(x)$ 跳到 $x+\ell/N$，$q_\ell$ 有界，且漂移 $F(x)=\sum_{\ell\in L}\ell\,q_\ell(x)$ 是 Lipschitz 的。若 $X^N(0)\to x_0$ 依概率成立，$x(t)$ 为 $\dot x=F(x)$、$x(0)=x_0$ 的解，则对任意 $T>0$，
$$\sup_{0\le t\le T}|X^N(t)-x(t)|\to 0\quad\text{依概率}.$$

**引理 B11.2（Grönwall 不等式）** 设 $u$ 在 $[0,T]$ 上有界可测，$a,L\ge 0$，且 $u(t)\le a+L\int_0^tu(s)\,ds$。则 $u(t)\le a\,e^{Lt}$。

**定理 B11.3（Picard–Lindelöf 定理）** 若 $F$ 是 Lipschitz 的，则对任意 $x_0$，$\dot x=F(x)$、$x(0)=x_0$ 在 $[0,\infty)$ 上有唯一解。

**命题 B11.4（鞅部分的极大不等式控制）** 在定理 B11.1 的设定下，$X^N(t)=X^N(0)+\int_0^tF(X^N(s))\,ds+M^N(t)$，其中 $M^N$ 为鞅，且
$$\mathbb{E}\sup_{0\le t\le T}|M^N(t)|^2\le \frac{4T}{N}\sup_x\sum_{\ell\in L}|\ell|^2q_\ell(x).$$

## 延伸

**定理 B11.5（鞅问题方法；Ethier–Kurtz）** 设马氏过程 $X^N$ 的生成元为 $\mathcal{A}_N$。称 $X$ 为算子 $\mathcal{A}$ 的鞅问题的解，若对函数类 $\mathcal{C}$ 中的任意 $\varphi$，$\varphi(X(t))-\int_0^t\mathcal{A}\varphi(X(s))\,ds$ 是鞅。若 $\{X^N\}$ 胎紧，对任意 $\varphi\in\mathcal{C}$，$\sup_x|\mathcal{A}_N\varphi(x)-\mathcal{A}\varphi(x)|\to 0$，$X^N(0)$ 依分布收敛，且 $\mathcal{A}$ 的鞅问题的解唯一，则 $X^N$ 依分布收敛到该解。

**定理 B11.6（离散时间均值场模型；Benaïm–Le Boudec）** 设 $X^N_k$ 为离散时间马氏链，$\epsilon_N\to 0$，且
$$\mathbb{E}[X^N_{k+1}-X^N_k\mid X^N_k=x]=\epsilon_NF(x)+o(\epsilon_N),\qquad \mathbb{E}\big[|X^N_{k+1}-X^N_k|^2\mid X^N_k\big]=O(\epsilon_N^2),$$
其中 $o(\cdot),O(\cdot)$ 关于 $x$ 一致，$F$ 是 Lipschitz 的。若 $X^N_0\to x_0$，则对任意 $T>0$，$\sup_{0\le t\le T}\big|X^N_{\lfloor t/\epsilon_N\rfloor}-x(t)\big|\to 0$ 依概率成立。

**定理 B11.7（混沌传播；Sznitman）** 设 $(Z^N_1,\dots,Z^N_N)$ 可交换，$\mu$ 为概率测度。则 $\frac1N\sum_{i=1}^N\delta_{Z^N_i}$ 依分布收敛到 $\mu$，当且仅当对任意固定的 $k$，$(Z^N_1,\dots,Z^N_k)$ 的分布弱收敛到 $\mu^{\otimes k}$。

**定理 B11.8（不连续漂移下的微分包含；Gast–Gaujal）** 在定理 B11.1 的设定下，若 $F$ 有界但不连续，则 $X^N$ 的极限点几乎必然是微分包含
$$\dot x\in\bigcap_{\delta>0}\overline{\mathrm{conv}}\,F\big(\{y:\ |y-x|<\delta\}\big)$$
的解，其中 $\overline{\mathrm{conv}}$ 表示闭凸包。
