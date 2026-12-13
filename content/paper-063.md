## Where the protocol uses the dilation

In the hybrid Fewster–Verch model, the system has one worldline and the probe meets it inside the coupling region. A response map on joint observables takes $X$ to $uXu^\dagger$. In the corresponding state description the nonselective update is

$$
\Lambda(\rho)=\operatorname{Tr}_B[u^\dagger(\rho\otimes\tau_B)u] .
$$

The construction specifies both outgoing algebras at the intersection, so a later probe measurement can use $B$.

[Original paper, arXiv:2108.05904v1](https://arxiv.org/abs/2108.05904v1)

## Cost of supplying the dilation

Choose a pure probe state $\tau_B=|0\rangle\langle0|$ and enough levels to accommodate $d^2$ Kraus labels. Varying the joint unitary then covers every channel on a $d$-dimensional system. A reusable implementation permits two applications of the same $u^\dagger$ on fresh probes with arbitrary processing of the first joint output and memory between them. The worst-case query cost from $\Lambda$ alone is $\Omega(d^2)$ at fixed joint error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The intersection supplies a spacetime location for a specified interaction. Recovering access to the outgoing probe from a reduced system box is an additional requirement. A nonselective intervention by itself already has the form of an ordinary channel query.
