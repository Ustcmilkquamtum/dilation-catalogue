## Where the protocol uses the switch

In the two-channel construction of Goldberg, Sánchez-Soto and Heshami, control states $0$ and $1$ select $B_jA_i$ and $A_iB_j$, respectively. With initial control $|+\rangle$ and probe $\rho$, tracing out the probe leaves the $01$ entry $\tfrac12\sum_{ij}\operatorname{Tr}[B_jA_i\rho (A_iB_j)^\dagger]$. Measuring $X$ and $Y$ on repeated preparations accesses its real and imaginary parts.

[Original paper, arXiv:2309.07220v1](https://arxiv.org/abs/2309.07220v1) · [Related source, arXiv:2211.01684v1](https://arxiv.org/abs/2211.01684v1)

## Cost of supplying the switch

The apparatus first acts jointly on probe and control. The two-channel stage with both outputs available for arbitrary inputs, including a reference, is a full switch when the interactions range over all $d$-dimensional channels. Its optimal worst-case simulation cost is $\Theta(d^2)$ total ordinary queries for fixed diamond distance $0<\varepsilon<1/2$. Exact universal simulation is impossible with finite queries.

[v4, Theorem S3.4](../v4/2611.10615v4.pdf#page=35) · [Corollary S3.10](../v4/2611.10615v4.pdf#page=50)

## Consequence for the protocol

The paper also allows more permutations to produce several interference terms. Estimating selected parameters from those terms depends on the chosen family of interactions, the probe state and the measurements. A single control measurement may use only one real combination of those terms.
