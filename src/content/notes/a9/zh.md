---
title: "A9 依赖增量之和的集中（Azuma–Hoeffding 与 Freedman 不等式）"
series: "阶段四：鞅的集中（A9–A11）"
seriesOrder: 4
order: 1
date: 2026-11-30
---

## 核心

**引理 9.1（条件 Hoeffding 引理）** 设 $\mathcal{G}$ 为子 σ-代数，$\mathbb{E}[X\mid\mathcal{G}]=0$，$a\le X\le b$，其中 $a,b$ 是 $\mathcal{G}$-可测的。则对任意 $\lambda\in\mathbb{R}$，
$$\mathbb{E}\big[e^{\lambda X}\mid\mathcal{G}\big]\le e^{\lambda^2(b-a)^2/8}.$$

**命题 9.2（指数上鞅构造）** 设 $(M_n)_{n\ge 0}$ 为关于滤子 $(\mathcal{F}_n)_{n\ge 0}$ 的鞅，$M_0=0$，$\lambda\in\mathbb{R}$。若对任意 $k\ge 1$，
$$\log\mathbb{E}\big[e^{\lambda(M_k-M_{k-1})}\mid\mathcal{F}_{k-1}\big]\le \psi_k(\lambda),$$
其中 $\psi_k(\lambda)$ 是 $\mathcal{F}_{k-1}$-可测的，则 $\big(\exp\big(\lambda M_n-\sum_{k=1}^n\psi_k(\lambda)\big)\big)_{n\ge 0}$ 是初值为 $1$ 的非负上鞅。

**定理 9.3（Azuma–Hoeffding 不等式）** 设 $(M_n)_{n\ge 0}$ 为鞅，$M_0=0$，且 $|M_k-M_{k-1}|\le c_k$，$c_k$ 为常数。则对任意 $t>0$，
$$\mathbb{P}(M_n\ge t)\le \exp\left(-\frac{t^2}{2\sum_{k=1}^n c_k^2}\right),\qquad \mathbb{P}(|M_n|\ge t)\le 2\exp\left(-\frac{t^2}{2\sum_{k=1}^n c_k^2}\right).$$

**定理 9.4（Freedman 不等式）** 设 $(M_n)_{n\ge 0}$ 为关于滤子 $(\mathcal{F}_n)_{n\ge 0}$ 的鞅，$M_0=0$，且 $M_k-M_{k-1}\le b$，$b>0$ 为常数。记 $\langle M\rangle_n=\sum_{k=1}^n\mathbb{E}\big[(M_k-M_{k-1})^2\mid\mathcal{F}_{k-1}\big]$。则对任意 $t>0$ 和 $v>0$，
$$\mathbb{P}\big(\exists n:\ M_n\ge t,\ \langle M\rangle_n\le v\big)\le \exp\left(-\frac{t^2}{2(v+bt/3)}\right).$$

**推论 9.5（鞅 Bernstein 不等式）** 在定理 9.4 的条件下，若 $\langle M\rangle_n\le v$ 几乎必然成立，$v$ 为常数，则对任意 $t>0$，
$$\mathbb{P}(M_n\ge t)\le \exp\left(-\frac{t^2}{2(v+bt/3)}\right).$$

## 延伸

**定理 9.6（Rosenthal 不等式）** 设 $(M_n)$ 与 $\langle M\rangle_n$ 如定理 9.4（不需要增量上界）。对任意 $p\ge 2$，存在只依赖于 $p$ 的常数 $C_p$，使
$$\mathbb{E}|M_n|^p\le C_p\Big(\mathbb{E}\big[\langle M\rangle_n^{p/2}\big]+\sum_{k=1}^n\mathbb{E}|M_k-M_{k-1}|^p\Big).$$
