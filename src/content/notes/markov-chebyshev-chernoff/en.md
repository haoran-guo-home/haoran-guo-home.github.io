---
title: "A.1 From Markov and Chebyshev to Chernoff"
order: 1
date: 2026-11-30
---

Throughout, $X$ is a real-valued random variable on a probability space $(\Omega,\mathcal{F},\mathbb{P})$.

**Big picture:** In operations, risk management, and the analysis of algorithms, we often need the probability of an extreme outcome: the probability that inventory runs out, that a wait exceeds a time limit, or that a sample mean falls far from the true mean. Such probabilities, of the form "a random variable exceeds a threshold," are called tail probabilities. The difficulty is that in practice we usually **do not know the full distribution** of the random variable. We only have partial information, such as the mean, the variance, or the range. Even when the distribution of each variable is known, the exact distribution of a sum of many independent variables is tedious to compute. Since the exact value is out of reach, the next best option is to use the limited information at hand to find a reliable upper bound on the tail probability.

**Lead-in:** The main thread of this note is: the more we know about the distribution, **the tighter the upper bound on the tail probability**. Section 1 starts from the least information. Assuming only that $X$ is nonnegative with a known mean, we derive the most basic bound and set up the framework of the method.

## 1. Markov's inequality

**Theorem 1 (Markov).** Let $X\ge 0$ and $a>0$. Then

$$\mathbb{P}(X\ge a)\le \frac{\mathbb{E}[X]}{a}.$$

Proof: Pointwise, $a\,\mathbf{1}\{X\ge a\}\le X$. Take expectations on both sides.

**Geometric intuition:** Markov's inequality covers the step of the indicator with the line $x/a$. In Figure 1, $\mathbf{1}\{x\ge a\}$ is a step of height $1$, and its expectation equals the tail probability $\mathbb{P}(X\ge a)$. On $x\ge 0$ **the line is nowhere below the step**, so taking expectations gives the tail bound. From now on we call this "covering the step with a curve."

![Figure 1](A1_fig1_markov.svg)

*Figure 1: The line $x/a$ covers the step $\mathbf{1}\{x\ge a\}$. The shaded area is where the line exceeds the step.*

**Equality condition.** Equality holds if and only if $X\in\{0,a\}$ almost surely. So the bound cannot be improved when only $\mathbb{E}[X]$ is known.

**Motivation:** Expectation is linear, so when only $\mathbb{E}[X]$ is known we can only use a line. But on $(0,a)$ the step is $0$ while the line keeps rising. If $X$ often falls in this interval, the extra height **raises the expectation for nothing**. With more moment information, we can switch to a curve that fits the step more closely.

**Corollary 1 (Generalized Markov).** Let $\phi$ be nonnegative and nondecreasing with $\phi(a)>0$. Then

$$\mathbb{P}(X\ge a)\le \frac{\mathbb{E}[\phi(X)]}{\phi(a)}.$$

Proof: $\{X\ge a\}\subseteq\{\phi(X)\ge\phi(a)\}$. Apply Theorem 1 to $\phi(X)$. All bounds below come from different choices of $\phi$ here.

**Geometric intuition:** The generalized Markov inequality replaces the line by a general monotone nonnegative curve $\phi(x)/\phi(a)$. Since $\phi$ is nondecreasing, the curve is at least $1$ for $x\ge a$ and covers the step everywhere. By **choosing different monotone functions**, we can trade higher-order expectations for tighter tail bounds.

## 2. Chebyshev's inequality and moment bounds

**Motivation:** Suppose the variance $\sigma^2$ is known and we want to bound the probability that the deviation exceeds $t$. Since $X-\mu$ can take either sign, we **first take the absolute value** $|X-\mu|$ to meet the nonnegativity condition, and then take $\phi(x)=x^2$ in Corollary 1. The numerator is then exactly $\sigma^2$.

**Theorem 2 (Chebyshev).** Let $\mathbb{E}[X]=\mu$ and $\mathrm{Var}(X)=\sigma^2<\infty$. Then for $t>0$,

$$\mathbb{P}(|X-\mu|\ge t)\le \frac{\sigma^2}{t^2}.$$

Proof: Apply Corollary 1 to $|X-\mu|$ with $\phi(x)=x^2$.

