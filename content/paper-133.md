## Where the protocol uses the dilation

In the optical construction by He, Bergou and Wang, a single photon occupies a superposition of input modes. Before dephasing, the network produces a column of amplitudes with one block $A_i|\psi\rangle$ per terminal group. Labeling the blocks by a register $E$ gives $V|\psi\rangle=\sum_i A_i|\psi\rangle|i\rangle_E$.

[Original paper, arXiv:quant-ph/0609232v7](https://arxiv.org/abs/quant-ph/0609232v7)

## Cost of supplying the dilation

For trace-preserving operations $\sum_i A_i^\dagger A_i=I$, so this column is an isometry. With $d$ modes per group and up to $d^2$ groups it covers every channel on a $d$-level input. Sending a second photon through the same network with vacant auxiliary modes supplies the same column again. The next input may depend on all the first photon’s rails. Joint accuracy through arbitrary processing of the first output and a memory requires $\Omega(d^2)$ ordinary channel queries in the worst case at fixed error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Interfering two groups before dephasing can reveal terms $A_i\rho A_j^\dagger$ with $i\ne j$. The terminal dephasing step removes precisely those terms. A detector that reports only the occupied group tests a smaller part of the optical transformation.
