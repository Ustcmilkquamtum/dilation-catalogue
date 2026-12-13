## Where the protocol uses the dilation

In Fig. 2(b) of Smith and colleagues, two bond qudits start maximally entangled. One stays untouched. The other repeatedly interacts with a fresh physical site through

$$
U(|\psi\rangle_B|0\rangle_P)=\sum_m A^m|\psi\rangle_B|m\rangle_P.
$$

The left-canonical condition $\sum_m(A^m)^\dagger A^m=I$ makes this column an isometry. The untouched partner and the final bond remain available for fusion.

[Original paper, arXiv:2404.16083v3](https://arxiv.org/abs/2404.16083v3) · [Earlier version, arXiv:2404.16083v1](https://arxiv.org/abs/2404.16083v1)

## Cost of supplying the dilation

The channel acts on the bond of dimension $D$. A site with at least $D^2$ levels can hold the Kraus labels of any bond channel. Apply the same growth gate twice with fresh sites. A user can keep the first site and process it jointly with the bond and a memory before choosing the second input. Supplying this gate from the reduced bond channel at fixed joint error $0<\varepsilon<1/2$ requires $\Omega(D^2)$ ordinary queries in the worst case.

The exchange in Fig. 1(b) now acts on the two emitted sites. One intervening query then gives the switch, ruling out finite exact supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $D^2$-dimensional environment, the optimal cost is $\Theta(D^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Tracing out the environment would discard the very sites being prepared. The block circuit keeps them while a joint measurement connects the boundaries of different blocks. Deterministic fusion uses additional structure in the tensors to correct the measurement outcomes.
