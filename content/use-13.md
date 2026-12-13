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

The relay can adapt its next input to its previous output. To supply the full coupling on demand, a circuit must release both outputs before accepting the next joint input. Two such uses of the same isometry can surround one intervening channel call. On arbitrary channels with $d=\dim A\,\dim D=\dim B$, the resulting switch rules out finite exact supply and requires $\Omega(d^2)$ ordinary queries in the worst case at fixed high joint accuracy. The dimension includes both inputs to the link.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Pereg bounds the rate at which a message can reach the destination when the relay decodes and forwards information. In the isometric example the achievable expression contains $\min\{H(B)_\omega,H(E)_\omega\}$, optimized over the prescribed input ensemble. Both entropies refer to outputs of the supplied joint link. Bits per use quantify what the relay can transmit with that link, while ordinary queries quantify what it takes to provide the link starting from the destination’s marginal.
