## Where the protocol uses the dilation

Bisio and colleagues construct a sequential network from the Choi operators $C^{(k)}$ of its successive prefixes. Their minimal-memory theorem gives the first isometry $V^{(1)}\colon H_0\to H_1\otimes H_{A_1}$ with $\dim H_{A_1}=\operatorname{rank}C^{(1)}$. The other party receives $H_1$. The entire register $A_1$ enters the next local gate together with the next incoming message.

[Original paper, arXiv:1006.1780v1](https://arxiv.org/abs/1006.1780v1)

## Cost of supplying the dilation

At the first round the normalization condition is just $\operatorname{Tr}_{H_1} C^{(1)}=I_{H_0}$. Taking both message dimensions equal to $d$ therefore includes every square channel. A provider of the first gate can run it twice, allowing arbitrary manipulation of the first memory and message between uses. Padding the minimal memory to a common output space leaves the test intact. Fixed high joint accuracy costs $\Omega(d^2)$ ordinary queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The two calls repeat the opening gate of the strategy. Later rounds in a single execution generally apply different isometries. Given the prefix matrices, the construction identifies how much memory to carry forward. Recovering the gate from the first message channel alone requires access to correlations erased by tracing out that memory.