**Geometric intuition:** Chebyshev's inequality covers the steps on both sides at once with the parabola $(x-\mu)^2/t^2$. In Figure 2, the parabola **stays close to zero near the mean**, which reduces the shaded waste in the middle and makes the tail bound tighten as $1/t^2$ in $t$.

![Figure 2](A1_fig2_chebyshev.svg)

*Figure 2: The parabola covers the steps on both sides and touches $0$ at $\mu$.*

**Corollary 2 ($k$-th moment bound).** If $\mathbb{E}|X-\mu|^k<\infty$, then $\mathbb{P}(|X-\mu|\ge t)\le \mathbb{E}|X-\mu|^k/t^k$.

**Motivation:** If a higher absolute central moment $\mathbb{E}|X-\mu|^k$ is also available, taking $\phi(x)=x^k$ brings the curve closer to zero near $\mu$, and the tail bound decays as $1/t^k$.

**Lead-in:** Many settings only concern the one-sided right tail $\mathbb{P}(X-\mu\ge t)$. Applying Chebyshev directly also counts the height of the parabola on the left side $X-\mu\le -t$ in the expectation. Cantelli's inequality still uses only the mean and the variance, and lowers the one-sided tail bound by **removing the waste on the left**.

**Theorem 3 (Cantelli, one-sided).** Under the conditions of Theorem 2,

$$\mathbb{P}(X-\mu\ge t)\le \frac{\sigma^2}{\sigma^2+t^2}.$$

Proof: For any $u\ge 0$,

$$\mathbb{P}(X-\mu\ge t)\le \mathbb{P}\big((X-\mu+u)^2\ge (t+u)^2\big)\le \frac{\sigma^2+u^2}{(t+u)^2}.$$

Take $u=\sigma^2/t$.

**Geometric intuition:** Cantelli tightens the one-sided tail bound by shifting the vertex of the parabola to the left. In Figure 3, the new parabola rises more slowly to the right of $\mu+t$ and is lower on the far left. The cost is that it **no longer touches zero** near $\mu$. The choice $u=\sigma^2/t$ minimizes the total expectation by balancing the lower ends against the higher value at the mean.

![Figure 3](A1_fig3_cantelli.svg)

*Figure 3: The parabola with its vertex shifted to $\mu-u$ (solid) and the original parabola (dashed).*

**Lead-in:** We now move from a single variable to the sum $S_n$ of $n$ uncorrelated variables. We first apply Chebyshev's inequality directly to the tail probability of the sample mean $S_n/n$ and see what decay rate it gives.

**Corollary 3 (Weak law of large numbers).** Let $X_1,\dots,X_n$ be pairwise uncorrelated with mean $\mu$ and variance at most $\sigma^2$, and let $S_n=\sum_{i\le n}X_i$. Then

$$\mathbb{P}\Big(\Big|\frac{S_n}{n}-\mu\Big|\ge\epsilon\Big)\le \frac{\sigma^2}{n\epsilon^2}.$$

Proof: $\mathrm{Var}(S_n)=\sum_i \mathrm{Var}(X_i)\le n\sigma^2$. Then apply Theorem 2. This bound decays only as $1/n$ in $n$.

**Motivation:** The $1/n$ decay in Corollary 3 is too slow in practice, as it requires very large samples. If we use the higher moment $\mathbb{E}|S_n-n\mu|^k$ instead, the expansion has a very large number of cross terms and does not split into a sum of single-variable moments. We need a $\phi$ that grows faster than any power function and splits cleanly on independent sums: the exponential function $e^{\lambda x}$, which **turns addition into multiplication**.

## 3. Moment generating function and cumulant generating function

**Definition 1.** The moment generating function is $M_X(\lambda)=\mathbb{E}[e^{\lambda X}]\in(0,\infty]$. The cumulant generating function is $\psi_X(\lambda)=\log M_X(\lambda)$, with domain $D_X=\{\lambda:M_X(\lambda)<\infty\}$.

**Motivation:** $M_X(\lambda)=\mathbb{E}[e^{\lambda X}]$ is the numerator that goes into Corollary 1. We further take the logarithm and define $\psi_X(\lambda)=\log M_X(\lambda)$ because, for independent sums, $M_{X+Y}=M_X M_Y$, and after taking the logarithm **the product becomes a sum again**, which simplifies the later optimization.

