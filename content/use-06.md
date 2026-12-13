## Where the protocol uses the dilation

The learner estimates how closely the best unitary matches a channel in average gate fidelity. Arihara and coauthors use a unitary $U$ implementing the channel with a clean environment. For its induced Kraus operators $K_j$, an environment vector $\lvert\psi\rangle$ selects $A_\psi=\sum_j\langle\psi|j\rangle K_j$. Their variational formula maximizes $\|A_\psi\|_1^2/d^2$ to obtain the optimal entanglement fidelity. To search the environment they first prepare

$$
G=\operatorname{Tr}_S\!\left[U\bigl((I_S/d)\otimes\lvert0\rangle\langle0\rvert_E\bigr)U^\dagger\right].
$$

The system trace leaves $G$ on the environment. The filtering routine uses $U$ and $U^\dagger$ to construct a block encoding of $G$ and select a spectral subspace.

[Arihara et al., v2, “Query upper bound with access to a Stinespring dilation unitary,” filtering algorithm and FilterG](https://arxiv.org/abs/2609.40001v2)

## Cost of supplying the dilation

The state $G$ uses one specified input. The gate used to prepare it accepts arbitrary inputs. Run that gate twice with clean ancillas and keep the first environment while preparing the second input. These two forward uses of the same isometry already suffice for Fig. 1(b). For arbitrary unknown $d$-dimensional channels, exact supply from finitely many ordinary queries is impossible, and the worst-case cost at fixed high joint accuracy is $\Omega(d^2)$. The filter also calls the gate in reverse.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The algorithm returns a classical estimate of optimal average gate fidelity. Its upper bound counts queries to the supplied unitary and its inverse and can use the environment dimension as an upper bound on Kraus rank. The learner can choose new inputs to that gate throughout the estimation procedure.
