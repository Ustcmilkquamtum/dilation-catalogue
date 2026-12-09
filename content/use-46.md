## Where the protocol uses the dilation

Hoover, Persiano and Yeo specify the view of a corrupted coalition after each round of a multiparty protocol. In the purified protocol every party implements its local map by an isometry, sends the same message registers and keeps whatever it would otherwise discard. For a coalition $S$, let $W_S^{(j)}$ collect all registers it holds after round $j$, including retained environments. If $\bar\rho^{(j)}$ is the joint state of the purified execution, its view is

$$
\operatorname{View}^{\,j}_S
 =\operatorname{Tr}_{W_{\bar S}^{(j)}}\bar\rho^{(j)}_{W_S^{(j)} W_{\bar S}^{(j)} R}.
$$

The reference $R$ can be entangled with the inputs and remains in the comparison. The local environments enter through $W_S^{(j)}$. Thus an adversary may exploit correlations with its own earlier workspace even in a round whose outgoing message looks honest.

[Original paper, v1, “Purified protocols” and definition of statistical specious security](https://arxiv.org/abs/2611.04052v1)

## Cost of supplying the dilation

Consider furnishing one party’s round operation to a user with only ordinary calls to its unknown reduced channel. A user of the coherent device can keep the first joint output in memory and choose a subsequent input before calling the same implementation again. This gives exactly the access needed to place an intervening channel in Fig. S2(b). With one extra query to that intervening channel, a supplier of the two calls becomes a switch simulator. On arbitrary channels acting on a $d$-dimensional system, exact supply is impossible with finitely many ordinary queries. The high-accuracy worst-case cost of the pair grows at least linearly in $d$.

[Supplement, Eqs. (113)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

Keeping these environments leaves the dimensions of all transmitted registers unchanged. Discarding them reproduces the original execution, so the purified protocol has the same communication and correctness error. Its privacy test is stronger than a comparison of the visible messages because the coalition’s retained registers must be simulated at each round. The estimate above counts calls to an unknown local channel. The paper separately counts qubits transmitted between parties and oracle operations in its random-oracle model.

[Original paper, v1, protocol resources and round-by-round security definition](https://arxiv.org/abs/2611.04052v1)
