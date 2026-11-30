---
title: "A.1 From Markov and Chebyshev to Chernoff"
order: 1
date: 2026-11-30
---

Throughout, $X$ is a real-valued random variable on a probability space $(\Omega,\mathcal{F},\mathbb{P})$.

**Big picture:** In operations, risk management, and the analysis of algorithms, we often need the probability of an extreme outcome: the probability that inventory runs out, that a wait exceeds a time limit, or that a sample mean falls far from the true mean. Such probabilities, of the form "a random variable exceeds a threshold," are called tail probabilities. The difficulty is that in practice we usually **do not know the full distribution** of the random variable. We only have partial information, such as the mean, the variance, or the range. Even when the distribution of each variable is known, the exact distribution of a sum of many independent variables is tedious to compute. Since the exact value is out of reach, the next best option is to use the limited information at hand to find a reliable upper bound on the tail probability.

**Lead-in:** This whole note answers one question: as we learn more about the distribution, how can we make the upper bound on the tail probability tighter? Section 1 starts from the case with the least information. We only assume that the random variable is nonnegative and that its mean is known. We see what bound follows, and we set up the basic framework of the whole method.

## 1. Markov's inequality

**Theorem 1 (Markov).** Let $X\ge 0$ and $a>0$. Then

$$\mathbb{P}(X\ge a)\le \frac{\mathbb{E}[X]}{a}.$$

Proof: Pointwise, $a\,\mathbf{1}\{X\ge a\}\le X$. Take expectations on both sides.

**Geometric intuition:** Dividing the inequality $a\,\mathbf{1}\{X\ge a\}\le X$ in the proof by $a$ gives $\mathbf{1}\{X\ge a\}\le X/a$. We can draw these two functions of $x$ in the same picture. The indicator $\mathbf{1}\{x\ge a\}$ equals $0$ for $x<a$ and jumps to $1$ at $x\ge a$, so it looks like a step of height $1$. Its expectation is exactly the tail probability $\mathbb{P}(X\ge a)$. The right-hand side $x/a$ is a line through the origin that reaches $1$ exactly at $x=a$, so on $x\ge 0$ **the line always lies above the step**. Since the line is no lower than the step at every point, its expectation $\mathbb{E}[X]/a$ is no lower than the expectation of the step. From now on we call this approach "covering the step with a curve."

![Figure 1](A1_fig1_markov.svg)

*Figure 1: The line $x/a$ covers the step $\mathbf{1}\{x\ge a\}$. The shaded area is where the line exceeds the step.*

**Equality condition.** Equality holds if and only if $X\in\{0,a\}$ almost surely. So the bound cannot be improved when only $\mathbb{E}[X]$ is known.

**Motivation:** Why can we only draw a line when only the mean is known? Because expectation is linear, and only a linear function has an expectation that can be computed directly from $\mathbb{E}[X]$. But the weakness of the line is also clear. Between $0$ and $a$ the step is $0$, while the line keeps rising. If $X$ often falls between $0$ and $a$, this extra height raises the expectation for nothing, and the resulting upper bound is loose. If we have moment information beyond the mean, we can switch to a curve that fits the step more closely.

**Corollary 1 (Generalized Markov).** Let $\phi$ be nonnegative and nondecreasing with $\phi(a)>0$. Then

$$\mathbb{P}(X\ge a)\le \frac{\mathbb{E}[\phi(X)]}{\phi(a)}.$$

Proof: $\{X\ge a\}\subseteq\{\phi(X)\ge\phi(a)\}$. Apply Theorem 1 to $\phi(X)$. All bounds below come from different choices of $\phi$ here.

**Geometric intuition:** Corollary 1 replaces the line that covers the step by a general monotone curve $\phi(x)/\phi(a)$. Since $\phi$ is nondecreasing and nonnegative, $\phi(x)/\phi(a)\le 1$ to the left of $a$ and $\phi(x)/\phi(a)\ge 1$ to the right of $a$, so the whole curve is still no lower than the step $\mathbf{1}\{x\ge a\}$ everywhere. Taking expectations gives the generalized Markov inequality. This gives us a single template: by **choosing different monotone functions**, we can trade different pieces of expectation information for tighter tail bounds.

## 2. Chebyshev's inequality and moment bounds

