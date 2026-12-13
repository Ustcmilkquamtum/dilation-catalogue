## Where the protocol uses the dilation

The quantum protocol model replaces each local operation by an isometry and retains its environment. To infer receipt, Alice prepares $(|00\rangle+|11\rangle)_{XX'}/\sqrt2$ and runs the protocol on $X$. She uses $X'$ to control a unitary on her accumulated registers, then applies a Hadamard and reads $X'$. The interference depends on the overlap of the two transformed branches.

[Original paper, arXiv:2612.11461v1](https://arxiv.org/abs/2612.11461v1)

## Cost of supplying the dilation

Isolate a single local map with equal input and output dimension $d$. The model permits arbitrary maps and sufficient private space for all Kraus labels. Apply the same isometry twice. The first environment can remain in memory while an arbitrary operation on all available registers prepares the second input. A provider using only the reduced local map needs $\Omega(d^2)$ queries in the worst case at fixed joint error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Bob’s separate strategy first resolves the receipt flag. After an erasure he discriminates the conditional states $\rho_B^{0,0}$ and $\rho_B^{1,0}$ using the remaining registers. Both tests use local records.
