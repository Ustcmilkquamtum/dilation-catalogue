## Where the protocol uses the dilation

In the eavesdropping analysis of Bonanome and colleagues, the ballot has $N$ shares of dimension $D>N$. A probe interaction on share 1 produces the state $D^{-1/2}\sum_j\lvert\phi_j\rangle_{E1}\lvert j\rangle^{\otimes(N-1)}$, where $\lvert\phi_j\rangle=U_{E1}\lvert0,j\rangle$. Eve forwards share 1 and keeps $E$ for a later measurement. The remaining shares preserve a reference to the original label.

[Original paper, arXiv:1108.5090v1](https://arxiv.org/abs/1108.5090v1)

## Cost of supplying the dilation

The joint vectors are orthonormal and the probe size is unrestricted. Before imposing the voting check this gives all channels on a share of dimension $d=D$. A reusable implementation couples each incoming share to a fresh probe with the same unitary. A tester may process the entire first output and reference to choose the second input. Even at fixed high joint accuracy this requires $\Omega(d^2)$ queries in the worst case to the channel that returns only the ballot share.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Voters 1 and 2 can project onto $\sum_j\lvert jj\rangle\langle jj\rvert$ and proceed only on agreement. The test records a single decision. Supplying the full interaction preserves even the coherences that a decision about agreement alone would omit.
