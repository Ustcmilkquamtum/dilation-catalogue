## Where the protocol uses the dilation

Piani considers a channel from $C$ to $B$ and its isometric extension $V:C\to AB$. Alice holds $A$, Bob holds $B$. When Alice chooses a POVM $\{M_a\}$ on $A$, Bob’s subnormalized conditional output is

$$
\begin{aligned}
\Lambda_a(\rho)&=\operatorname{Tr}_A[(M_a\otimes I_B)V\rho V^\dagger],\\
\sum_a\Lambda_a(\rho)&=\operatorname{Tr}_A[V\rho V^\dagger].
\end{aligned}
$$

The second equality follows from $\sum_a M_a=I_A$. The instrument decomposition can therefore change with Alice’s measurement even though Bob’s unconditioned channel stays fixed.

[Piani, v1, “Notation and Definitions,” channel extension and instrument definitions](https://arxiv.org/abs/1411.0397v1)

## Cost of supplying the dilation

To supply the common dilation, an ordinary-query circuit would have to return both registers before Alice chooses her measurement. If that device is available for a second call to the same dilation with an intervening operation on the first output, it supplies the two calls used in the switch reduction. Exact deterministic supply for arbitrary channels is impossible with finitely many queries. At fixed high joint accuracy the worst-case supply cost is $\Omega(d)$ on $d$-dimensional channels.

[Supplement, Sec. S4, Eqs. (113)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

Bob reconstructs the subchannels conditioned on Alice’s measurement choices and outcomes. Their compatibility with a common classical description determines the steering question. The universal supply cost belongs to the apparatus that lets Alice choose how to measure the full environment. An apparatus dedicated to a particular instrument only has to return the corresponding conditional outputs.

