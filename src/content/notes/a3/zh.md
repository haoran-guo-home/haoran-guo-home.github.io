---
title: "A3 方差较小时的集中（Bernstein 与次指数）"
series: "阶段一：独立和偏离均值多远（A1–A3）"
seriesOrder: 1
order: 3
date: 2026-11-30
---

## 核心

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

## 延伸

**定理 3.6（Hanson–Wright 不等式）** 设 $X=(X_1,\dots,X_n)^\top$，$X_1,\dots,X_n$ 独立，$\mathbb{E}X_i=0$，$\|X_i\|_{\psi_2}\le K$；$A\in\mathbb{R}^{n\times n}$，$\|A\|_F$ 为其 Frobenius 范数，$\|A\|$ 为其算子范数。则存在绝对常数 $C$，使对任意 $t\ge 0$，
$$\mathbb{P}\big(|X^\top AX-\mathbb{E}X^\top AX|\ge t\big)\le 2\exp\left(-\frac1C\min\left\{\frac{t^2}{K^4\|A\|_F^2},\ \frac{t}{K^2\|A\|}\right\}\right).$$