**Proposition 1 (Basic properties).**

1. $D_X$ is an interval containing $0$, and $\psi_X(0)=0$.
2. $\psi_X$ is convex on $D_X$.
3. If $0$ is an interior point of $D_X$, then all moments of $X$ are finite, $\psi_X'(0)=\mathbb{E}[X]$, and $\psi_X''(0)=\mathrm{Var}(X)$.
4. $\psi_X(\lambda)\ge \lambda\,\mathbb{E}[X]$.
5. Additivity: if $X$ and $Y$ are independent, then $\psi_{X+Y}=\psi_X+\psi_Y$.

Proof: Item 2 follows from Hölder's inequality $M(\theta\lambda_1+(1-\theta)\lambda_2)\le M(\lambda_1)^{\theta}M(\lambda_2)^{1-\theta}$. Item 4 is Jensen's inequality. Item 5 holds because, under independence, $\mathbb{E}[e^{\lambda(X+Y)}]=\mathbb{E}[e^{\lambda X}]\,\mathbb{E}[e^{\lambda Y}]$.

**Geometric intuition:** The cumulant generating function $\psi_X(\lambda)$ is a convex curve through the origin that bends upward (see Figure 5 below). Its tangent slope at the origin is $\mathbb{E}[X]$, its curvature there is determined by $\mathrm{Var}(X)$, and the whole curve **lies above the tangent at the origin**.

## 4. Chernoff bound and Cramér transform

**Lead-in:** Substituting $\phi(x)=e^{\lambda x}$ with $\lambda>0$ into Corollary 1 gives the Chernoff bound. Every $\lambda\ge 0$ gives a valid upper bound, so the natural next step is to **choose the best parameter** that makes the bound smallest.

**Theorem 4 (Chernoff).** For any $t\in\mathbb{R}$ and $\lambda\ge 0$,

$$\mathbb{P}(X\ge t)\le e^{-\lambda t}M_X(\lambda)=\exp\big(-(\lambda t-\psi_X(\lambda))\big).$$

Proof: For $\lambda>0$, take $\phi(x)=e^{\lambda x}$ in Corollary 1. For $\lambda=0$, the right-hand side is 1.

**Geometric intuition:** The Chernoff method covers the step with the family of exponential curves $e^{\lambda(x-t)}$ through $(t,1)$. In Figure 4, a larger $\lambda$ brings the curve closer to $0$ on the left of $t$ but makes it rise more sharply on the right. **The parameter should not be made large blindly**. The best $\lambda$ is a tradeoff that depends on the distribution of $X$.

![Figure 4](A1_fig4_chernoff.svg)

*Figure 4: Both exponential curves pass through $(t,1)$. A larger $\lambda$ is lower on the left and steeper on the right.*

**Definition 2 (Cramér transform).** $\psi_X^*(t)=\sup_{\lambda\ge 0}\{\lambda t-\psi_X(\lambda)\}$.

**Corollary 4.** $\mathbb{P}(X\ge t)\le \exp(-\psi_X^*(t))$.

**Motivation:** Since $\exp(-u)$ is strictly decreasing, minimizing the tail bound in Theorem 4 is equivalent to **maximizing the exponent** $\lambda t-\psi_X(\lambda)$. The Cramér transform $\psi_X^*(t)$ in Definition 2 takes exactly this maximum over $\lambda\ge 0$, which turns the problem into finding an extremum on the $\lambda$-axis.

**Proposition 2 (Properties of $\psi^*$).**

1. $\psi_X^*\ge 0$, $\psi_X^*$ is convex, and $\psi_X^*(\mathbb{E}[X])=0$.
2. For $t\ge \mathbb{E}[X]$, $\psi_X^*(t)=\sup_{\lambda\in\mathbb{R}}\{\lambda t-\psi_X(\lambda)\}$, which is the Legendre transform of $\psi_X$.
3. $\psi_X^*$ is nondecreasing on $[\mathbb{E}[X],\infty)$.

Proof: Item 2 holds because, for $\lambda<0$, item 4 of Proposition 1 gives $\lambda t-\psi_X(\lambda)\le \lambda(t-\mathbb{E}[X])\le 0$.

