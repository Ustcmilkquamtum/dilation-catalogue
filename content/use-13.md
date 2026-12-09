## Where the protocol uses the dilation

Pereg’s relay channel takes Alice’s input $A$ and the relay input $D$. It returns $B$ to the destination and $E$ to the relay. In the isometric case the entire link is a dilation of the destination’s marginal $\mathcal L_{AD\to B}$. Retaining both inputs in the channel definition gives

$$
\begin{aligned}
 V&:AD\to BE,\\
\mathcal L(\rho_{AD})&=\operatorname{Tr}_E[V\rho_{AD}V^\dagger],\\
\mathcal L^c(\rho_{AD})&=\operatorname{Tr}_B[V\rho_{AD}V^\dagger].
\end{aligned}
$$

The relay sends $D_i$ before receiving $E_i$. Its next encoding map can act on $E_i$ and its retained memory to prepare $D_{i+1}$. An ordinary call to the destination’s marginal has already discarded the input that this next map uses.

[Pereg, v2, “Channel Model,” strictly causal encoding maps, and “Stinespring Dilation” in the decode-forward analysis](https://arxiv.org/abs/2411.16263v2)

## Cost of supplying the dilation

The query comparison concerns implementing the joint relay coupling so that both outputs of the first call are available before a second call. A universal provider of this service includes square channels with $d=\dim A\,\dim D=\dim B$. For that family, connecting the two calls around an intervening channel gives the switch with one additional query. Exact deterministic supply is impossible with finite queries, and fixed high joint accuracy requires $\Omega(d)$ ordinary queries in the worst case. The dimension counts both inputs even though only the relay adapts its input to earlier outputs.

[Supplement, Sec. S4, Eqs. (113)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

Pereg bounds the rate at which a message can reach the destination when the relay decodes and forwards information. In the isometric example the achievable expression contains $\min\{H(B)_\omega,H(E)_\omega\}$, optimized over the prescribed input ensemble. Both entropies refer to outputs of the supplied joint link. Bits per use quantify what the relay can transmit with that link, while ordinary queries quantify what it takes to provide the link starting from the destination’s marginal.

