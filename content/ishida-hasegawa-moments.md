## Where the protocol uses the dilation

Ishida and Hasegawa give a protocol for estimating survival activity from higher moments of the no-count effect. In Appendix A.6 they alternate the joint evolution $U_{SE}$ with its inverse. Each step starts with a fresh environment in $\lvert0\rangle_E$. A zero outcome on the forward step selects $A_0=\langle0\rvert_E U_{SE}\lvert0\rangle_E$ on the system. On the reverse step, the same preparation and projection select $A_0^\dagger$.

Let $H=A_0^\dagger A_0$. A forward and a reverse step with two zero outcomes act on the input as $H$. After $\ell$ such pairs, the unnormalized system state is $H^\ell\rho H^\ell$. Its trace gives the probability that all $2\ell$ outcomes were zero,

$$
\Pr(0^{2\ell})
 =\operatorname{Tr}(\rho H^{2\ell}).
$$

Thus a measured frequency gives the corresponding moment for the initial state $\rho$. Shorter prefixes of the same record give the lower moments in the authors’ expansion.

[Original paper, v5, Appendix A.6, Eq. (A31)](https://arxiv.org/pdf/2402.19293v5#page=15) · [Preparation and measurement sequence, p. 16](https://arxiv.org/pdf/2402.19293v5#page=16)

## Cost of supplying the dilation

The forward evolution already provides a callable Stinespring isometry. Run $U_{SE}$ with the environment initialized to zero and retain its output before the detector measures it. Repeating this operation gives two calls to the same isometry, with an arbitrary operation allowed between them. If a deterministic circuit supplied these calls from $q$ ordinary queries to an unknown reduced channel $\mathcal A$, one additional query to $\mathcal B$ would implement the switch with the same joint error bound. Exact supply for arbitrary channels is impossible at finite $q$. For $d=2^n$ and fixed joint error $0<\varepsilon<1/2$, the two forward calls alone require $\Omega(d)$ ordinary queries in the worst case.

[Supplement, Eqs. (114)–(115)](../sources/supplement.pdf#page=31) · [Sec. S4.C, alternating forward and reverse calls](../sources/supplement.pdf#page=33)

## Consequence for the protocol

Once the coupling is available, the frequency of strings of $2\ell$ zeros estimates $\operatorname{Tr}(\rho H^{2\ell})$ directly. The desired statistical precision determines how many repetitions are needed. In the weak-coupling regime the authors’ first-order estimate of the activity, $1-\operatorname{Tr}(\rho H)$, needs just the no-count probability from a forward step.
