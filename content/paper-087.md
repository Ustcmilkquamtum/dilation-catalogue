## Where the protocol uses the dilation

In the controlled-unitary construction of Broadbent, Gutoski and Stebila, a circuit $U$ acts on sender data $A$, receiver data $B$ and a clean register $E$. The public channel returns

$$
\Phi(\rho)=\operatorname{Tr}_{AE}[U(\rho\otimes\lvert0\rangle\langle0\rvert_E)U^\dagger].
$$

Before authentication, the compiler adds a control that selects $U$ or the identity on all three registers.

[Original paper, arXiv:1211.1080v1](https://arxiv.org/abs/1211.1080v1)

## Cost of supplying the dilation

Take $A$ trivial and let $B$ have dimension $d$. With the control on and $E$ fresh, the gate gives the full isometry $B\to BE$ for an arbitrary square channel. Two uses of the same gate let a tester keep the first workspace and prepare the second input by any operation with memory. Even this restriction of the control requires $\Omega(d^2)$ ordinary queries to $\Phi$ in the worst case at fixed high joint accuracy.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The real sender enables the computation. The simulator disables it and uses teleportation to insert an ideal evaluation. The compiler has the circuit description needed for this distinction. The recipient of the completed one-time program receives a single evaluation opportunity.
