## Where the protocol uses the dilation

Das, Goswami and Pandey start with a bipartite channel $\mathcal N:A'B'\to AB$ and its broadcast isometry $V:A'B'\to ABE$. For a pure input $\lvert\psi\rangle_{RA'B'}$, Ash, Bob and Eve receive $A,B,E$ of the state

$$
\lvert\omega\rangle_{RABE}=(I_R\otimes V)\lvert\psi\rangle_{RA'B'} .
$$

Ash’s share $A$ is to be relocated to Eve, who already holds $E$. Bob keeps $B$. The protocol compares the joint output to the same state with the $A$ register relabeled at Eve, uniformly over inputs entangled with $R$. Thus replacing the broadcast by its $AB$ marginal would discard part of Eve’s input before merging even begins.

[Original paper, v2, “Conditional quantum channel merging” and the converse on entanglement gain](https://arxiv.org/pdf/2410.01740v2)

## Cost of supplying the dilation

The merging protocol acts on a parallel block $V^{\otimes m}$. A device supplying $V$ on demand also releases $ABE$ after one call, in time to choose the next input $A'B'$. The switch construction uses precisely that timing. From $q$ ordinary calls to an arbitrary unknown $\mathcal N$, such a two-call device would simulate the switch using $q+1$ queries. Hence exact universal supply is impossible with finitely many queries, and fixed high joint accuracy requires $\Omega(d)$ in the worst case for the subfamily $\dim(A'B')=\dim(AB)=d=2^n$.

[Supplement, Sec. S4, Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

Once the block is available, the participants use one-way classical communication and shared entanglement. If they begin with Schmidt rank $k$ and finish with rank $l$, the net gain is $(\log_2 l-\log_2 k)/m$ ebits per channel use. The paper gives a weak converse on this rate in terms of a regularized conditional entropy. It is the sequential supply of the joint broadcast output that incurs the ordinary-query cost.
