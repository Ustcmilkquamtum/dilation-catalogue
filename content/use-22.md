## Where the protocol uses the dilation

Rosgen and Watrous receive descriptions of two circuits $Q_i$. They compile each into a unitary with a clean ancilla and denote its initialized column by $W_i:\mathcal H\to\mathcal K\otimes\mathcal F$. The original circuit returns $\mathcal K$ and discards $\mathcal F$. The reduction coherently selects $W_0$ or $W_1$ and makes $\mathcal F$ available at the output. For an input block $\lvert0\rangle\langle1\rvert\otimes X$, the first compiled channel $R_0$ consequently returns

$$
R_0(\lvert0\rangle\langle1\rvert\otimes X)
=\lvert0\rangle\langle1\rvert\otimes
  \operatorname{Tr}_{\mathcal K}(W_0XW_1^\dagger).
$$

The second circuit $R_1$ dephases the control, so its corresponding block is zero. This is where coherent access to the discarded qubits enters the reduction.

[Original paper, v1, construction of the circuits R₀ and R₁ and proof of the fidelity bound](https://arxiv.org/pdf/cs/0407056v1)

## Cost of supplying the dilation

The compiler uses its circuit descriptions to select $W_i$ coherently. With only ordinary calls to $Q_i$, even furnishing that branch twice would expose the two records in $\mathcal F$ that the switch can exchange after one intervening query. On arbitrary unknown channels with $\dim\mathcal H=\dim\mathcal K=d$, the worst-case requirement for this gate is $\Omega(d^2)$ ordinary queries at fixed high joint accuracy. Exact universal supply would yield the finite-query switch excluded by Theorem S2.7.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The surviving block gives the reduction a lower bound on $\lVert R_0-R_1\rVert_\diamond$ in terms of the fidelity between $Q_0(\rho_0)$ and $Q_1(\rho_1)$. The compiler constructs $R_0,R_1$ efficiently from the supplied descriptions. The extra query cost arises if those descriptions are replaced by ordinary channel access and the same coherent gates must first be supplied.
