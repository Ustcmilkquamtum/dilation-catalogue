## Where the protocol uses the dilation

In the reconstruction circuit of Sahil and Sohail, one probe branch applies a known $U_S$. The other applies $U_{SE}$ to the input $|j\rangle$ and a fresh environment $|\xi\rangle$. Resolving system row $i$ and environment result $k$ while measuring probe $X$ and $Y$ gives a complex correlation proportional to $\langle i|A_k|j\rangle$, where $A_k=\langle k|U_{SE}|\xi\rangle$. The reference overlaps must be nonzero.

[Original paper, arXiv:2510.07789v1](https://arxiv.org/abs/2510.07789v1)

## Cost of supplying the dilation

Preparing the probe in its active branch exposes the entire forward interaction. With $d$ system levels and enough environment levels, this includes every square channel. Even furnishing two successive forward calls to the same interaction, with arbitrary intervening processing and memory, costs $\Omega(d^2)$ ordinary queries in the worst case at fixed joint error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Rotating the environment can mix the Kraus operators without changing the reduced channel. The apparatus and phase reference give meaning to each reconstructed entry. Access to a common randomly rotated dilation alone would leave the physical labels unspecified.
