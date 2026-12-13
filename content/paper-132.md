## Where the protocol uses the dilation

In the bipartite switch example of Baumann and colleagues, the clock readings $(3,2)$ and $(2,3)$ distinguish the two branches. At $(5,5)$ the system has undergone

$$
|0\rangle\langle0|\otimes U_BU_A+|1\rangle\langle1|\otimes U_AU_B.
$$

Each laboratory can represent a noisy local operation by keeping a private memory alongside the target.

[Original paper, arXiv:2105.02304v2](https://arxiv.org/abs/2105.02304v2) · [Earlier version, arXiv:2105.02304v1](https://arxiv.org/abs/2105.02304v1)

## Cost of supplying the dilation

Focus on laboratory $A$. Initializing its memory in $|0\rangle$ restricts its unitary to $V_A=U_A(I\otimes|0\rangle)$. Tracing out that memory allows any channel on a $d$-dimensional target. A reusable laboratory gate exposes the memory and accepts a fresh one on the next call. The first memory can remain in a reference throughout the later interaction. Requiring fixed joint error $0<\varepsilon<1/2$ for two successive calls through arbitrary intervening operations with memory costs $\Omega(d^2)$ ordinary queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The clock construction assumes access to these local actions. Its pure history can therefore include the information lost in a description by reduced channels.
