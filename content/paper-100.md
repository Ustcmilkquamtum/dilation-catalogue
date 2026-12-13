## Where the protocol uses the dilation

Ticozzi and Viola decompose the environment as $(M\otimes F)\oplus R$ in their controllability theorem for channels of bounded Kraus rank. With exact initialization, the occupied sector has state $\lvert0\rangle\langle0\rvert_M\otimes\rho_F$. Joint control implements $W_{SE}=(U_{\mathcal T}\otimes I_F)\oplus I_{SR}$. The spectator $F$ factors out, leaving $U_{\mathcal T}$ acting on the system and the pure subsystem $M$.

[Original paper, arXiv:1704.01486v1](https://arxiv.org/abs/1704.01486v1)

## Cost of supplying the dilation

A register $M$ of dimension $d^2$ accommodates every channel on a system of dimension $d$. Prepare $M$ afresh for each of two uses of the same embedded gate. A tester may store its first output and process the system and memory arbitrarily before the second use. Supplying the joint action at fixed high accuracy requires $\Omega(d^2)$ ordinary queries to the reduced system channel in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The subsystem construction explains how a builder with joint unitary control can use a mixed bath. The query cost isolates the information needed to supply the interaction itself. Imperfect initialization of $M$ introduces a separate error in the reduced dynamics.
