## Where the protocol uses the dilation

Wilde and colleagues relate measurement compression to state redistribution. Starting with a purification $\lvert\psi\rangle_{RAB}$, Alice applies $U_{\mathcal N}\colon A\to B'E$ locally. The resulting state $(I_R\otimes U_{\mathcal N}\otimes I_B)\lvert\psi\rangle$ has both $B'$ and $E$ at Alice's site. Redistribution moves $B'$ to Bob while preserving the correlations with $R$, $B$ and $E$.

[Original paper, arXiv:1206.4121v1](https://arxiv.org/abs/1206.4121v1) · [Related source, arXiv:quant-ph/0611008v1](https://arxiv.org/abs/quant-ph/0611008v1)

## Cost of supplying the dilation

Alice's local gate precedes communication. With $\dim A=\dim B'=d$ its marginal can be any square channel. A supplier can expose the first $B'E$, allow any operation on those registers and memory, then accept a new input to the same gate. Simulating both calls from queries that return only $B'$ requires $\Omega(d^2)$ queries in the worst case at fixed high joint accuracy.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The communication rate can reach half the conditional mutual information between $B'$ and $R$ given $B$, with sufficient entanglement. Bob's existing information enters that rate.