**Motivation:** Now we also know the variance $\sigma^2$, and we want to bound the probability that $X$ deviates from its mean $\mu$ by more than $t$. There is a small obstacle. Markov's inequality requires a nonnegative variable, while the deviation $X-\mu$ can take either sign. The most natural approach is to take the absolute value $|X-\mu|$ first, and then apply Corollary 1 with the square function $\phi(x)=x^2$. The expectation in the numerator is then exactly the variance $\sigma^2$.

**Theorem 2 (Chebyshev).** Let $\mathbb{E}[X]=\mu$ and $\mathrm{Var}(X)=\sigma^2<\infty$. Then for $t>0$,

$$\mathbb{P}(|X-\mu|\ge t)\le \frac{\sigma^2}{t^2}.$$

Proof: Apply Corollary 1 to $|X-\mu|$ with $\phi(x)=x^2$.

**Geometric intuition:** Return to the horizontal axis of the original variable $x$. The indicator of the two-sided tail event $|x-\mu|\ge t$ consists of two steps of height $1$, one to the left of $\mu-t$ and one to the right of $\mu+t$, with $0$ in between. Chebyshev's inequality draws an upward parabola $(x-\mu)^2/t^2$. It touches $0$ at the mean $\mu$, bends upward on both sides, and reaches $1$ exactly at $\mu\pm t$, so it covers both steps at once. Compared with a line, the parabola **stays very low near the mean**, which reduces the waste in the middle region. This is why, for large $t$, $1/t^2$ tightens faster than $1/t$.

![Figure 2](A1_fig2_chebyshev.svg)

*Figure 2: The parabola covers the steps on both sides and touches $0$ at $\mu$.*

**Corollary 2 ($k$-th moment bound).** If $\mathbb{E}|X-\mu|^k<\infty$, then $\mathbb{P}(|X-\mu|\ge t)\le \mathbb{E}|X-\mu|^k/t^k$.

**Motivation:** Following the same idea as the square, if a higher absolute central moment $\mathbb{E}|X-\mu|^k$ is available, choosing $\phi(x)=x^k$ makes the curve flatter near $\mu$, and the tail bound decays as $1/t^k$.

**Lead-in:** In many practical settings, however, we only care about one-sided risk. For example, we worry that demand exceeds inventory, but not that demand is too low. That is, we only want the right tail $\mathbb{P}(X-\mu\ge t)$. If we apply Chebyshev directly, the side $X-\mu\le -t$ carries no risk, yet the parabola still rises on the left and contributes to the expectation for nothing. Using only the mean and the variance, can we save on the left side and lower the one-sided bound further? This is the starting point of Cantelli's inequality.

**Theorem 3 (Cantelli, one-sided).** Under the conditions of Theorem 2,

$$\mathbb{P}(X-\mu\ge t)\le \frac{\sigma^2}{\sigma^2+t^2}.$$

Proof: For any $u\ge 0$,

$$\mathbb{P}(X-\mu\ge t)\le \mathbb{P}\big((X-\mu+u)^2\ge (t+u)^2\big)\le \frac{\sigma^2+u^2}{(t+u)^2}.$$

Take $u=\sigma^2/t$.

**Geometric intuition:** Cantelli's approach shifts the vertex of the parabola from $\mu$ to the left by $u$, and uses the new parabola $(x-\mu+u)^2/(t+u)^2$ to cover the single step on the right. Note one hidden issue: after the shift, on the far left where $x-\mu < -t-2u$, the new parabola rises above $1$ again. This is exactly the part relaxed by the first inequality in the proof. Adjusting the shift $u>0$ involves a tradeoff. After the shift, the curve is pushed down near both sides of $t$, which saves a good amount of expectation. **The cost is that the curve is lifted near the mean**: its height at $x=\mu$ changes from $0$ to $u^2/(t+u)^2$. The final choice $u=\sigma^2/t$ in the proof is the balance point between "lower on the two sides" and "higher in the middle" that minimizes the total expectation.

![Figure 3](A1_fig3_cantelli.svg)

*Figure 3: The parabola with its vertex shifted to $\mu-u$ (solid) and the original parabola (dashed).*

**Lead-in:** So far we have dealt with a single random variable. In operations and statistics, we more often face the sum $S_n$ of $n$ independent or pairwise uncorrelated variables, for example the total demand over $n$ days or the sum of $n$ samples. We first see what happens if we apply Chebyshev's inequality directly to the tail probability of the sample mean $S_n/n$.

**Corollary 3 (Weak law of large numbers).** Let $X_1,\dots,X_n$ be pairwise uncorrelated with mean $\mu$ and variance at most $\sigma^2$, and let $S_n=\sum_{i\le n}X_i$. Then

