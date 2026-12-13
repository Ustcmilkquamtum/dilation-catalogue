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

Keeping $A$ coherent gives Alice the freedom to decide later which instrument to realize. A reusable joint device also lets her retain $A$ through an intervening operation before using the same $V$ again. For arbitrary unknown channels with $\dim C=\dim B=d$, this permits the environment exchange in Fig. 1(b). Finite ordinary queries cannot supply the pair exactly. The worst-case cost at fixed high accuracy is $\Omega(d^2)$, attained for a shared Haar rotation. Selecting a particular instrument additionally requires the POVM in the corresponding environment basis.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Bob reconstructs the subchannels conditioned on Alice’s measurement choices and outcomes. Their compatibility with a common classical description determines the steering question. An apparatus that returns the outcome of a fixed instrument has already made the choice that this steering test leaves to Alice.
