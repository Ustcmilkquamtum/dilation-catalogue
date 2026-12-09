## Where the protocol uses the dilation

For a noise channel $\mathcal A$ and a reference state $\sigma$, the Petz map recovers $\sigma$ from $\mathcal A(\sigma)$. The algorithm of Gilyén and coauthors implements this map by weighting the input, applying the adjoint of the noise, and weighting the output. On the support of $\mathcal A(\sigma)$, it acts on an operator $X$ as

$$
\mathcal P^{\sigma,\mathcal A}(X)
=\sigma^{1/2}\mathcal A^\dagger\!\bigl(\mathcal A(\sigma)^{-1/2} X \mathcal A(\sigma)^{-1/2}\bigr)\sigma^{1/2}.
$$

For the two weights the authors assume block encodings of $\sigma$ and $\mathcal A(\sigma)$. For the adjoint they assume a circuit implementing a unitary $U$ for the noise. Preparing its ancillary input in $\lvert0\rangle$ gives a Stinespring isometry $V_A$. The circuit retains the environment $E$ and can be run in reverse, which gives access to the adjoint through $\mathcal A^\dagger(Y)=V_A^\dagger(Y\otimes I_E)V_A$. The forward circuit alone, run twice with fresh zero ancillas, already supplies two calls to the same isometry.

[Original paper, v2, p. 2: Eq. (2), “Assumptions” and “Rewriting the Petz recovery channel”.](https://arxiv.org/pdf/2006.16924v2#page=2)

## Cost of supplying the dilation

An ordinary query to an unknown $\mathcal A$ returns only the system. With access to the dilation, the circuit in Fig. 1(b) of the Letter places one call before $\mathcal B$ and the other after it, retaining both environments. A controlled exchange brings the target’s environment record into the same register in both orders. Tracing out the auxiliary registers then gives the switch. If the two calls have joint error at most $\varepsilon$ for every intervening operation with memory and every input with a reference, the exchange and partial trace cannot increase that error. A deterministic circuit supplying the pair with $q$ ordinary queries thus simulates the switch at the same accuracy in $q+1$ queries, including the call to $\mathcal B$. At zero error, Theorem S2.7 rules out such a finite circuit for arbitrary channels.

For the approximate bound, take both inputs to be the same matching channel $\mathcal E_\pi$. It measures a basis label $x$ and prepares its partner $\pi(x)$ in the opposite half of the basis. The unknown permutation $\pi$ exchanges the endpoints of each matched pair. All $q+1$ calls now query one channel. The switch transmits relative phase between matched endpoints. Averaged over matchings, the phase signal of a simulator with error $\varepsilon$ must therefore be at least $1-2/d-2\varepsilon$. Section S3.D bounds the same signal from above by $3\sqrt{2(q+1)/d}$. For $d=2^n$ and $d\ge 4/(1-2\varepsilon)$, the first bound is at least $(1-2\varepsilon)/2$, giving

$$
q\ \ge\ \frac{(1-2\varepsilon)^2}{72}\,d-1 .
$$

Thus for any fixed $0<\varepsilon<1/2$, furnishing the two forward calls costs $\Omega(d)$ ordinary queries in the worst case on this family.

[Supplement, Fig. S2(b)](../sources/supplement.pdf#page=23) · [Eqs. (113)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

What does recovery itself require on that same family? Take $\sigma=I/d$. The matching permutes the basis labels, so $\mathcal E_\pi(\sigma)=I/d$. The two inverse square roots in the Petz formula contribute a factor of $d$, which the outer factors of $\sigma^{1/2}$ cancel. Recovery therefore acts as $\mathcal E_\pi^\dagger$. Writing $X_{yy}=\langle y\rvert X\lvert y\rangle$ and setting $y=\pi(x)$ gives

$$
\begin{aligned}
\mathcal E_\pi^\dagger(X)
 &=\sum_x X_{\pi(x)\pi(x)}\,\lvert x\rangle\langle x\rvert\\
 &=\sum_y X_{yy}\,\lvert\pi(y)\rangle\langle\pi(y)\rvert
 =\mathcal E_\pi(X).
\end{aligned}
$$

The second equality uses $\pi^{-1}=\pi$. Thus a single call to the unknown noise channel implements Petz recovery exactly for every matching. The circuit can pass the input straight through the noise without learning $\pi$ or preparing its dilation.

[Supplement, Sec. S4.B, Eq. (117)](../sources/supplement.pdf#page=32)
