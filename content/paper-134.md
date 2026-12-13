## Where the protocol uses the dilation

In the realization procedure of Attal and colleagues, vertex $j$ selects a unitary $U(j)$ acting on the internal state and a register initialized in $|1\rangle$. Its first column sends $|\psi\rangle|1\rangle$ to $\sum_i B_j^i|\psi\rangle|i\rangle$. The walk dephases the auxiliary register, swaps it with the position register and refreshes it for the next step.

[Original paper, arXiv:1402.3253v1](https://arxiv.org/abs/1402.3253v1)

## Cost of supplying the dilation

Fix $j$ and allow enough outgoing labels for all Kraus operators of a channel on the $d$-dimensional internal space. The only local normalization is $\sum_i(B_j^i)^\dagger B_j^i=I$. Supplying the same gate twice before dephasing lets a caller keep the first label coherently and apply any intervention with memory. At fixed joint error $0<\varepsilon<1/2$ this costs $\Omega(d^2)$ ordinary queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Permuting the labels can redirect the walker while leaving the reduced internal channel unchanged. The transition probability $\operatorname{Tr}(B_j^i\rho(B_j^i)^\dagger)$ depends on the assigned label. A supplied instrument already encodes this assignment and suffices for the dephased step.
