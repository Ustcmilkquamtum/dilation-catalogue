## Where the protocol uses the dilation

In the extension of oblivious quantum control to nonunitary channels, Xu and colleagues start with a supplied unitary $U$ and an ancilla $a$ in $|0\rangle$. The controlled circuit applies either the identity or $U$, then discards $a$. With control $1$ active and control $0$ idle, an input block $X$ in position $10$ becomes $\langle0|_a U|0\rangle_a X$.

[Original paper, arXiv:2505.14519v1](https://arxiv.org/abs/2505.14519v1)

## Cost of supplying the dilation

The input resource also permits running $U$ unconditionally. Initializing a fresh ancilla each time and keeping it at the output yields two uses of $V=U(I\otimes|0\rangle_a)$. For arbitrary reduced channels on $d$ dimensions, furnishing these uses with fixed joint error $0<\varepsilon<1/2$ through every intervening operation with memory takes $\Omega(d^2)$ ordinary queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

An output rotation on $a$ can change the selected matrix element while preserving the channel. A subroutine supplied as circuit code settles that choice. For the identity channel, for instance, a gate that flips the ancilla makes the interference vanish, whereas leaving the ancilla unchanged preserves it.
