---
title: "What Is a Martingale?"
series: "Martingales & Concentration"
order: 1
date: 2026-11-20
summary: "A fair game, formally: definitions, examples, and why martingales show up in proofs."
draft: true
---

A martingale is the mathematical version of a fair game: given everything we know so far, the expected next value equals the current value.

## Definition

Let $(\mathcal{F}_t)_{t \ge 0}$ be a filtration. A sequence $(M_t)_{t \ge 0}$ is a **martingale** with respect to $(\mathcal{F}_t)$ if $M_t$ is $\mathcal{F}_t$-measurable, $\mathbb{E}|M_t| < \infty$, and

$$
\mathbb{E}[M_{t+1} \mid \mathcal{F}_t] = M_t \quad \text{for all } t \ge 0.
$$

> **Example 1 (Random walk).** Let $X_1, X_2, \dots$ be i.i.d. with $\mathbb{E}[X_i] = 0$, and set $S_t = \sum_{i=1}^t X_i$. Then $S_t$ is a martingale with respect to $\mathcal{F}_t = \sigma(X_1, \dots, X_t)$.

## Why it is useful

Martingales let us control sums of *dependent* terms. In many operations problems, the error of a policy at time $t$ depends on the whole history, so independence fails. If we can write the error as a sum of martingale differences $D_t = M_t - M_{t-1}$, tools such as the Azuma–Hoeffding inequality still apply.

> **Proposition 1.** If $(M_t)$ is a martingale, then $\mathbb{E}[M_t] = \mathbb{E}[M_0]$ for every $t$.
>
> *Proof.* Take expectations of both sides of the defining identity and use the tower property. $\square$

## Takeaways

- A martingale has no predictable drift.
- Martingale differences are uncorrelated, even when they are not independent.
- The next note uses this structure to bound how far $M_t$ can wander.
