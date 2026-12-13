## Where the protocol uses the dilation

The general upper bound on coherence cost starts with an arbitrary channel $\Lambda$ and a realization

$$
\Lambda(\rho)=\operatorname{Tr}_{E'} V(\rho\otimes|\eta\rangle\langle\eta|_E)V^\dagger .
$$

The proof first approximates $V$ on the full system and environment. Its budget depends on the spectral ranges of $H_{\rm tot}$ and $H_{\rm tot}-V^\dagger H_{\rm tot}V$. Preparing the eigenstate $|\eta\rangle$ and discarding $E'$ are free in that accounting.

[Original paper, arXiv:2404.03479v3](https://arxiv.org/abs/2404.03479v3)

## Cost of supplying the dilation

Take equal system dimensions $d$ and enough environmental levels for arbitrary Kraus rank. Supplying the joint gate lets a caller initialize $|\eta\rangle$ afresh twice, keep the first $E'$ and perform any intervening operation with memory. The same $V$ acts both times. At fixed joint error $0<\varepsilon<1/2$, reproducing this access costs $\Omega(d^2)$ ordinary queries to the unknown $\Lambda$ in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The spectral ranges quantify how much coherence a given implementation consumes. The construction accepts general channels at this stage. Gibbs preservation enters when the authors specialize it to thermodynamic processes.
