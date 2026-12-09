## Where the protocol uses the dilation

The learner estimates how closely the best unitary matches a channel in average gate fidelity. Arihara and coauthors use a unitary $U$ implementing the channel with a clean environment. For its induced Kraus operators $K_j$, an environment vector $\lvert\psi\rangle$ selects $A_\psi=\sum_j\langle\psi|j\rangle K_j$. Their variational formula maximizes $\|A_\psi\|_1^2/d^2$ to obtain the optimal entanglement fidelity. To search the environment they first prepare

$$
G=\operatorname{Tr}_S\!\left[U\bigl((I_S/d)\otimes\lvert0\rangle\langle0\rvert_E\bigr)U^\dagger\right].
$$

The system trace leaves $G$ on the environment. The filtering routine uses $U$ and $U^\dagger$ to construct a block encoding of $G$ and select a spectral subspace.

[Arihara et al., v2, “Query upper bound with access to a Stinespring dilation unitary,” filtering algorithm and FilterG](https://arxiv.org/abs/2609.40001v2)

## Cost of supplying the dilation

Preparing a single copy of $G$ fixes the system input. The oracle assumed by the algorithm acts on any input and can be called again. Initializing a fresh environment at each forward call gives two uses of the same isometry, with the first output available before the second input is chosen. Supplying those uses from ordinary queries for every $d$-dimensional channel already costs $\Omega(d)$ queries at fixed high joint accuracy in the worst case, and admits no finite exact deterministic implementation. The inverse required for filtering is a further operation.

[Supplement, Sec. S4, Eqs. (113)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

The algorithm returns a classical estimate of optimal average gate fidelity. Its upper bound counts queries to the supplied unitary and its inverse and can use the environment dimension as an upper bound on Kraus rank. The paper separately studies how oracle access changes the query complexity of estimating this scalar property. The dilation-supply bound identifies what it costs to furnish even the reusable forward part of the learner’s stronger oracle.