$$\mathbb{P}\Big(\Big|\frac{S_n}{n}-\mu\Big|\ge\epsilon\Big)\le \frac{\sigma^2}{n\epsilon^2}.$$

Proof: $\mathrm{Var}(S_n)=\sum_i \mathrm{Var}(X_i)\le n\sigma^2$. Then apply Theorem 2. This bound decays only as $1/n$ in $n$.

**Motivation:** The tail bound in Corollary 3 decays as $1/n$. This is enough to show that the sample mean converges to $\mu$ in probability, but $1/n$ is too slow in applications. To push the error probability down to one in a hundred thousand, the required sample size would be impractically large. One may ask whether the higher moment bound $\mathbb{E}|S_n-n\mu|^k$ from Corollary 2 would work instead. The problem is that raising a sum of $n$ variables to the $k$-th power produces a large number of cross terms. The higher moments of the sum have no simple additive relation to the moments of the individual variables, so the computation is very cumbersome. We need a different function $\phi$. It should grow faster than any power function, and it should split cleanly when applied to a sum of independent variables. The only function that turns "addition in the exponent" into "multiplication of function values" is the exponential function $e^{\lambda x}$.

## 3. Moment generating function and cumulant generating function

**Definition 1.** The moment generating function is $M_X(\lambda)=\mathbb{E}[e^{\lambda X}]\in(0,\infty]$. The cumulant generating function is $\psi_X(\lambda)=\log M_X(\lambda)$, with domain $D_X=\{\lambda:M_X(\lambda)<\infty\}$.

**Motivation:** Definition 1 introduces two core tools. First consider the moment generating function $M_X(\lambda)=\mathbb{E}[e^{\lambda X}]$. It is the numerator that we are about to put into the generalized Markov template. Why take one more step and define the cumulant generating function $\psi_X(\lambda)=\log M_X(\lambda)$ by taking the logarithm? When independent variables are added, $M_{X+Y}(\lambda)=M_X(\lambda)M_Y(\lambda)$ is a product. After taking the logarithm, **the product for an independent sum becomes a sum again**. This matches the familiar additivity of the mean and the variance, and it also makes the later optimization much easier.

**Proposition 1 (Basic properties).**

1. $D_X$ is an interval containing $0$, and $\psi_X(0)=0$.
2. $\psi_X$ is convex on $D_X$.
3. If $0$ is an interior point of $D_X$, then all moments of $X$ are finite, $\psi_X'(0)=\mathbb{E}[X]$, and $\psi_X''(0)=\mathrm{Var}(X)$.
4. $\psi_X(\lambda)\ge \lambda\,\mathbb{E}[X]$.
5. Additivity: if $X$ and $Y$ are independent, then $\psi_{X+Y}=\psi_X+\psi_Y$.

Proof: Item 2 follows from Hölder's inequality $M(\theta\lambda_1+(1-\theta)\lambda_2)\le M(\lambda_1)^{\theta}M(\lambda_2)^{1-\theta}$. Item 4 is Jensen's inequality. Item 5 holds because, under independence, $\mathbb{E}[e^{\lambda(X+Y)}]=\mathbb{E}[e^{\lambda X}]\,\mathbb{E}[e^{\lambda Y}]$.

**Geometric intuition:** Before using $\psi_X$ to derive a new tail bound, we first draw $\psi_X(\lambda)$ in a coordinate system with $\lambda$ on the horizontal axis and see what it looks like. By Proposition 1, the curve passes through the origin $(0,0)$. Its tangent slope at the origin is exactly the mean $\mathbb{E}[X]$, and its curvature at the origin (the second derivative) is exactly the variance $\mathrm{Var}(X)$. Since it is convex, the whole curve bends upward everywhere and always lies above its tangent at the origin, $\lambda\,\mathbb{E}[X]$. Keep this picture in mind. We use it in the next section to choose the best parameter.

## 4. Chernoff bound and Cramér transform

**Lead-in:** With the preparation done, we now put the exponential function $\phi(x)=e^{\lambda x}$ with $\lambda>0$ into the template of Corollary 1 and derive the Chernoff bound. Unlike the fixed choice $x^2$ earlier, there is now a free parameter $\lambda\ge 0$. Every $\lambda$ gives a valid upper bound. Since all of these bounds hold, we naturally choose the $\lambda$ that makes the bound smallest.

**Theorem 4 (Chernoff).** For any $t\in\mathbb{R}$ and $\lambda\ge 0$,

