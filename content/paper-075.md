## Where the protocol uses the dilation

Garg, Yuen and Zhandry enlarge the adversary’s private register to retain systems that an attack would discard. In the Carter–Wegman construction the simulator copies the message and tag coherently in the computational basis, applies the attack unitary $V$ to the copy and side information, then checks agreement with the originals. In the unitary-design construction it applies $V$ to half of a fresh maximally entangled pair and the side information.

[Original paper, arXiv:1607.07759v1](https://arxiv.org/abs/1607.07759v1)

## Cost of supplying the dilation

Before either check, the attack can be any completely positive trace-preserving map on a joint input of dimension $d$ with equal output dimension. Use the same $V$ twice with fresh private ancillas. Keeping all first outputs permits arbitrary processing with a reference before the next input. Supplying this access from ordinary attack queries requires $\Omega(d^2)$ queries in the worst case at fixed joint error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The agreement check can depend on the copied string. Projection back onto the entangled pair instead selects $N^{-1}\sum_y\langle y|V|y\rangle$ for an $N$-dimensional authenticated register. This acts on side information alone and leaves the actual authenticated state untouched.
