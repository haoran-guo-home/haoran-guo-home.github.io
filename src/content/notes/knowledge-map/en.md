---
title: "Knowledge Map: Noise and Drift"
order: 0
date: 2026-11-30
---

The increments of any stochastic process can be split into a drift plus a martingale difference (the Doob decomposition). Main line A studies how large the martingale differences are; main line B studies where the drift takes the system. Each main line starts from one initial question and grows in stages, and each stage answers the question left open by the previous one.

Under each topic we list the theorems to know. Core items are essential; Extensions list only important theorems, well-known results, and results relevant to OM applications.

## Main Line A: Concentration and Limits of Martingales

### Stage 1: How far an independent sum deviates from its mean

1. **Probability of Deviating from the Mean** (from Markov and Chebyshev to Chernoff)
   - Core: Markov's inequality; Chebyshev's inequality; the Cramér–Chernoff method (exponential Markov, then optimize over $\lambda$); convexity of the log-moment generating function and the Legendre transform
   - Extensions: Paley–Zygmund inequality; Bertsimas–Popescu optimal moment bounds; Scarf's distribution-free newsvendor (Gallego–Moon)
2. **Concentration of Bounded Variables** (Hoeffding's lemma and sub-Gaussianity)
   - Core: Hoeffding's lemma; Hoeffding's inequality; equivalent characterizations of sub-Gaussian variables (tails, moments, MGF, $\psi_2$ norm); a sum of independent sub-Gaussian variables is sub-Gaussian (variance proxies add up)
   - Extensions: Khintchine's inequality; Pinsker's inequality; UCB regret bound (Auer–Cesa-Bianchi–Fischer); sample complexity of data-driven inventory control (Levi–Roundy–Shmoys)
3. **Concentration under Small Variance** (Bernstein and sub-exponentiality)
   - Core: Bernstein's inequality; Bennett's inequality; equivalent characterizations of sub-exponential variables ($\psi_1$ norm); the square of a sub-Gaussian variable is sub-exponential
   - Extensions: Hanson–Wright inequality

### Stage 2: What structure remains when increments depend on the past

4. **Best Prediction Given the Past** (conditional expectation and filtrations)
   - Core: Radon–Nikodym theorem (existence of conditional expectation); basic properties of conditional expectation (tower property, taking out what is known, independence, conditional Jensen); $L^2$ orthogonal projection characterization; conditional monotone convergence, Fatou's lemma, and dominated convergence
   - Extensions: Doob–Dynkin lemma; Dynkin's $\pi$-$\lambda$ theorem
5. **Decomposing Drift and Noise** (martingales, supermartingales, and the Doob decomposition)
   - Core: Doob decomposition theorem; martingale transform theorem ($(H\cdot M)_n$ is a martingale for predictable $H$); a convex function of a martingale is a submartingale; orthogonality of martingale differences and the decomposition of $\mathbb{E}[M_n^2]$; predictable quadratic variation $\langle M\rangle_n$ ($M_n^2-\langle M\rangle_n$ is a martingale)
6. **Fairness at Random Stopping Times** (stopping times and the optional stopping theorem)
   - Core: stopping times and $\mathcal{F}_\tau$; the stopped process $M_{n\wedge\tau}$ is a martingale; optional stopping theorem (three conditions: bounded stopping time; $\mathbb{E}\tau<\infty$ with bounded increments; uniform integrability); Wald's first and second identities
   - Extensions: Doob's optional sampling theorem; Wald's fundamental identity; de la Vallée-Poussin criterion and Vitali convergence theorem

### Stage 3: From a single time to the whole path

7. **Maximal Deviation along the Whole Path** (maximal inequalities)
   - Core: Doob's maximal inequality (weak type); Doob's $L^p$ inequality ($p>1$, constant $\frac{p}{p-1}$); Ville's inequality; Kolmogorov's maximal inequality
   - Extensions: Doob's $L\log L$ inequality; Lévy's inequality; Burkholder–Davis–Gundy inequality
8. **Convergence of Long-Run Averages** (martingale convergence theorem and martingale strong law)
   - Core: Doob's upcrossing inequality; Doob's martingale convergence theorem ($L^1$-bounded implies almost sure convergence); $L^1$ convergence and closure of uniformly integrable martingales; convergence of square-integrable martingales on $\{\langle M\rangle_\infty<\infty\}$; Kronecker's lemma; martingale strong law of large numbers ($M_n/\langle M\rangle_n\to 0$ when $\langle M\rangle_n\to\infty$)
   - Extensions: Lévy's upward theorem and 0-1 law; backward martingale convergence theorem; conditional Borel–Cantelli lemma; Kolmogorov's three-series theorem; Riesz decomposition; Robbins–Siegmund theorem and convergence of Robbins–Monro stochastic approximation

### Stage 4: Concentration of martingales (where the first three stages meet)

9. **Concentration of Sums of Dependent Increments** (Azuma–Hoeffding and Freedman inequalities)
   - Core: conditional Hoeffding lemma; construction of exponential supermartingales; Azuma–Hoeffding inequality; Freedman's inequality; martingale Bernstein inequality (with a deterministic variance bound)
   - Extensions: Rosenthal's inequality
10. **Concentration of General Functions** (Doob martingales and McDiarmid)
    - Core: construction of the Doob (exposure) martingale; bounded differences imply bounded martingale differences; McDiarmid's inequality
    - Extensions: Efron–Stein inequality; the entropy method and log-Sobolev inequalities; empirical Bernstein inequality (Maurer–Pontil); Talagrand's convex distance inequality; Gaussian concentration for Lipschitz functions (Tsirelson–Ibragimov–Sudakov); Beardwood–Halton–Hammersley theorem and concentration of random TSP and bin packing (Steele; Rhee–Talagrand)
11. **Bounds Holding Uniformly over Time** (time-uniform bounds)
    - Core: Ville's inequality; line-crossing inequality (exponential supermartingale plus Ville); method of mixtures (Robbins); upper half of the law of the iterated logarithm (Kolmogorov, Hartman–Wintner), which shows that the rate of time-uniform bounds is $\sqrt{n\log\log n}$
    - Extensions: confidence sequences (Darling–Robbins); time-uniform Chernoff bounds (Howard–Ramdas–McAuliffe–Sekhon); de la Peña's self-normalized inequality; self-normalized bound for linear bandits (Abbasi-Yadkori–Pál–Szepesvári, widely used in dynamic pricing); e-processes and testing by betting; always-valid p-values for A/B testing (Johari–Koomen–Pekelis–Walsh)

### Stage 5: Whether the bounds are tight, and the exact scale of fluctuations

12. **Exact Exponents of Tail Probabilities** (exponential martingales, change of measure, and large deviations)
    - Core: exponential tilting (Esscher transform) and the likelihood ratio martingale; Cramér's theorem; Gärtner–Ellis theorem; Sanov's theorem
    - Extensions: contraction principle; Varadhan's lemma; lower half of the law of the iterated logarithm (showing that $\sqrt{n\log\log n}$ cannot be improved); Lundberg's inequality; the sequential probability ratio test (SPRT) and its optimality (Wald–Wolfowitz); asymptotic efficiency of exponential tilting in rare-event simulation (Siegmund); exponential convergence of SAA (Kleywegt–Shapiro–Homem-de-Mello)
13. **Exact Scale of Fluctuations** (martingale central limit theorems)
    - Core: Lindeberg–Feller CLT; martingale CLT (convergence of conditional variances plus the conditional Lindeberg condition; Brown, McLeish, Hall–Heyde); Donsker's invariance principle; martingale functional CLT
    - Extensions: Berry–Esseen theorem; Slutsky's theorem, the Cramér–Wold device, and the continuous mapping theorem; Prohorov's theorem; Bahadur–Rao exact asymptotics; Skorokhod embedding and Strassen's invariance principle; KMT strong approximation; Girsanov's theorem

## Main Line B: Stability and Control of Markov Systems

### Stage 1: Long-run behavior without decisions

1. **Probability and Time of Return** (random walks and hitting times)
   - Core: Pólya's theorem (simple random walk is recurrent in dimensions 1 and 2, transient in dimension $\ge 3$); Chung–Fuchs theorem (a mean-zero one-dimensional walk is recurrent); transience under nonzero drift via the strong law of large numbers; gambler's ruin probabilities (solved by optional stopping); expected hitting times via Wald's identity
   - Extensions: reflection principle; Hewitt–Savage 0-1 law; Wiener–Hopf factorization and Spitzer's identity; Lindley recursion and Loynes' theorem; Kingman's bound; Cramér–Lundberg ruin probability
2. **Long-Run Averages and Stationary Distributions** (ergodic theory of Markov chains and renewal theory)
   - Core: strong Markov property; recurrence criterion $\sum_n P^n(x,x)=\infty$; positive recurrence is equivalent to the existence of a stationary distribution, with $\pi(x)=1/\mathbb{E}_x\tau_x$ (Kac's formula); ergodic theorem for Markov chains; convergence theorem ($P^n(x,\cdot)\to\pi$ for irreducible, aperiodic, positive recurrent chains, proved by coupling); elementary renewal theorem; renewal–reward theorem
   - Extensions: Perron–Frobenius theorem; Doeblin's condition and uniform ergodicity; Blackwell's renewal theorem and the key renewal theorem; Harris recurrence and Nummelin splitting; Little's law; PASTA (Wolff); Pollaczek–Khinchine formula
3. **Drift Criteria for Stability** (Foster–Lyapunov criteria)
   - Core: Foster's theorem; discrete-time Dynkin formula; comparison theorem (Meyn–Tweedie); stationary moment bounds from drift conditions; Hajek's lemma
   - Extensions: geometric ergodicity theorem (Meyn–Tweedie); Lamperti's problem; exponential tail bounds for stationary distributions (Bertsimas–Gamarnik–Tsitsiklis); stability of MaxWeight (Tassiulas–Ephremides)
4. **Deviation of Each State from the Long-Run Average** (the Poisson equation)
   - Core: existence and uniqueness of solutions to the Poisson equation (regenerative representation $h(x)=\mathbb{E}_x\sum_{k<\tau_z}(f(X_k)-\bar f)$, unique up to an additive constant); the fundamental matrix $Z=(I-P+\Pi)^{-1}$; martingale decomposition via the Poisson equation, which yields the Markov chain CLT and the asymptotic variance formula; Glynn–Meyn theorem ($|h|\le c(V+1)$ under a drift condition)
   - Extensions: Gordin's method

### Stage 2: Adding decisions

5. **Finite-Horizon Sequential Decisions** (finite-horizon DP)
   - Core: Bellman's principle of optimality; optimality of backward induction; Topkis's monotone comparative statics theorem (supermodularity implies monotone optimal solutions); preservation of concavity and convexity in DP; interchange arguments
   - Extensions: critical fractile of the newsvendor problem; optimality of $(s,S)$ policies (Scarf, $K$-convexity); Clark–Scarf multi-echelon inventory; monotone threshold structure in single-resource revenue management (Lee–Hersh); the $c\mu$ rule and Smith's rule; $L^\natural$-convexity (Zipkin)
6. **Optimal Decisions under Long-Run Average Reward** (average-reward MDPs)
   - Core: Banach fixed-point theorem (the discounted Bellman operator is a contraction); vanishing discount approach ($(1-\beta)V_\beta\to g$); verification theorem for the average-reward optimality equation; unichain and multichain classification; convergence of policy iteration and relative value iteration
   - Extensions: Blackwell optimality and Laurent expansions; average-reward optimality inequality (Sennott); Hardy–Littlewood Tauberian theorem; Lippman's uniformization; optimality of threshold policies in queueing admission control (Naor; Stidham)
7. **Linear Programming Formulations of Decision Problems** (occupation measure LP)
   - Core: characterization of occupation measures (measures satisfying flow-balance constraints correspond one-to-one to stationary randomized policies); sufficiency of stationary policies (Derman); LP strong duality and complementary slackness (the dual variables are $g$ and $h$); basic feasible solutions correspond to deterministic policies
   - Extensions: LP formulations of Manne and d'Epenoux; infinite-dimensional LP (Hernández-Lerma–Lasserre); approximate LP (de Farias–Van Roy)

### Stage 3: Adding resource constraints

8. **Decisions under Average Constraints** (constrained MDPs)
   - Core: optimality of stationary randomized policies in constrained MDPs (Altman); counting the positive components of a basic feasible solution shows randomization in at most $m$ states; no Lagrangian duality gap and saddle-point characterization; Beutler–Ross theorem (single constraint)
   - Extensions: Carathéodory's theorem; Sion's minimax theorem
9. **Many Subsystems Sharing Resources** (weakly coupled DPs and restless bandits)
   - Core: Gittins index theorem (index policies are optimal for independent arms without constraints; Weber's interchange proof); Papadimitriou–Tsitsiklis theorem (computing optimal policies for restless bandits is PSPACE-hard); standard formulation of weakly coupled DPs and restless bandits (Hawkins; Adelman–Mersereau; Whittle)
   - Extensions: retirement formulation of the Gittins index (Whittle); Klimov's model
10. **Upper Bounds and Policies from Relaxations** (Lagrangian and fluid relaxations)
    - Core: weak duality upper bound of the Lagrangian relaxation; the Lagrangian dual equals the fluid LP; Whittle index and indexability (optimal threshold policies imply indexability); LP-priority policies (Verloop; Gast–Gaujal–Yan)
    - Extensions: partial conservation law criterion (Niño-Mora); achievable regions and conservation laws (Bertsimas–Niño-Mora); comparison of Lagrangian and ALP relaxations (Adelman–Mersereau); information relaxation duality (Brown–Smith–Sun); deterministic LP upper bound and bid prices in network revenue management (Gallego–van Ryzin; Talluri–van Ryzin)

### Stage 4: When relaxations are tight in large systems

11. **Deterministic Approximation of Large Systems** (mean-field limits, Kurtz's theorem)
    - Core: Kurtz's theorem (fluid limits of density-dependent Markov chains); Grönwall's inequality; Picard–Lindelöf theorem (existence and uniqueness of ODE solutions under Lipschitz drift); controlling the martingale part with Doob's maximal inequality
    - Extensions: the martingale problem approach of Ethier–Kurtz; mean-field interaction models of Benaïm–Le Boudec; propagation of chaos (Sznitman); differential inclusions under discontinuous drift (Gast–Gaujal)
12. **Asymptotic Optimality of Relaxation-Based Policies** (fixed points and global attractors)
    - Core: Lyapunov stability theorem for ODEs; LaSalle's invariance principle; Hartman–Grobman theorem (local stability from the Jacobian); convergence of stationary distributions (Benaïm–Le Boudec: with a global attractor, stationary distributions concentrate at the fixed point, so the two limits can be interchanged); Weber–Weiss theorem (asymptotic optimality of the Whittle index policy and its counterexample)
    - Extensions: asymptotic pseudotrajectories (Benaïm–Hirsch); asymptotic optimality of LP-priority policies (Verloop); removing the global attractor assumption (Hong–Xie–Chen–Wang); the ODE method for stochastic approximation (Kushner–Yin; Borkar); convergence of average-reward TD learning (Tsitsiklis–Van Roy); the power of two choices (Vvedenskaya–Dobrushin–Karpelevich; Mitzenmacher); Dai's fluid stability theorem and the Rybko–Stolyar counterexample
13. **Gap to Optimality** (order of the optimality gap)
    - Core: the $O(1/\sqrt{N})$ gap comes from the convergence rate in Kurtz's theorem, $\mathbb{E}\sup_{t\le T}|X^N_t-x_t|=O(1/\sqrt{N})$ (Doob's $L^2$ inequality plus Grönwall), and the Lipschitz continuity of LP values; the exponentially small gap comes from non-degeneracy, Hoffman's bound (Lipschitz dependence of LP solutions on parameters), and large deviation estimates; exponential asymptotic optimality theorem of Gast–Gaujal–Yan
    - Extensions: Freidlin–Wentzell theory; $O(1/\sqrt{N})$ gap for finite-horizon restless bandits (Zayas-Cabán–Jasin–Wang; Brown–Smith); beating the CLT (Zhang–Frazier: an $O(1)$ total gap for non-degenerate finite-horizon problems); re-solving results in network revenue management (Jasin–Kumar; Bumpensanti–Wang; compensated coupling of Vera–Banerjee); Stein's method for mean-field approximation errors (Ying; Gast)
14. **Fluctuations beyond the Deterministic Approximation** (diffusion approximations)
    - Core: Kurtz's diffusion limit (CLT for density-dependent processes); martingale functional CLT; Ornstein–Uhlenbeck processes and the Lyapunov equation $JS+SJ^\top+\Sigma=0$ for the stationary covariance; linear noise approximation (van Kampen's system-size expansion)
    - Extensions: heavy-traffic diffusion approximations (Iglehart–Whitt; Kingman); the Halfin–Whitt (QED) regime; the Skorokhod reflection map and reflected Brownian motion; state-space collapse (Bramson; Williams); the drift method in heavy traffic (Eryilmaz–Srikant); Stein's method for steady-state diffusion approximations (Braverman–Dai–Feng); refined mean-field approximation (Gast–Van Houdt)

## Where Line B Uses Line A

- **B3** uses A5 and A6 (Doob decomposition plus optional stopping); Hajek's lemma uses A9 (exponential supermartingales).
- **B11** uses A7 (maximal inequalities) or A9 (Freedman).
- **B13** uses A7 (Doob's $L^2$ inequality) for the $O(1/\sqrt{N})$ gap and A12 for the exponentially small gap.
- **B14** uses the functional form of A13.

Main line A is self-contained and can be learned first. Stages 1 and 4 of main line B depend on A; stages 2 and 3 are largely independent of A.
