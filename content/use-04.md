## Where the protocol uses the dilation

Loomis and Crutchfield implement a channel $\mathcal E$ on a system $S$ of average state $\rho_S$. A clean auxiliary register $A$ participates in the coupling and stays available until erasure. Writing $V\lvert\psi\rangle=U(\lvert\psi\rangle\lvert0\rangle_A)$ gives

$$
\rho'_{SA}=V\rho_S V^\dagger,\qquad
\rho'_S=\operatorname{Tr}_A\rho'_{SA}=\mathcal E(\rho_S).
$$

The protocol erases $A$ while preserving $S$. The side information available for erasure is determined by the joint state in the first equality.

[Loomis and Crutchfield, v1, derivation of the single-shot Landauer bound following the erasure bound](https://arxiv.org/abs/1911.00998v1)

## Cost of supplying the dilation

The coupling produces $SA$ before erasure. A device that makes this output available on demand lets the user keep the first $A$ and prepare a new input for the same coupling. Placing a second channel between those two calls gives the switch with one extra query. For arbitrary unknown channels on a $d$-dimensional $S$, exact universal supply is impossible at finite cost. The two forward calls require $\Omega(d^2)$ ordinary queries in the worst case at fixed high joint accuracy. A common Haar rotation attains this order when the choice of dilation is free.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The conditional smooth max-entropy of $A$ given $S$ bounds the work of the erasure step. In the independent-copy limit the resulting work per use approaches $k_{\mathrm B}T\ln 2\, [S(\rho_S)-S(\rho'_S)]$, with entropies in bits. Once the coupling has prepared the joint state, the erasure work depends on the correlations between the auxiliary register and the system.
