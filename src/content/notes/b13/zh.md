---
title: "B13 与最优的差距（最优性间隙的阶）"
series: "阶段四：大系统中松弛何时是紧的（B11–B14）"
seriesOrder: 9
order: 3
date: 2026-11-30
---

## 核心

**定理 B13.1（Kurtz 定理的收敛速率）** 在定理 B11.1 的设定下，设 $F$ 是 $L$-Lipschitz 的。则对任意 $T>0$，存在与 $N$ 无关的常数 $C_T$，使
$$\mathbb{E}\sup_{0\le t\le T}|X^N(t)-x(t)|\le \Big(\mathbb{E}|X^N(0)-x_0|+\frac{C_T}{\sqrt{N}}\Big)e^{LT}.$$

**定理 B13.2（Hoffman 界）** 设 $A$ 为矩阵。则存在只依赖于 $A$ 的常数 $c_A$，使对任意 $b$ 和 $y$，只要 $\{y':\ Ay'\le b\}$ 非空，就有
$$\mathrm{dist}\big(y,\{y':\ Ay'\le b\}\big)\le c_A\,\big|(Ay-b)^+\big|.$$

**定理 B13.3（指数渐近最优；Gast–Gaujal–Yan）** 在定理 B12.7 的设定下，设 LP 优先级策略下的流体 ODE 有全局指数稳定的平衡点。则 $g^{\mathrm{LP}}-g^N=O(1/\sqrt{N})$；若流体 LP 还非退化（存在状态 $x$ 使 $\nu^*(x,0)>0$ 且 $\nu^*(x,1)>0$），则存在 $c>0$ 使 $g^{\mathrm{LP}}-g^N=O(e^{-cN})$。

## 延伸

**定理 B13.4（Freidlin–Wentzell 理论）** 设 $dX^\epsilon=F(X^\epsilon)\,dt+\sqrt{\epsilon}\,dB$，$X^\epsilon(0)=x$，$F$ 是 Lipschitz 的，$B$ 为标准布朗运动。则当 $\epsilon\to 0$ 时，$X^\epsilon$ 在 $C[0,T]$ 中以 $\epsilon$ 为尺度满足大偏差原理，速率函数为
$$I(\phi)=\frac12\int_0^T\big|\dot\phi(t)-F(\phi(t))\big|^2\,dt$$
（$\phi$ 绝对连续且 $\phi(0)=x$，否则 $I(\phi)=\infty$）。

**定理 B13.5（有限期 restless bandit；Zayas-Cabán–Jasin–Wang；Brown–Smith）** 对有限期 restless bandit，记每臂的流体 LP 上界为 $v^{\mathrm{LP}}$。则存在策略，其每臂的期望总报酬 $v^N$ 满足 $v^{\mathrm{LP}}-v^N=O(1/\sqrt{N})$。

**定理 B13.6（Beating the CLT；Zhang–Frazier）** 在定理 B13.5 的设定下，若流体 LP 非退化，则存在策略使 $v^{\mathrm{LP}}-v^N=O(1/N)$。

**定理 B13.7（网络收益管理的重解结果；Jasin–Kumar；Bumpensanti–Wang；Vera–Banerjee）** 设网络收益管理问题的容量与需求都按 $k$ 同比放大。非退化时，周期性重解确定性 LP 的策略相对 LP 上界的期望收益损失为 $O(1)$（Jasin–Kumar）；适当选择重解时刻，不需要非退化也能达到 $O(1)$（Bumpensanti–Wang）。基于补偿耦合的策略相对事后最优收益的期望遗憾为 $O(1)$（Vera–Banerjee）。

**定理 B13.8（均值场近似误差的 Stein 方法；Ying；Gast）** 在定理 B12.4 的设定下，设 $F$ 二阶连续可微，$DF(x^*)$ 的特征值实部都为负。则 $\mathbb{E}_{\Pi^N}|X^N-x^*|^2=O(1/N)$（Ying）；对任意二阶连续可微的 $\varphi$，$\mathbb{E}_{\Pi^N}\varphi(X^N)-\varphi(x^*)=O(1/N)$（Gast）。
