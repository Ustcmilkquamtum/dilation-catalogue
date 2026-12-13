## Where the protocol uses the dilation

For independent auxiliary preparations, the treatment of nonunitary signals assigns event $k$ a joint unitary $V_{k,\theta}$ and a fresh $|0\rangle_{E_k}$. Its matrix elements are

$$
K_{k,\theta}^{(\mu)}=\langle\mu|V_{k,\theta}|0\rangle .
$$

The reduced channel sums $K^{(\mu)}\rho K^{(\mu)\dagger}$ over $\mu$. The inactive arm leaves $E_k$ in $|0\rangle$, so only $K^{(0)}$ overlaps the reference in the interference term.

[Original paper, arXiv:2609.28066v1](https://arxiv.org/abs/2609.28066v1)

## Cost of supplying the dilation

Select the active arm at one fixed event and parameter value. The full gate, with enough auxiliary levels, can realize any square channel of dimension $d$. Two uses of this same gate on fresh auxiliaries support arbitrary processing of the first outputs with a reference between uses. At fixed joint error $0<\varepsilon<1/2$, a universal implementation of those calls takes $\Omega(d^2)$ queries to the reduced signal in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

An environment rotation can change $K^{(0)}$ while keeping the reduced signal unchanged. Predicting a calibrated fringe therefore depends on the chosen implementation.
