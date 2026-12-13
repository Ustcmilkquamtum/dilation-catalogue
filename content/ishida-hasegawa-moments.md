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

Stop the forward evolution just before readout. Its two outputs give $V_A=U_{SE}(I\otimes\lvert0\rangle_E)$. Preparing a fresh environment on the next forward call gives the same isometry again. A user can retain the first record and choose the second input after an intervening operation. In particular, one intervening channel query completes the switch construction.

For arbitrary unknown $d$-dimensional channels, this forward access alone rules out exact deterministic supply from finitely many ordinary queries. At fixed joint error $0<\varepsilon<1/2$ it costs $\Omega(d^2)$ queries in the worst case. The moments also depend on which physical coupling defines the zero outcome. Even for the identity channel, appending $\cos\alpha\lvert0\rangle+\sin\alpha\lvert1\rangle$ gives $\Pr(0^{2\ell})=\cos^{4\ell}\alpha$ while the system output stays fixed.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51) · [Sec. S4.C, alternating couplings](../v4/2611.10615v4.pdf#page=53)

## Consequence for the protocol

Once the coupling is available, the frequency of strings of $2\ell$ zeros estimates $\operatorname{Tr}(\rho H^{2\ell})$ directly. The desired statistical precision determines how many repetitions are needed. In the weak-coupling regime the authors’ first-order estimate of the activity, $1-\operatorname{Tr}(\rho H)$, needs just the no-count probability from a forward step.
