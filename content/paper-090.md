## Where the protocol uses the dilation

Guskind and Krawec purify the server's instrument in their reduction to an entanglement-based protocol. The returning block $T$ and an initial memory $E$ enter an isometry $TE\to ME'$. On an input string $a$ its output has the form $\sum_{m\in\{+,-\}^N}\lvert m\rangle_M\lvert F_{a,m}\rangle_{E'}$. Reading $M$ selects the report to Alice and a conditional private state.

[Original paper, arXiv:2210.16427v1](https://arxiv.org/abs/2210.16427v1)

## Cost of supplying the dilation

Take the initial memory independent of the signal and fixed in a pure state. The input block and the coherent message register both have dimension $d=2^N$. With unrestricted $E'$ the channel from $T$ to $M$ can be arbitrary. The test repeats the same gate before readout and allows arbitrary processing of $ME'$ between calls. Reproducing the joint output costs $\Omega(d^2)$ ordinary queries to that channel in the worst case at fixed high accuracy.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Alice expects a plus sign on a reflected signal and counts a minus sign as noise. The server can use its residual memory to predict the other outcomes. The cost concerns the reusable operation on a whole block. A transcript alone gives neither the private states nor their coherent relation to different reports.
