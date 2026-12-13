## Where the protocol uses the dilation

Das, Goswami and Pandey start with a bipartite channel $\mathcal N:A'B'\to AB$ and its broadcast isometry $V:A'B'\to ABE$. For a pure input $\lvert\psi\rangle_{RA'B'}$, Ash, Bob and Eve receive $A,B,E$ of the state

$$
\lvert\omega\rangle_{RABE}=(I_R\otimes V)\lvert\psi\rangle_{RA'B'} .
$$

Ash’s share $A$ is to be relocated to Eve, who already holds $E$. Bob keeps $B$. The protocol compares the joint output to the same state with the $A$ register relabeled at Eve, uniformly over inputs entangled with $R$. Thus replacing the broadcast by its $AB$ marginal would discard part of Eve’s input before merging even begins.

[Original paper, v2, “Conditional quantum channel merging” and the converse on entanglement gain](https://arxiv.org/pdf/2410.01740v2)

## Cost of supplying the dilation

The merging protocol starts from $V^{\otimes m}$. An on-demand implementation would release $ABE$ before accepting the next $A'B'$. Retaining that first $E$ through an intervening channel query gives the exchange test for the switch. For arbitrary unknown $\mathcal N$ with $\dim(A'B')=\dim(AB)=d$, this sequential access is impossible to supply exactly with finitely many ordinary queries. At fixed high joint accuracy the worst-case cost is $\Omega(d^2)$. A shared Haar rotation attains this order for the sequential pair.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Once the block is available, the participants use one-way classical communication and shared entanglement. If they begin with Schmidt rank $k$ and finish with rank $l$, the net gain is $(\log_2 l-\log_2 k)/m$ ebits per channel use. The paper gives a weak converse on this rate in terms of a regularized conditional entropy. Bob and Eve already hold the entire output block when merging begins.
