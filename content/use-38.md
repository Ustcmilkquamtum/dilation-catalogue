## Where the protocol uses the dilation

Fung and Chau are given matrices $F_1,\ldots,F_r$ for a channel on a $d$-dimensional system. Stacking them produces an isometry $G$ because $G^\dagger G=\sum_j F_j^\dagger F_j=I$. A unitary $U$ extending these $d$ specified columns then satisfies

$$
U(|0\rangle\otimes|\psi\rangle)
    =\sum_{j=1}^{r}|j\rangle\otimes F_j|\psi\rangle .
$$

The unspecified columns affect the spectrum of $U$ and hence its time–energy measure. They leave its action on the initialized ancilla in this equation unchanged.

[Original paper, v2, formulation of the partial-unitary problem and Successive construction of U](https://arxiv.org/pdf/1305.5776v2)

## Cost of supplying the dilation

Given only ordinary queries to an unknown channel, even furnishing the initialized columns already has a cost. A supplier of a full implementing gate would let a user initialize two fresh ancillas, call the same gate before and after a second channel, and retain both outputs. This is the sequential dilation required by Fig. S2(b). Allowing the supplier to choose any valid dilation, deterministic exact supply for all channels remains impossible with finitely many calls. For fixed joint error $0<\varepsilon<1/2$, the worst-case ordinary-query cost grows at least linearly with $d$.

[Supplement, Fig. S2(b) and Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

Each matrix completion that the authors construct yields an upper bound on their minimum time–energy cost, since it is a feasible unitary in that optimization. Their input includes the Kraus matrices needed to carry out the construction. The ordinary-query bound measures the additional cost of obtaining an executable coherent gate when that implementation data is absent.
