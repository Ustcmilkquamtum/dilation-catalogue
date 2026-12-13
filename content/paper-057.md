## Where the protocol uses the dilation

In the channel–state construction, a unitary $U_{x,t}$ acts on neighboring qudits $x,x+1$ and a fresh environment at time $t$. Its action with the environment in $|0\rangle$ defines the local tensor

$$
T_{x,t}|\psi\rangle=\sum_a K^{x,t}_a|\psi\rangle_{x,x+1}|a\rangle_{E_{x,t}} .
$$

Both system wires continue through the brickwork circuit. The environmental wire becomes a physical site at the corresponding position in the two-dimensional network.

[Original paper, arXiv:2511.19612v1](https://arxiv.org/abs/2511.19612v1) · [Related source, arXiv:2511.19597v2](https://arxiv.org/abs/2511.19597v2)

## Cost of supplying the dilation

Choose one local gate and let $d$ be the dimension of its input pair. An environment with $d^2$ levels admits all channels on that pair. Run that same tensor twice on fresh environments. Between calls the experimenter can manipulate the first site together with the pair and a memory in any way. At fixed joint error $0<\varepsilon<1/2$ this costs $\Omega(d^2)$ ordinary local queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

For two $b$-level qudits the relevant dimension is $b^2$, independent of the chain length. Discarding the emitted sites reproduces the chain dynamics while losing the state being prepared.