**Geometric intuition:** $\psi_X^*(t)$ is the **largest vertical distance** by which the line $\lambda t$ exceeds the convex curve $\psi_X(\lambda)$. In Figure 5 below, the double arrow marks the supremum of $\lambda t-\psi_X(\lambda)$ over $\lambda\ge 0$.

![Figure 5](A1_fig5_cramer.svg)

*Figure 5: $\psi_X^*(t)$ is the largest vertical distance by which the line $\lambda t$ exceeds the curve $\psi_X(\lambda)$.*

**Geometric intuition:** Figure 5 gives the three properties of $\psi_X^*(t)$ directly. When $t>\mathbb{E}[X]$ and $M_X(\lambda)<\infty$ for some $\lambda>0$, the slope of the line exceeds the tangent slope at the origin, so the line **lies above the curve** just to the right of the origin. Hence $\psi_X^*(t)>0$, and it increases with $t$. For $\lambda<0$ the line lies below the tangent and the curve, so the distance is at most $0$, and extending the search to $\mathbb{R}$ does not change the maximum.

**Left tail.** Apply the same result to $-X$:

$$\mathbb{P}(X\le t)\le \exp\Big(-\sup_{\lambda\ge 0}\{-\lambda t-\psi_X(-\lambda)\}\Big).$$

**When it applies.** The right-tail bound is nontrivial if and only if $M_X(\lambda)<\infty$ for some $\lambda>0$. Heavy-tailed distributions do not satisfy this condition, and only moment bounds are available for them.

**Motivation:** To bound the left tail $\mathbb{P}(X\le t)$, rewrite it as $\mathbb{P}(-X\ge -t)$ and apply the right-tail formula to $-X$. The applicability condition marks the limit of the method. **The tail of a heavy-tailed distribution** decays more slowly than any exponential, so $M_X(\lambda)=\infty$ for every $\lambda>0$. The Chernoff bound then degenerates to $1$, and we have to fall back on moment bounds.

## 5. Independent sums

**Lead-in:** We return to the tail probability of the independent sum $S_n$, and use **the additivity of the logarithm** in $\psi$ to improve the $1/n$ decay to exponential decay.

**Theorem 5.** Let $X_1,\dots,X_n$ be independent and $S_n=\sum_{i\le n}X_i$. Then

$$\mathbb{P}(S_n\ge t)\le \exp\Big(-\sup_{\lambda\ge 0}\Big\{\lambda t-\sum_{i\le n}\psi_{X_i}(\lambda)\Big\}\Big).$$

If they are also identically distributed, then

$$\mathbb{P}(S_n\ge nt)\le e^{-n\psi_X^*(t)}.$$

Proof: Combine item 5 of Proposition 1 with Corollary 4. When $t>\mathbb{E}[X]$ and $\psi_X^*(t)>0$, the bound decays exponentially in $n$.

**Geometric intuition:** Summing i.i.d. variables stretches Figure 5 vertically by a factor of $n$. The largest vertical distance between the line $\lambda(nt)$ and the curve $n\psi_X(\lambda)$ becomes $n\psi_X^*(t)$, so the tail bound $e^{-n\psi_X^*(t)}$ **decays exponentially** in $n$.

## 6. Standard examples

**Lead-in:** We compute $\psi_X^*(t)$ explicitly for the Gaussian and binomial distributions, and show how the bound is relaxed and simplified further in practice.

**Gaussian.** For $X\sim N(\mu,\sigma^2)$, $\psi_X(\lambda)=\lambda\mu+\lambda^2\sigma^2/2$ and $\psi_X^*(t)=\frac{(t-\mu)^2}{2\sigma^2}$, so

$$\mathbb{P}(X-\mu\ge t)\le e^{-t^2/(2\sigma^2)}.$$

**Bernoulli and binomial.** For $X\sim\mathrm{Bernoulli}(p)$, $\psi_X(\lambda)=\log(1-p+pe^{\lambda})$. For $t\in[p,1]$,

$$\psi_X^*(t)=\mathrm{KL}(t\,\|\,p)=t\log\frac{t}{p}+(1-t)\log\frac{1-t}{1-p},$$

