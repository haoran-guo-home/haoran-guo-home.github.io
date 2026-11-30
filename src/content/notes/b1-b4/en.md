---
title: "Stage 1: Long-Run Behavior without Decisions (B1–B4)"
series: "Main Line B: Stability and Control of Markov Systems"
order: 1
date: 2026-11-30
---

## B1 Probability and Time of Return (random walks and hitting times)

### Core

**Theorem B1.1 (Pólya's theorem).** A random walk on $\mathbb{Z}^d$ that moves at each step to one of its $2d$ neighbors with equal probability is called a simple random walk. Let $(S_n)$ be a simple random walk started at $0$. If $d\le 2$, then $\mathbb{P}(S_n=0\ \text{for infinitely many}\ n)=1$; if $d\ge 3$, this probability is $0$.

**Theorem B1.2 (Chung–Fuchs theorem).** Let $X_1,X_2,\dots$ be i.i.d. real-valued random variables with $\mathbb{E}X_1=0$, and $S_n=\sum_{i=1}^n X_i$. Then for every $\varepsilon>0$,
$$\mathbb{P}\big(|S_n|<\varepsilon\ \text{for infinitely many}\ n\big)=1.$$

**Proposition B1.3 (Transience under nonzero drift).** Let $X_1,X_2,\dots$ be i.i.d. with $\mathbb{E}X_1\neq 0$, and $S_n=\sum_{i=1}^n X_i$. Then $|S_n|\to\infty$ almost surely.

**Theorem B1.4 (Gambler's ruin).** Let $X_1,X_2,\dots$ be i.i.d. with $\mathbb{P}(X_1=1)=p$ and $\mathbb{P}(X_1=-1)=1-p$, $S_0=0$, $S_n=\sum_{i=1}^n X_i$; let $a,b$ be positive integers and $\tau=\inf\{n:\ S_n\in\{-a,b\}\}$.
- (i) If $p=\frac12$, then $\mathbb{P}(S_\tau=b)=\frac{a}{a+b}$ and $\mathbb{E}\tau=ab$.
- (ii) If $p\neq\frac12$, let $r=\frac{1-p}{p}$. Then
$$\mathbb{P}(S_\tau=b)=\frac{1-r^a}{1-r^{a+b}},\qquad \mathbb{E}\tau=\frac{\mathbb{E}S_\tau}{2p-1}.$$

### Extensions

**Theorem B1.5 (Reflection principle).** Let $(S_n)$ be a one-dimensional simple random walk started at $0$. Then for every positive integer $b$ and every integer $y\le b$,
$$\mathbb{P}\Big(\max_{0\le k\le n}S_k\ge b,\ S_n=y\Big)=\mathbb{P}(S_n=2b-y).$$

**Theorem B1.6 (Hewitt–Savage 0-1 law).** Let $X_1,X_2,\dots$ be i.i.d. If an event $G\in\sigma(X_1,X_2,\dots)$ is invariant under any permutation of finitely many of the $X_i$, then $\mathbb{P}(G)\in\{0,1\}$.

**Theorem B1.7 (Wiener–Hopf factorization and Spitzer's identity).** Let $X_1,X_2,\dots$ be i.i.d. real-valued random variables, $S_0=0$, $S_n=\sum_{i=1}^n X_i$; let $\tau_+=\inf\{n\ge 1:\ S_n>0\}$ and $\tau_-=\inf\{n\ge 1:\ S_n\le 0\}$. Then for every $|s|<1$ and $\theta\in\mathbb{R}$,
- (i) $1-s\,\mathbb{E}e^{i\theta X_1}=\Big(1-\mathbb{E}\big[s^{\tau_+}e^{i\theta S_{\tau_+}};\ \tau_+<\infty\big]\Big)\Big(1-\mathbb{E}\big[s^{\tau_-}e^{i\theta S_{\tau_-}};\ \tau_-<\infty\big]\Big)$;
- (ii) $\displaystyle\sum_{n\ge 0}s^n\,\mathbb{E}e^{i\theta\max_{0\le k\le n}S_k}=\exp\Big(\sum_{n\ge 1}\frac{s^n}{n}\,\mathbb{E}e^{i\theta S_n^+}\Big)$.

**Theorem B1.8 (Lindley recursion and Loynes' theorem).** Let $X_1,X_2,\dots$ be i.i.d. (the service time of customer $n$ minus the next interarrival time), $S_0=0$, $S_n=\sum_{i=1}^n X_i$; let the waiting times satisfy $W_0=0$ and $W_{n+1}=(W_n+X_{n+1})^+$. Then $W_n$ has the same distribution as $\max_{0\le k\le n}S_k$. If $\mathbb{E}X_1<0$, then $W_n$ converges in distribution to the almost surely finite $\sup_{k\ge 0}S_k$; if $\mathbb{E}X_1\ge 0$ and $X_1$ is not identically $0$, then $\mathbb{P}(W_n>t)\to 1$ for every $t$.

**Theorem B1.9 (Kingman's bound).** In the setting of Theorem B1.8, if $\mathbb{E}X_1<0$ and $\mathrm{Var}(X_1)<\infty$, then
$$\mathbb{E}\sup_{k\ge 0}S_k\le \frac{\mathrm{Var}(X_1)}{2|\mathbb{E}X_1|}.$$

**Theorem B1.10 (Cramér–Lundberg ruin probability).** Let $X_1,X_2,\dots$ be i.i.d. and non-lattice with $\mathbb{E}X_1<0$, $S_n=\sum_{i=1}^n X_i$, and $\psi(\lambda)=\log\mathbb{E}e^{\lambda X_1}$; suppose there is $\lambda>0$ with $\psi(\lambda)=0$ and $\psi'(\lambda)<\infty$. Then there is a constant $c\in(0,1]$ such that, as $t\to\infty$,
$$\mathbb{P}\Big(\sup_{n\ge 0}S_n\ge t\Big)\sim c\,e^{-\lambda t}.$$

## B2 Long-Run Averages and Stationary Distributions (ergodic theory of Markov chains and renewal theory)

### Core

**Theorem B2.1 (Strong Markov property).** Let $(X_n)_{n\ge 0}$ be a Markov chain on a countable state space $\mathcal{X}$ with transition matrix $P$, i.e., $\mathbb{P}(X_{n+1}=y\mid X_0,\dots,X_n)=P(X_n,y)$; let $\mathcal{F}_n=\sigma(X_0,\dots,X_n)$, $\tau$ a stopping time, and $\mathcal{F}_\tau=\{G:\ G\cap\{\tau\le n\}\in\mathcal{F}_n,\ \forall n\}$. Then on $\{\tau<\infty,\ X_\tau=x\}$, $(X_{\tau+n})_{n\ge 0}$ is conditionally independent of $\mathcal{F}_\tau$ and has the same distribution as the chain started at $x$.

**Theorem B2.2 (Recurrence criterion).** Let $\mathbb{P}_x$ denote probability for the chain started at $x$, and $\tau_x=\inf\{n\ge 1:\ X_n=x\}$. Then $\mathbb{P}_x(\tau_x<\infty)=1$ ($x$ is recurrent) if and only if
$$\sum_{n\ge 1}P^n(x,x)=\infty.$$

**Theorem B2.3 (Stationary distributions and Kac's formula).** Let $P$ be irreducible. A probability distribution $\pi$ is stationary if $\pi P=\pi$. A stationary distribution exists if and only if some state $x$ is positive recurrent ($\mathbb{E}_x\tau_x<\infty$); in that case all states are positive recurrent, the stationary distribution is unique, and for every $x$,
$$\pi(x)=\frac{1}{\mathbb{E}_x\tau_x}.$$

**Theorem B2.4 (Ergodic theorem for Markov chains).** Let $P$ be irreducible and positive recurrent with stationary distribution $\pi$, let $\pi(f)=\sum_x\pi(x)f(x)$, and suppose $\pi(|f|)<\infty$. Then for every initial distribution,
$$\frac1n\sum_{k=0}^{n-1}f(X_k)\to\pi(f)\quad\text{almost surely}.$$

**Theorem B2.5 (Convergence theorem).** Let $P$ be irreducible, aperiodic, and positive recurrent with stationary distribution $\pi$. Let $\|P^n(x,\cdot)-\pi\|_{TV}=\sup_{A\subseteq\mathcal{X}}|P^n(x,A)-\pi(A)|$. Then for every $x$, $\|P^n(x,\cdot)-\pi\|_{TV}\to 0$.

**Theorem B2.6 (Elementary renewal theorem).** Let $T_1,T_2,\dots$ be i.i.d. and positive, and $N(t)=\max\{n:\ T_1+\cdots+T_n\le t\}$. Then as $t\to\infty$,
$$\frac{N(t)}{t}\to\frac{1}{\mathbb{E}T_1}\quad\text{almost surely},\qquad \frac{\mathbb{E}N(t)}{t}\to\frac{1}{\mathbb{E}T_1}.$$

**Theorem B2.7 (Renewal–reward theorem).** Let $(T_1,R_1),(T_2,R_2),\dots$ be i.i.d. with $T_i>0$, $\mathbb{E}T_1<\infty$, and $\mathbb{E}|R_1|<\infty$; let $N(t)$ be as in Theorem B2.6 and $R(t)=\sum_{i=1}^{N(t)}R_i$. Then
$$\frac{R(t)}{t}\to\frac{\mathbb{E}R_1}{\mathbb{E}T_1}\quad\text{almost surely},\qquad \frac{\mathbb{E}R(t)}{t}\to\frac{\mathbb{E}R_1}{\mathbb{E}T_1}.$$

### Extensions

**Theorem B2.8 (Perron–Frobenius theorem).** Let $A$ be an irreducible nonnegative square matrix with spectral radius $r(A)$. Then $r(A)>0$ is a simple eigenvalue of $A$, and the corresponding left and right eigenvectors can be chosen strictly positive. If $A$ is also aperiodic, then every other eigenvalue has modulus strictly less than $r(A)$.

**Theorem B2.9 (Doeblin's condition and uniform ergodicity).** Suppose there are a probability distribution $\nu$, $\varepsilon>0$, and a positive integer $m$ such that $P^m(x,\cdot)\ge\varepsilon\,\nu(\cdot)$ for every $x$. Then the stationary distribution $\pi$ exists and is unique, and for every $n$,
$$\sup_x\|P^n(x,\cdot)-\pi\|_{TV}\le (1-\varepsilon)^{\lfloor n/m\rfloor}.$$

**Theorem B2.10 (Blackwell's renewal theorem and the key renewal theorem).** Let $T_1,T_2,\dots$ and $N(t)$ be as in Theorem B2.6, with $T_1$ non-lattice. Then for every $h>0$, $\mathbb{E}[N(t+h)-N(t)]\to h/\mathbb{E}T_1$. If $g\ge 0$ is directly Riemann integrable, then
$$\int_0^t g(t-s)\,d\,\mathbb{E}N(s)\to\frac{1}{\mathbb{E}T_1}\int_0^\infty g(s)\,ds.$$

**Theorem B2.11 (Harris recurrence and Nummelin splitting).** Let $(X_n)$ be a Markov chain on a general state space. Suppose there are a set $C$, $\varepsilon>0$, and a probability measure $\nu$ such that $P(x,\cdot)\ge\varepsilon\,\nu(\cdot)$ for every $x\in C$, and that from every initial state $C$ is visited infinitely often almost surely. Then one can construct random times $R_1<R_2<\cdots$ such that the segments $(X_{R_k},\dots,X_{R_{k+1}-1})$ are i.i.d. If $\mathbb{E}(R_2-R_1)<\infty$, then there is a unique stationary distribution $\pi$, and for every $f$ with $\pi(|f|)<\infty$ and every initial state, $\frac1n\sum_{k=0}^{n-1}f(X_k)\to\pi(f)$ almost surely.

**Theorem B2.12 (Little's law).** Let customer $k$ arrive at time $t_k$ and spend time $W_k$ in the system, let $A(t)$ be the number of arrivals in $[0,t]$, and let $Q(t)$ be the number of customers in the system at time $t$. If the limits $\lambda=\lim_{t\to\infty}A(t)/t$ and $\bar W=\lim_{n\to\infty}\frac1n\sum_{k=1}^n W_k$ exist and are finite, then
$$\lim_{t\to\infty}\frac1t\int_0^t Q(s)\,ds=\lambda\bar W.$$

**Theorem B2.13 (PASTA; Wolff).** Let $N(t)$ be a Poisson arrival process and $Q(t)$ a left-continuous process such that, for every $t$, the arrivals after $t$ are independent of $\{Q(u)\}_{u\le t}$. Then for every set $B$, if the limit on the right exists, the limit on the left also exists and the two are equal:
$$\lim_{t\to\infty}\frac{1}{N(t)}\int_0^t\mathbb{1}\{Q(s)\in B\}\,dN(s)=\lim_{t\to\infty}\frac1t\int_0^t\mathbb{1}\{Q(s)\in B\}\,ds\quad\text{almost surely}.$$

**Theorem B2.14 (Pollaczek–Khinchine formula).** Consider an M/G/1 first-come-first-served queue with arrival rate $\lambda$ and i.i.d. service times $U$ with $\mathbb{E}U^2<\infty$, and let $\rho=\lambda\mathbb{E}U<1$. Then the stationary waiting time in queue $W$ satisfies
$$\mathbb{E}W=\frac{\lambda\,\mathbb{E}U^2}{2(1-\rho)}.$$

## B3 Drift Criteria for Stability (Foster–Lyapunov criteria)

### Core

**Theorem B3.1 (Foster's theorem).** Let $P$ be an irreducible transition matrix on a countable state space $\mathcal{X}$, and let $PV(x)=\sum_yP(x,y)V(y)$. If there are $V:\mathcal{X}\to[0,\infty)$, a finite set $C$, and $\varepsilon>0$ such that
$$PV(x)\le V(x)-\varepsilon\quad(x\notin C),\qquad PV(x)<\infty\quad(x\in C),$$
then the Markov chain is positive recurrent.

**Theorem B3.2 (Discrete-time Dynkin formula).** Let $V\ge 0$ and $\tau$ be a stopping time, and suppose all terms below are finite. Then for every $x$ and $n$,
$$\mathbb{E}_xV(X_{\tau\wedge n})=V(x)+\mathbb{E}_x\sum_{k=0}^{\tau\wedge n-1}\big(PV(X_k)-V(X_k)\big).$$

**Theorem B3.3 (Comparison theorem; Meyn–Tweedie).** Let $V,f,s:\mathcal{X}\to[0,\infty)$ satisfy $PV\le V-f+s$. Then for every stopping time $\tau$ and every $x$,
$$\mathbb{E}_x\sum_{k=0}^{\tau-1}f(X_k)\le V(x)+\mathbb{E}_x\sum_{k=0}^{\tau-1}s(X_k).$$

**Theorem B3.4 (Stationary moment bounds from drift conditions).** Let the Markov chain be positive recurrent with stationary distribution $\pi$, let $V,f\ge 0$ and $b$ be a constant, and suppose $PV\le V-f+b$. Then $\pi(f)\le b$.

**Theorem B3.5 (Hajek's lemma).** Let a real-valued process $(Y_n)$ be adapted to a filtration $(\mathcal{F}_n)$. Suppose there are constants $b$ and $\varepsilon>0$ such that $\mathbb{E}[Y_{n+1}-Y_n\mid\mathcal{F}_n]\le-\varepsilon$ on $\{Y_n>b\}$, and that, given $\mathcal{F}_n$, $|Y_{n+1}-Y_n|$ is stochastically dominated by a random variable with a finite exponential moment. Then there is $\eta>0$ such that, whenever $\mathbb{E}e^{\eta Y_0}<\infty$,
$$\sup_n\mathbb{E}\,e^{\eta Y_n}<\infty.$$

### Extensions

**Theorem B3.6 (Geometric ergodicity theorem; Meyn–Tweedie).** Let $P$ be irreducible and aperiodic, and suppose there are $V\ge 1$, a finite set $C$, $\beta\in(0,1)$, and $b<\infty$ such that $PV\le\beta V+b\,\mathbb{1}_C$. Then there are $R<\infty$ and $r\in(0,1)$ such that for every $x$ and $n$,
$$\sum_y|P^n(x,y)-\pi(y)|\,V(y)\le R\,V(x)\,r^n.$$

**Theorem B3.7 (Lamperti's problem).** Let $(Y_n)$ be a Markov chain on $[0,\infty)$ with bounded increments and $\limsup_nY_n=\infty$ almost surely. Let $\mu_1(y)=\mathbb{E}[Y_{n+1}-Y_n\mid Y_n=y]$ and $\mu_2(y)=\mathbb{E}[(Y_{n+1}-Y_n)^2\mid Y_n=y]$, and let $\varepsilon>0$ and $y_0$ be given.
- (i) If $2y\mu_1(y)-\mu_2(y)\ge\varepsilon$ for every $y\ge y_0$, then $Y_n\to\infty$ almost surely (transience).
- (ii) If $2y\mu_1(y)+\mu_2(y)\le-\varepsilon$ for every $y\ge y_0$, then the time to return to $[0,y_0]$ has finite expectation (positive recurrence).

**Theorem B3.8 (Exponential tail bounds for stationary distributions; Bertsimas–Gamarnik–Tsitsiklis).** Let the Markov chain be positive recurrent with stationary distribution $\pi$, and let $V\ge 0$. Suppose there are constants $B$, $\varepsilon>0$, and $c>0$ such that $\mathbb{E}_xV(X_1)-V(x)\le-\varepsilon$ whenever $V(x)>B$, and $|V(X_1)-V(X_0)|\le c$ almost surely. Then for every integer $m\ge 0$,
$$\pi\big(\{x:\ V(x)>B+2cm\}\big)\le\Big(\frac{c}{c+\varepsilon}\Big)^{m+1}.$$

**Theorem B3.9 (Stability of MaxWeight; Tassiulas–Ephremides).** Let the queue vector satisfy $Q(n+1)=(Q(n)-s(n))^++A(n)$, where the arrivals $A(n)$ are i.i.d. with mean $\lambda$ and finite second moment, and the service vector $s(n)$ is chosen from a finite set $\mathcal{S}$. Let $\Lambda=\{\lambda:\ \lambda\le s\ \text{for some}\ s\in\mathrm{conv}(\mathcal{S})\}$. If $\lambda$ lies in the interior of $\Lambda$, then the queue-length Markov chain under the MaxWeight policy $s(n)\in\arg\max_{s\in\mathcal{S}}Q(n)^\top s$ is positive recurrent; if $\lambda\notin\Lambda$, it is not positive recurrent under any policy.

## B4 Deviation of Each State from the Long-Run Average (the Poisson equation)

### Core

**Theorem B4.1 (Existence and uniqueness of solutions to the Poisson equation).** Let $P$ be an irreducible, positive recurrent transition matrix on a countable state space with stationary distribution $\pi$, $\pi(|f|)<\infty$, and $\bar f=\pi(f)$. Fix a state $z$ and let $\tau_z=\inf\{n\ge 1:\ X_n=z\}$. Then
$$h(x)=\mathbb{E}_x\sum_{k=0}^{\tau_z-1}\big(f(X_k)-\bar f\big)$$
is finite and satisfies the Poisson equation $\sum_yP(x,y)h(y)-h(x)=-\big(f(x)-\bar f\big)$. If $h_1,h_2$ are both solutions and $h_1-h_2$ is bounded, then $h_1-h_2$ is constant.

**Theorem B4.2 (Fundamental matrix).** Let $P$ be an irreducible transition matrix on a finite state space with stationary distribution $\pi$, let $\Pi$ be the matrix each of whose rows equals $\pi$, and let $\mathbf{1}$ be the all-ones vector. Then $I-P+\Pi$ is invertible, and $h=(I-P+\Pi)^{-1}(f-\bar f\,\mathbf{1})$ is the solution of the Poisson equation with $\pi h=0$.

**Theorem B4.3 (Martingale decomposition via the Poisson equation and the Markov chain CLT).** Let $h$ solve the Poisson equation of Theorem B4.1, and $Ph(x)=\sum_yP(x,y)h(y)$. Then
$$\sum_{k=0}^{n-1}\big(f(X_k)-\bar f\big)=M_n+h(X_0)-h(X_n),\qquad M_n=\sum_{k=1}^n\big(h(X_k)-Ph(X_{k-1})\big),$$
where $(M_n)$ is a martingale. If $\pi(h^2)<\infty$, then for every initial distribution ($\Rightarrow$ denotes convergence in distribution),
$$\frac{1}{\sqrt{n}}\sum_{k=0}^{n-1}\big(f(X_k)-\bar f\big)\Rightarrow N(0,\sigma^2),\qquad \sigma^2=2\,\pi\big((f-\bar f)h\big)-\pi\big((f-\bar f)^2\big).$$

**Theorem B4.4 (Glynn–Meyn theorem).** Let $P$ be irreducible, and suppose there are $V\ge 0$, $g\ge 1$, a finite set $C$, and $b<\infty$ such that $PV\le V-g+b\,\mathbb{1}_C$, and $|f|\le g$. Then the Poisson equation has a solution $h$, and there is a constant $c$ such that $|h|\le c\,(V+1)$.

### Extensions

**Theorem B4.5 (Gordin's method).** Let $(Z_k)_{k\in\mathbb{Z}}$ be a stationary ergodic sequence, with $Z_k$ $\mathcal{F}_k$-measurable, $\mathbb{E}Z_0=0$, $\mathbb{E}Z_0^2<\infty$, and
$$\sum_{k\ge 0}\big(\mathbb{E}\big[\mathbb{E}[Z_k\mid\mathcal{F}_0]^2\big]\big)^{1/2}<\infty.$$
Then $\sigma^2=\mathbb{E}Z_0^2+2\sum_{k\ge 1}\mathbb{E}[Z_0Z_k]$ converges, and $\frac{1}{\sqrt{n}}\sum_{k=1}^n Z_k\Rightarrow N(0,\sigma^2)$.
