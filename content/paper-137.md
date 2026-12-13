## Where the protocol uses the dilation

In the construction of unitary power dilations by Buscemi, D’Ariano and Sacchi, $n$ ancillas start in $|\phi\rangle^{\otimes n}$. Each application of $W$ couples the active ancilla to the system by the same unitary $U$ and cycles the ancillas. For $k\le n$, applying $W^k$ and tracing out the entire bank yields $\mathcal E^k(\rho)$.

[Original paper, arXiv:quant-ph/0305180v1](https://arxiv.org/abs/quant-ph/0305180v1)

## Cost of supplying the dilation

A caller with the complete step can undo the known permutation. Keeping the used ancilla and preparing a fresh $|\phi\rangle$ exposes two successive uses of $V=U(|\phi\rangle\otimes I)$. For an unrestricted channel on a $d$-dimensional system, supplying those uses from $\mathcal E$ with fixed joint error $0<\varepsilon<1/2$ through arbitrary intervening operations with memory requires $\Omega(d^2)$ queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Reapplying $U$ to a spent ancilla can feed its correlations back into the system. Cycling avoids this within the chosen horizon. If only the reduced state at step $k$ is required, $k$ successive ordinary channel queries produce it directly.
