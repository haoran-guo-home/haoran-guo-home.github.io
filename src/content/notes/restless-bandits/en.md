---
title: "Restless Bandits and the Whittle Index"
series: "Large-Scale Stochastic Control"
order: 1
date: 2026-11-26
summary: "Relaxing a hard budget constraint into a price, one arm at a time."
draft: true
---

A restless bandit has $N$ arms, each evolving as a Markov chain whether or not it is pulled. At each period we may activate at most $\alpha N$ arms.

## The relaxation

Replace the per-period constraint by its time average and attach a Lagrange multiplier $\nu$, a *subsidy for passivity*. The problem then decomposes into $N$ single-arm problems.
