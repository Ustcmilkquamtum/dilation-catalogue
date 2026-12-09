## Where the protocol uses the dilation

Chen, Wang and Zhang ask whether an unknown channel $\mathcal E$ equals a known unitary channel $\mathcal U$ or differs from it by at least $\eta$ in diamond norm. Their source-code model supplies a unitary $W$ implementing $\mathcal E$. Preparing its ancillary input $B$ defines a coherent circuit on every signal input,

$$
V\lvert\psi\rangle_A=W(\lvert\psi\rangle_A\lvert0\rangle_B),\qquad
\mathcal E(\rho_A)=\operatorname{Tr}_B[V\rho_AV^\dagger].
$$

A tester with ordinary coherent access can retain quantum memory between queries. The source-code tester also accesses $B$ and uses controlled versions of $W$ and $W^\dagger$ in amplitude estimation. The known comparison unitary is supplied separately.

[Chen et al., v1, “Access models and a strict complexity hierarchy” and “Source-code access,” algorithm theorem](https://arxiv.org/abs/2604.26900v1)

## Cost of supplying the dilation

Two forward invocations of the source-code oracle with fresh ancillas supply the same $V$ before and after an intervening operation. If the ordinary oracle for $\mathcal E$ alone supplied these calls at joint error $\varepsilon$, the switch construction would have the same error after one additional channel call. Thus exact universal deterministic supply requires more than any finite budget, and the worst-case ordinary-query cost at fixed high accuracy is $\Omega(d)$. Here $\varepsilon$ measures the accuracy of a device capable of processing new inputs.

[Supplement, Sec. S4, Eqs. (113)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

The source-code certification theorem uses $O(\sqrt d\log(1/\delta)/\eta)$ controlled queries to decide the promise with failure probability at most $\delta$. Its $\eta$ is the minimum distance in the testing promise. The dilation bound prices the gate that the theorem makes available to the tester, whereas a certification algorithm only has to decide which side of the promise holds.

