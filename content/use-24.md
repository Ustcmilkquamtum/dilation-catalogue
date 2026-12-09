## Where the protocol uses the dilation

In the channel version of the separability problem, the prover first sends an input $S$. The verifier runs the given isometry $V:S\to ABR$, keeps $A,B$, and sends the environment $R$ to the prover. With $V=\sum_i K_i\otimes\lvert i\rangle_R$, the prover receives a register correlated with $AB$ through the blocks

$$
\langle i\rvert_R V\rho_SV^\dagger\lvert j\rangle_R
=K_i\rho_S K_j^\dagger .
$$

The prover acts on $R$ with a private memory and sends back $B_2,\ldots,B_k$. The verifier tests permutation symmetry of $B,B_2,\ldots,B_k$. Tracing over $R$ before the handover would remove the very system on which the prover constructs the extension.

[Original paper, v5, QSEP-CHANNEL promise problem and three-message verification protocol](https://arxiv.org/pdf/1211.6120v5)

## Cost of supplying the dilation

A reusable channel circuit with the labeled output $R$ can return both $AB$ and $R$ after its first call and accept a new input for its second. Such a coherent implementation supplied from ordinary calls alone would yield a switch with one additional query. For arbitrary unknown channels, exact deterministic supply with finitely many queries is impossible. In the equal-dimension family $\dim S=\dim(AB)=d=2^n$, the worst-case supply cost is $\Omega(d)$ at fixed high joint accuracy.

[Supplement, Sec. S4, Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

The test exploits the fact that a separable output admits symmetric extensions of every size. The verifier is deciding whether the channel has an input with a nearly separable output, and its completeness and soundness depend on the promise gap. A related [group-symmetry test](https://arxiv.org/abs/2309.10081v2) hands a purifying register to the prover for a supplied group action. In both cases the communication begins with an executable circuit for the extension.
