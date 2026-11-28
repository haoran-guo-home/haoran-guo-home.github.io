---
title: "The Azuma–Hoeffding Inequality"
series: "Martingales & Concentration"
order: 2
date: 2026-11-24
summary: "Bounded martingale differences imply Gaussian-type tails."
draft: true
---

If each step of a martingale is bounded, the martingale concentrates around its starting point at the same rate as a sum of independent bounded variables.

> **Theorem 1 (Azuma–Hoeffding).** Let $(M_t)$ be a martingale with $|M_t - M_{t-1}| \le c_t$ almost surely. Then for any $\lambda > 0$,
> $$
> \mathbb{P}\big(|M_T - M_0| \ge \lambda\big) \le 2 \exp\!\left(-\frac{\lambda^2}{2\sum_{t=1}^T c_t^2}\right).
> $$

## Proof sketch

Bound the conditional moment generating function of each difference by Hoeffding's lemma, $\mathbb{E}[e^{s D_t} \mid \mathcal{F}_{t-1}] \le e^{s^2 c_t^2 / 2}$, chain the bounds with the tower property, and optimize over $s$ in the Chernoff bound.