so $S_n\sim\mathrm{Bin}(n,p)$ satisfies $\mathbb{P}(S_n\ge nt)\le e^{-n\,\mathrm{KL}(t\|p)}$.

**Multiplicative form.** Let $X_i\in\{0,1\}$ be independent with $\mathbb{E}[X_i]=p_i$ and $\mu=\sum_i p_i$. From $1+x\le e^x$ we get $\psi_{S_n}(\lambda)\le \mu(e^{\lambda}-1)$, and therefore

$$\mathbb{P}\big(S_n\ge(1+\delta)\mu\big)\le\Big(\frac{e^{\delta}}{(1+\delta)^{1+\delta}}\Big)^{\mu}\le e^{-\delta^2\mu/(2+\delta)},\qquad \delta>0,$$

$$\mathbb{P}\big(S_n\le(1-\delta)\mu\big)\le\Big(\frac{e^{-\delta}}{(1-\delta)^{1-\delta}}\Big)^{\mu}\le e^{-\delta^2\mu/2},\qquad 0<\delta<1.$$

**Motivation:** In the identically distributed case, $\psi_X^*(t)$ is exactly the relative entropy $\mathrm{KL}(t\,\|\,p)$. When the success probabilities $p_i$ differ, however, maximizing $\sum_i \log(1-p_i+p_i e^\lambda)$ directly is tedious. The multiplicative form **trades tightness for simplicity**. It first relaxes $\psi_{S_n}(\lambda)$ to $\mu(e^\lambda-1)$ using $1+x\le e^x$, then optimizes, and finally relaxes the logarithmic term, which gives a practical formula that depends only on $\mu$ and $\delta$.

## 7. Moment bounds versus the Chernoff bound

**Motivation:** The exponential decay of the Chernoff bound for independent sums can give the impression that, for a single variable as well, an exponential function covers the step more tightly than a power function. Section 7 directly compares **the moment bound with the best order** and the Chernoff bound with the best parameter, and clarifies this point.

**Proposition 3.** Let $X\ge 0$ and $t>0$. Then

$$\inf_{k\ge 0}\frac{\mathbb{E}[X^k]}{t^k}\le \inf_{\lambda\ge 0}e^{-\lambda t}M_X(\lambda).$$

Proof: For any $\lambda\ge 0$,

$$e^{-\lambda t}M_X(\lambda)=\sum_{k\ge 0}e^{-\lambda t}\frac{(\lambda t)^k}{k!}\cdot\frac{\mathbb{E}[X^k]}{t^k}\ge \inf_{k\ge 0}\frac{\mathbb{E}[X^k]}{t^k},$$

because the weights $e^{-\lambda t}(\lambda t)^k/k!$ are Poisson probabilities and sum to 1.

**Implication.** The optimal moment bound is no weaker than the Chernoff bound. The value of the Chernoff method lies in additivity: the $\psi$ of an independent sum adds up directly, while higher moments have no such simple structure.

**Motivation:** A Taylor expansion shows that the Chernoff bound is a **weighted average** of the moment bounds $\mathbb{E}[X^k]/t^k$ of all orders, with Poisson weights, so it is no smaller than the smallest of them. The real advantage of the Chernoff method is therefore not tightness for a single variable. It is that the additivity of the logarithm splits an independent sum, which higher moments cannot handle.

## 8. What A.1 leaves open

The Chernoff bound requires $\psi_X$ or an upper bound on it. How to control $\psi_X$ without knowing the distribution is the question answered by A.2 (Hoeffding's lemma) and A.3 (Bernstein).

**Big picture:** Looking back at A.1, we now have a complete pipeline for the tail probability of an independent sum. The exponential function turns the tail probability into the problem of controlling $\psi_{S_n}(\lambda)$, and independence splits it into $\sum_i \psi_{X_i}(\lambda)$ for the individual variables. But recall the premise at the very beginning. In practice we usually do not know the distribution of $X_i$ and cannot compute $\psi_{X_i}(\lambda)$ exactly. We only have rough conditions such as "the variable lies in $[a,b]$" or "the mean and the variance are known." How to place a computable upper bound on the unknown $\psi_{X_i}(\lambda)$ from such partial conditions alone, as in the multiplicative form of Section 6, is what A.2 and A.3 address next.
