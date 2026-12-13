## Where the protocol uses the dilation

Borras and Marvian specify the normalized jump as $V|\psi\rangle=\sum_\mu|\mu\rangle K_\mu|\psi\rangle$. Their characterization of the generators explains its range. For any channel $\mathcal R$ with Kraus operators $K_\mu$, choose $L_\mu=\sqrt{\Gamma}K_\mu$. Then $\sum_\mu L_\mu^\dagger L_\mu=\Gamma I$ and the dissipative part of the generator is $\Gamma(\mathcal R-\operatorname{id})$.

[Original paper, arXiv:2509.10425v2](https://arxiv.org/abs/2509.10425v2) · [Earlier version, arXiv:2509.10425v1](https://arxiv.org/abs/2509.10425v1)

## Cost of supplying the dilation

The normalization of the generator thus allows an arbitrary jump channel $\mathcal R$ on $d$ dimensions. Preparing a fresh index register at each jump gives two uses of the same $V$. The first index can stay in memory while the system propagates. To supply these calls at fixed joint error $0<\varepsilon<1/2$ for every intervening operation, a circuit needs $\Omega(d^2)$ ordinary queries to $\mathcal R$ in the worst case.

In Fig. 1(b), the two index registers serve as the environments exchanged after the second jump. One intervening query then gives the switch, ruling out finite exact supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The algorithm starts from operator encodings that provide information about the jump operators. If the index is immediately discarded, one ordinary call to $\mathcal R$ already implements that reduced jump. The extra cost attaches to making the full coherent jump available for reuse.
