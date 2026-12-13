## Where the protocol uses the dilation

Chen, Bao and Choi couple each noisy qudit to a clean probe by $\lvert\psi,0\rangle\mapsto\sum_\alpha K_\alpha\lvert\psi\rangle\lvert\alpha\rangle$. A probe rotation gives $K'_j=\sum_\alpha u_{j\alpha}K_\alpha$. Unitarity cancels the cross terms in $\sum_j K'_j\rho (K'_j)^\dagger$, yet individual outcomes can select states with different entanglement.

[Original paper, arXiv:2306.17161v2](https://arxiv.org/abs/2306.17161v2)

## Cost of supplying the dilation

The general coupling supplies one probe level per Kraus operator, enough for every channel on a qudit of dimension $d$. Reusing that coupling with fresh probes permits arbitrary processing of the first qudit and probe before the second use. At fixed high accuracy on their joint output this costs $\Omega(d^2)$ ordinary noise queries in the worst case.

The controlled exchange in Fig. 1(b) acts on the two probes before readout. One intervening query then gives the switch, ruling out finite exact supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

For example, dephase half of a Bell pair with $I/\sqrt2,Z/\sqrt2$. Each trajectory remains maximally entangled. A Hadamard rotation of the probe replaces those operators by $\lvert0\rangle\langle0\rvert$ and $\lvert1\rangle\langle1\rvert$, yielding product states in both branches. The averaged density matrix stays the same. This illustrates why the readout matters. A classical simulator given the matrices can change representation directly.
