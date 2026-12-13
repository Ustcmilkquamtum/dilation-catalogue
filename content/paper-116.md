## Where the protocol uses the dilation

Ding and colleagues define a quantum strategy on a directed graph. For question $s_i$, player $i$ applies $W_i(s_i)\colon B_i\to O_i\otimes B_{i\to i}$ to a share of the initial state. Here $O_i$ collects systems sent to other players. After the exchange the player measures the retained $B_{i\to i}$ together with all incoming messages.

[Original paper, arXiv:2510.26349v1](https://arxiv.org/abs/2510.26349v1)

## Cost of supplying the dilation

Fix the question and choose $\dim B_i=\dim O_i=d$ at a vertex with an outgoing edge. The model places no upper bound on memory size, so tracing out $B_{i\to i}$ admits any channel from $B_i$ to $O_i$. Across two calls to the same isometry a tester can process the first messages and memory arbitrarily before choosing the second input. The worst-case cost at fixed high joint accuracy is $\Omega(d^2)$ ordinary queries to the outgoing channel.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The graph determines which messages arrive in time to help answer the question. In one play each player uses a particular local operation for a single simultaneous exchange. Its performance depends on the messages that reach that player.
