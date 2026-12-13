## Where the protocol uses the dilation

In the channel version of the separability problem, the prover first sends an input $S$. The verifier runs the given isometry $V:S\to ABR$, keeps $A,B$, and sends the environment $R$ to the prover. With $V=\sum_i K_i\otimes\lvert i\rangle_R$, the prover receives a register correlated with $AB$ through the blocks

$$
\langle i\rvert_R V\rho_SV^\dagger\lvert j\rangle_R
=K_i\rho_S K_j^\dagger .
$$

The prover acts on $R$ with a private memory and sends back $B_2,\ldots,B_k$. The verifier tests permutation symmetry of $B,B_2,\ldots,B_k$. Tracing over $R$ before the handover would remove the very system on which the prover constructs the extension.

[Original paper, v5, QSEP-CHANNEL promise problem and three-message verification protocol](https://arxiv.org/pdf/1211.6120v5)

## Cost of supplying the dilation

The verifier can hand $R$ to another party because the circuit returns it together with $AB$. Keeping the first $R$ while another channel acts and calling the same extension again permits the exchange in Fig. 1(b). On arbitrary unknown channels with $\dim S=\dim(AB)=d$, supplying this operation exactly exceeds every finite query budget. At fixed high joint accuracy the two forward calls cost $\Omega(d^2)$ ordinary queries in the worst case.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The test exploits the fact that a separable output admits symmetric extensions of every size. The verifier is deciding whether the channel has an input with a nearly separable output, and its completeness and soundness depend on the promise gap. A related [group-symmetry test](https://arxiv.org/abs/2309.10081v2) hands a purifying register to the prover for a supplied group action. In both cases the communication begins with an executable circuit for the extension.