$$\mathbb{P}(X\ge t)\le e^{-\lambda t}M_X(\lambda)=\exp\big(-(\lambda t-\psi_X(\lambda))\big).$$

Proof: For $\lambda>0$, take $\phi(x)=e^{\lambda x}$ in Corollary 1. For $\lambda=0$, the right-hand side is 1.

**Geometric intuition:** Write the bound in Theorem 4 as $\mathbb{E}[e^{\lambda(X-t)}]$, and first look on the $x$-axis at how it covers the step. The function $e^{\lambda(x-t)}$ equals $1$ exactly at $x=t$. To the left of $t$ it decays quickly toward $0$. To the right of $t$ it rises sharply. The parameter $\lambda$ controls how steep the curve is. A larger $\lambda$ pushes the curve closer to $0$ on the left of $t$ and wastes less in the middle. The cost is that the curve rises too sharply on the right of $t$: when $X$ occasionally takes a value above $t$, the overall expectation becomes very large. So **the parameter should not be made large blindly**. The best $\lambda$ depends on the distribution of $X$.

![Figure 4](A1_fig4_chernoff.svg)

*Figure 4: Both exponential curves pass through $(t,1)$. A larger $\lambda$ is lower on the left and steeper on the right.*

**Definition 2 (Cramér transform).** $\psi_X^*(t)=\sup_{\lambda\ge 0}\{\lambda t-\psi_X(\lambda)\}$.

**Corollary 4.** $\mathbb{P}(X\ge t)\le \exp(-\psi_X^*(t))$.

**Motivation:** How do we find the best $\lambda$? Look at the expression $\exp(-(\lambda t-\psi_X(\lambda)))$ on the right-hand side of Theorem 4. Since the outer function $\exp(-u)$ is strictly decreasing, minimizing the tail bound is equivalent to making $\lambda t-\psi_X(\lambda)$ in the parentheses as large as possible. The Cramér transform $\psi_X^*(t)$ in Definition 2 does exactly this: it goes over all $\lambda\ge 0$ and picks out the largest achievable exponential decay rate. At this point, our view moves naturally from "covering the step" on the $x$-axis to "finding a maximum" on the $\lambda$-axis.

**Proposition 2 (Properties of $\psi^*$).**

1. $\psi_X^*\ge 0$, $\psi_X^*$ is convex, and $\psi_X^*(\mathbb{E}[X])=0$.
2. For $t\ge \mathbb{E}[X]$, $\psi_X^*(t)=\sup_{\lambda\in\mathbb{R}}\{\lambda t-\psi_X(\lambda)\}$, which is the Legendre transform of $\psi_X$.
3. $\psi_X^*$ is nondecreasing on $[\mathbb{E}[X],\infty)$.

Proof: Item 2 holds because, for $\lambda<0$, item 4 of Proposition 1 gives $\lambda t-\psi_X(\lambda)\le \lambda(t-\mathbb{E}[X])\le 0$.

**Geometric intuition:** With the picture of $\psi_X(\lambda)$ in mind, we can read off what $\psi_X^*(t)$ is on the half-axis $\lambda\ge 0$. In the same picture, draw a line $\lambda t$ through the origin with slope $t$. Then $\lambda t-\psi_X(\lambda)$ is, at each $\lambda$, **the vertical distance by which the line exceeds the convex curve**, and $\psi_X^*(t)$ is the maximum of this vertical distance.

![Figure 5](A1_fig5_cramer.svg)

*Figure 5: $\psi_X^*(t)$ is the largest vertical distance by which the line $\lambda t$ exceeds the curve $\psi_X(\lambda)$.*

**Geometric intuition:** From this picture, the properties in Proposition 2 are easy to see. At $\lambda=0$ both pass through the origin and the distance is $0$, so the maximum distance $\psi_X^*(t)$ is at least $0$. The case we really care about is a threshold above the mean, $t>\mathbb{E}[X]$. Then the slope $t$ of the line is larger than the tangent slope $\mathbb{E}[X]$ of the curve at the origin. As long as $M_X(\lambda)<\infty$ for some $\lambda>0$, the line lies above the curve on a short stretch to the right of the origin. The maximum vertical distance is therefore strictly positive, which gives a useful tail bound below $1$. Moreover, a larger $t$ makes the line steeper and increases its maximum distance from the curve, which corresponds to the monotonicity in item 3. On the left half-axis $\lambda<0$, the steeper line falls below both the tangent at the origin and the convex curve, and the distance is negative throughout. So extending the search to all of $\mathbb{R}$ in item 2 does not change the maximum.

