## Where the protocol uses the dilation

In their extension to general attacks, Guskind and Krawec let the relay process all $2N$ returning qubits together. On a basis input $i,j$ and initial memory $\lvert c_{ij}\rangle$, the output is $\sum_{m\in\{0,1,2,3\}^N}\lvert m\rangle_C\lvert f^m_{ij}\rangle_E$. Measuring $C$ produces a single string for both users. Each symbol has four possible values corresponding to the honest Bell announcement.

[Original paper, arXiv:2111.01627v1](https://arxiv.org/abs/2111.01627v1)

## Cost of supplying the dilation

Choose the initial vectors $\lvert c_{ij}\rangle$ identical. The two incoming blocks together and $C$ each have dimension $d=4^N$. With free choice of the private output, every square channel to the unmeasured $C$ is possible. A tester can retain $E$ and use any joint operation to prepare a new block for the same gate. Fixed high joint accuracy for both calls costs $\Omega(d^2)$ ordinary queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

In one reconciliation mode Bob flips a raw bit precisely when the relay reports 2 or 3. This rule uses the classical string. Reconstructing the relay's gate also requires the quantum correlations with the memory left after each possible announcement.
