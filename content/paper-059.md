## Where the protocol uses the dilation

In the holographic matrix product state algorithm, Foss-Feig and colleagues complete a right-canonical tensor to a unitary $U$. With bond $B$ and physical site $P$, write $K_\sigma$ for the bond-channel Kraus operators, so $\sum_\sigma K_\sigma^\dagger K_\sigma=I$. The initialized columns obey

$$
U(|\psi\rangle_B|0\rangle_P)=\sum_\sigma K_\sigma|\psi\rangle_B|\sigma\rangle_P .
$$

The circuit reads $P$ in the eigenbasis of the chosen spin observable. Resetting $P$ frees the same qubits for a later site.

[Original paper, arXiv:2005.03023v1](https://arxiv.org/abs/2005.03023v1)

## Cost of supplying the dilation

Write $d=\dim B$. If $P$ has at least $d^2$ levels, each channel on $B$ has a Kraus representation that fits the tensor. Apply the same gate twice with a fresh physical site each time. Keeping the first site allows an arbitrary intervention on the bond, site and memory before the next input. Matching the resulting joint states at fixed error $0<\varepsilon<1/2$ costs $\Omega(d^2)$ ordinary bond queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

A fixed two-level site limits the Kraus rank to two. The unrestricted bound therefore depends on site capacity as well as bond dimension. The number of measurements needed for a particular correlation depends on the observable and the sampling protocol.