**Left tail.** Apply the same result to $-X$:

$$\mathbb{P}(X\le t)\le \exp\Big(-\sup_{\lambda\ge 0}\{-\lambda t-\psi_X(-\lambda)\}\Big).$$

**When it applies.** The right-tail bound is nontrivial if and only if $M_X(\lambda)<\infty$ for some $\lambda>0$. Heavy-tailed distributions do not satisfy this condition, and only moment bounds are available for them.

**Motivation:** A few words on the last two items. To bound the left tail $\mathbb{P}(X\le t)$, for example the probability that a realized return falls below expectation, rewrite it as $\mathbb{P}(-X\ge -t)$ by negating both sides, and apply the right-tail formula to the new variable $-X$. The applicability condition marks the limit of the Chernoff method. If $X$ is heavy-tailed, as with some extreme loss distributions whose tails decay more slowly than any exponential function, then the expectation of $e^{\lambda X}$ is infinite for every $\lambda>0$, and the curve $\psi_X$ cannot be drawn at any $\lambda>0$. In this case the Chernoff bound degenerates to the trivial value $1$, and we have to fall back on the moment bounds of Section 2.

## 5. Independent sums

**Lead-in:** The theory for a single variable is now in place. We return to the issue left at the end of Section 2: bounding the tail probability of a sum $S_n$ of independent variables. We see how the additivity of the logarithm, prepared earlier for this purpose, turns the slow $1/n$ decay into exponential decay.

**Theorem 5.** Let $X_1,\dots,X_n$ be independent and $S_n=\sum_{i\le n}X_i$. Then

$$\mathbb{P}(S_n\ge t)\le \exp\Big(-\sup_{\lambda\ge 0}\Big\{\lambda t-\sum_{i\le n}\psi_{X_i}(\lambda)\Big\}\Big).$$

If they are also identically distributed, then

$$\mathbb{P}(S_n\ge nt)\le e^{-n\psi_X^*(t)}.$$

Proof: Combine item 5 of Proposition 1 with Corollary 4. When $t>\mathbb{E}[X]$ and $\psi_X^*(t)>0$, the bound decays exponentially in $n$.

**Geometric intuition:** In the i.i.d. case, the cumulant generating function of $S_n$ is simply $n$ times the single $\psi_X(\lambda)$. On the $\lambda$-axis, computing the exponent for $\mathbb{P}(S_n\ge nt)$ means finding the maximum vertical distance between the line $\lambda(nt)$ and the curve $n\psi_X(\lambda)$. This is the single-variable picture with both the line and the curve stretched vertically by a factor of $n$, so the maximum distance is also scaled by exactly $n$ and becomes $n\psi_X^*(t)$. Putting it back into $\exp(-\cdot)$, the tail bound **decays exponentially fast** in $n$ at rate $e^{-n\psi_X^*(t)}$, which resolves the slow convergence in the weak law of large numbers.

## 6. Standard examples

**Lead-in:** So far $\psi_X^*(t)$ is only an abstract maximum. Section 6 works it out for the two most common examples, the Gaussian and the binomial distributions. We see what the resulting tail bounds look like, and how they are simplified further in actual proofs.

**Gaussian.** For $X\sim N(\mu,\sigma^2)$, $\psi_X(\lambda)=\lambda\mu+\lambda^2\sigma^2/2$ and $\psi_X^*(t)=\frac{(t-\mu)^2}{2\sigma^2}$, so

$$\mathbb{P}(X-\mu\ge t)\le e^{-t^2/(2\sigma^2)}.$$

**Bernoulli and binomial.** For $X\sim\mathrm{Bernoulli}(p)$, $\psi_X(\lambda)=\log(1-p+pe^{\lambda})$. For $t\in[p,1]$,

$$\psi_X^*(t)=\mathrm{KL}(t\,\|\,p)=t\log\frac{t}{p}+(1-t)\log\frac{1-t}{1-p},$$

so $S_n\sim\mathrm{Bin}(n,p)$ satisfies $\mathbb{P}(S_n\ge nt)\le e^{-n\,\mathrm{KL}(t\|p)}$.

**Multiplicative form.** Let $X_i\in\{0,1\}$ be independent with $\mathbb{E}[X_i]=p_i$ and $\mu=\sum_i p_i$. From $1+x\le e^x$ we get $\psi_{S_n}(\lambda)\le \mu(e^{\lambda}-1)$, and therefore

