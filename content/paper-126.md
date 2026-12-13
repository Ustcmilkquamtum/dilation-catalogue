## Where the protocol uses the switch

In the general box model of Fellous-Asiani and colleagues, $U_A$ couples target $S$ to field $F_A$, and $U_B$ couples it to $F_B$. The reference apparatus uses the controlled product

$$
|0\rangle\langle0|_C\otimes U_BU_A+|1\rangle\langle1|_C\otimes U_AU_B.
$$

Each field occupies the same register in both terms. Tracing out the two fields pairs the same Kraus labels across the two order amplitudes.

[Original paper, arXiv:2208.01952v2](https://arxiv.org/abs/2208.01952v2)

## Cost of supplying the switch

Keep the resulting output $CS$ and allow arbitrary inputs, including entanglement with a reference. For arbitrary reduced channels on $d$ dimensions this prescription is the full switch. A deterministic simulation using only ordinary calls to the two channels costs $\Theta(d^2)$ total queries in the worst case for fixed diamond distance $0<\varepsilon<1/2$. Exact universal simulation has no finite query budget.

[v4, Theorem S3.4](../v4/2611.10615v4.pdf#page=35) · [Corollary S3.10](../v4/2611.10615v4.pdf#page=50)

## Consequence for the protocol

With separate fields, information about which device acted can remain in an auxiliary system and alter the interference. The later energetic model specifies those systems and their couplings. Its energy budget and discrimination probabilities concern that physical implementation.
