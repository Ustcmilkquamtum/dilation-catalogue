## Where the protocol uses the dilation

In the bidirected edge summoning protocol, two nonadjacent vertices receive calls. At vertex $i$ an isometry $V^i$ maps the local resource $X_i$ to outgoing shares $Y^{i\to j}$ and a purifying system $E_i$. One share can carry $E_i$. Applying all these isometries in advance prepares the distributed state $(\bigotimes_i V^i)|\Psi\rangle$.

[Original paper, arXiv:2601.15112v1](https://arxiv.org/abs/2601.15112v1)

## Cost of supplying the dilation

Before adjoining $E_i$, let the outgoing shares together have the same dimension $d$ as $X_i$. Their reduced channel is unrestricted. Consider furnishing the local preparation gate from that channel alone. Two successive uses of the same $V^i$, with all shares accessible to an arbitrary operation with memory between uses, require $\Omega(d^2)$ queries in the worst case at fixed joint error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

An uncalled vertex forwards the shares. A called vertex keeps everything and can apply $(V^i)^\dagger$ on the image to recover $X_i$, even when it is entangled with distant sites. The common resource state can thus support different pairs of calls. The reversal uses additional access to the chosen isometry.
