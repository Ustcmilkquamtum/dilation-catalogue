## Where the protocol uses the dilation

Fung and Chau are given matrices $F_1,\ldots,F_r$ for a channel on a $d$-dimensional system. Stacking them produces an isometry $G$ because $G^\dagger G=\sum_j F_j^\dagger F_j=I$. A unitary $U$ extending these $d$ specified columns then satisfies

$$
U(|0\rangle\otimes|\psi\rangle)
    =\sum_{j=1}^{r}|j\rangle\otimes F_j|\psi\rangle .
$$

The unspecified columns affect the spectrum of $U$ and hence its time–energy measure. They leave its action on the initialized ancilla in this equation unchanged.

[Original paper, v2, formulation of the partial-unitary problem and Successive construction of U](https://arxiv.org/pdf/1305.5776v2)

## Cost of supplying the dilation

Initialize the input ancilla of the completed unitary twice, keeping the first output while a second channel acts. The resulting two calls to the same Kraus column supply the switch circuit. For arbitrary unknown channels on $d$ dimensions, no deterministic circuit can supply even these columns exactly with finite ordinary queries. At fixed high joint accuracy they require $\Omega(d^2)$ queries in the worst case. Completing the unitary with a particular eigenphase spectrum imposes a further condition.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Each matrix completion that the authors construct yields an upper bound on their minimum time–energy cost, since it is a feasible unitary in that optimization. Their input includes the Kraus matrices needed to carry out the construction. Those matrices let the authors vary the unitary completion while holding the channel fixed.