$$\mathbb{P}\big(S_n\ge(1+\delta)\mu\big)\le\Big(\frac{e^{\delta}}{(1+\delta)^{1+\delta}}\Big)^{\mu}\le e^{-\delta^2\mu/(2+\delta)},\qquad \delta>0,$$

$$\mathbb{P}\big(S_n\le(1-\delta)\mu\big)\le\Big(\frac{e^{-\delta}}{(1-\delta)^{1-\delta}}\Big)^{\mu}\le e^{-\delta^2\mu/2},\qquad 0<\delta<1.$$

**Motivation:** Comparing the last two items of this section teaches a practical technique. For the identically distributed binomial case, the exact $\psi_X^*(t)$ is the relative entropy $\mathrm{KL}(t\,\|\,p)$. But if the success probabilities $p_i$ of the $0$-$1$ variables differ, maximizing $\sum_i \log(1-p_i+p_i e^\lambda)$ by differentiation is very tedious. The idea of the multiplicative form is to **give up a little tightness for simplicity**. First use the inequality $1+x\le e^x$ to find a clean upper bound $\mu(e^\lambda-1)$ on $\psi_{S_n}(\lambda)$. Then measure the distance from the line to this upper bound. Finally relax the complicated logarithmic term to a simple quadratic fraction. Each relaxation loses a little tightness, but the result is a clean formula that depends only on the total mean $\mu$ and the relative deviation $\delta$. It is very convenient in the analysis of algorithms and in operations research.

## 7. Moment bounds versus the Chernoff bound

**Motivation:** The Chernoff bound achieves exponential decay for independent sums, while the moment bound in Section 2 only gives $1/n$. It is then easy to form the impression that, for a single random variable as well, covering the step with an exponential function must be tighter than covering it with a power function. Section 7 clarifies this point. It directly compares "the moment bound with the best order $k$" and "the Chernoff bound with the best parameter $\lambda$."

**Proposition 3.** Let $X\ge 0$ and $t>0$. Then

$$\inf_{k\ge 0}\frac{\mathbb{E}[X^k]}{t^k}\le \inf_{\lambda\ge 0}e^{-\lambda t}M_X(\lambda).$$

Proof: For any $\lambda\ge 0$,

$$e^{-\lambda t}M_X(\lambda)=\sum_{k\ge 0}e^{-\lambda t}\frac{(\lambda t)^k}{k!}\cdot\frac{\mathbb{E}[X^k]}{t^k}\ge \inf_{k\ge 0}\frac{\mathbb{E}[X^k]}{t^k},$$

because the weights $e^{-\lambda t}(\lambda t)^k/k!$ are Poisson probabilities and sum to 1.

**Implication.** The optimal moment bound is no weaker than the Chernoff bound. The value of the Chernoff method lies in additivity: the $\psi$ of an independent sum adds up directly, while higher moments have no such simple structure.

**Motivation:** The proof of Proposition 3 explains what is going on. After a Taylor expansion of $e^{\lambda X}$, the Chernoff bound is a weighted average of the moment bounds $\mathbb{E}[X^k]/t^k$ of all orders, with Poisson probabilities that sum to $1$ as weights. As a weighted average, it cannot be smaller than the smallest term, so **the optimal moment bound is no weaker than the exponential bound**. This makes the real value of the Chernoff method clear. The exponential curve does not cover the step more tightly for a single variable. Rather, for independent sums, moments of different orders are mixed together and cannot be computed, and only the exponential function, after taking the logarithm, splits an independent sum into a simple sum.

## 8. What A.1 leaves open

The Chernoff bound requires $\psi_X$ or an upper bound on it. How to control $\psi_X$ without knowing the distribution is the question answered by A.2 (Hoeffding's lemma) and A.3 (Bernstein).

**Big picture:** Looking back at A.1, we now have a complete pipeline for the tail probability of an independent sum. The exponential function turns the tail probability into the problem of controlling $\psi_{S_n}(\lambda)$, and independence splits it into $\sum_i \psi_{X_i}(\lambda)$ for the individual variables. But recall the premise at the very beginning. In practice we usually do not know the distribution of $X_i$ and cannot compute $\psi_{X_i}(\lambda)$ exactly. We only have rough conditions such as "the variable lies in $[a,b]$" or "the mean and the variance are known." How to place a computable upper bound on the unknown $\psi_{X_i}(\lambda)$ from such partial conditions alone, as in the multiplicative form of Section 6, is what A.2 and A.3 address next.
