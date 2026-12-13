## Where the protocol uses the switch

In operation (iv) of Kristjánsson and colleagues, placement converts two message channels into a channel on message $M$ and order $O$. Write $A_i,B_j$ for the link Kraus operators. The action on the off-diagonal order block is

$$
X\otimes|0\rangle\langle1| \longmapsto
\sum_{ij}B_jA_i X(A_iB_j)^\dagger\otimes|0\rangle\langle1|.
$$

This block couples opposite orders even when the sender has no access to $O$.

[Version used here, Resource theories of communication with quantum superpositions of processes (arXiv:1910.08197v1)](https://arxiv.org/abs/1910.08197v1) by Kristjánsson, Salek, Ebler, and Chiribella

## Cost of supplying the switch

The definition leaves $O$ as an input to the placement. Requiring this joint channel on arbitrary inputs with a reference, for every pair of $d$-dimensional links, gives the full switch. Its worst-case cost at fixed diamond distance $0<\varepsilon<1/2$ is $\Theta(d^2)$ total ordinary queries. Exact deterministic simulation fails for every finite budget.

[v4, Theorem S3.4](../v4/2611.10615v4.pdf#page=35) · [Corollary S3.10](../v4/2611.10615v4.pdf#page=50)

## Consequence for the protocol

A protocol may fix $\omega_O$ before encoding any message. The resulting channel on inputs $\rho_M\otimes\omega_O$ tests only that preparation. Keeping the order input explicit allows the resource analysis to track who prepares it and whether an encoding could send information through the control.
