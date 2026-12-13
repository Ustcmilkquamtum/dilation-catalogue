## Where the protocol uses the dilation

Hoover, Persiano and Yeo specify the view of a corrupted coalition after each round of a multiparty protocol. In the purified protocol every party implements its local map by an isometry, sends the same message registers and keeps whatever it would otherwise discard. For a coalition $S$, let $W_S^{(j)}$ collect all registers it holds after round $j$, including retained environments. If $\bar\rho^{(j)}$ is the joint state of the purified execution, its view is

$$
\operatorname{View}^{\,j}_S
 =\operatorname{Tr}_{W_{\bar S}^{(j)}}\bar\rho^{(j)}_{W_S^{(j)} W_{\bar S}^{(j)} R}.
$$

The reference $R$ can be entangled with the inputs and remains in the comparison. The local environments enter through $W_S^{(j)}$. Thus an adversary may exploit correlations with its own earlier workspace even in a round whose outgoing message looks honest.

[Original paper, v1, “Purified protocols” and definition of statistical specious security](https://arxiv.org/abs/2611.04052v1)

## Cost of supplying the dilation

Isolate one party’s operation in one round. To supply it coherently for two successive inputs, a circuit must let the user retain its first environment while preparing the second input. With a common dilation this allows the controlled exchange in Fig. 1(b). On arbitrary unknown $d$-dimensional channels the cost of that access is $\Omega(d^2)$ ordinary queries in the worst case at fixed high joint accuracy. Exact universal supply is impossible with finitely many queries.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Keeping these environments leaves the dimensions of all transmitted registers unchanged. Discarding them reproduces the original execution, so the purified protocol has the same communication and correctness error. Its privacy test is stronger than a comparison of the visible messages because the coalition’s retained registers must be simulated at each round. The estimate above counts calls to an unknown local channel. The paper separately counts qubits transmitted between parties and oracle operations in its random-oracle model.

[Original paper, v1, protocol resources and round-by-round security definition](https://arxiv.org/abs/2611.04052v1)
