## Where the protocol uses the dilation

Taghavi, Kosut and Lidar initialize a recovery ancilla $RA$ in $|0\rangle$ and apply $U_R$ to it and the noisy code register. The first $n_C$ columns of $U_R$ stack the recovery matrices $R_r$. Keeping the auxiliary outputs gives $\sum_r R_r|\psi\rangle|r\rangle$ on a pure code input. Tracing out the label $r$ gives the trial recovery used to evaluate the logical gate.

[Original paper, arXiv:0810.2524v1](https://arxiv.org/abs/0810.2524v1) · [Related source, arXiv:quant-ph/0606078v1](https://arxiv.org/abs/quant-ph/0606078v1)

## Cost of supplying the dilation

Set the encoding ancilla dimension $n_{CA}=1$, so the code and logical spaces both have dimension $d$. The relation $m_R=n_{CA}n_{RA}$ allows $d^2$ recovery operators when $n_{RA}=d^2$. This case covers every square recovery channel. Supplying the same trial gate twice from that channel alone, with fresh ancillas and arbitrary intervening operations with memory, costs $\Omega(d^2)$ queries in the worst case at fixed joint error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

This specialization removes encoding redundancy while retaining the gate objective. An optimizer that already stores the matrices can build the column directly. Its best solution may use far fewer recovery operators.
