## Where the protocol uses the dilation

Loomis and Crutchfield implement a channel $\mathcal E$ on a system $S$ of average state $\rho_S$. A clean auxiliary register $A$ participates in the coupling and stays available until erasure. Writing $V\lvert\psi\rangle=U(\lvert\psi\rangle\lvert0\rangle_A)$ gives

$$
\rho'_{SA}=V\rho_S V^\dagger,\qquad
\rho'_S=\operatorname{Tr}_A\rho'_{SA}=\mathcal E(\rho_S).
$$

The protocol erases $A$ while preserving $S$. The side information available for erasure is determined by the joint state in the first equality.

[Loomis and Crutchfield, v1, derivation of the single-shot Landauer bound following the erasure bound](https://arxiv.org/abs/1911.00998v1)

## Cost of supplying the dilation

A device that supplies this coupling for arbitrary inputs can release $SA$ after the first call and accept a second input prepared using that output. Two such calls to the same dilation can flank another channel in the switch circuit. Consequently, for arbitrary unknown $d$-dimensional channels the exact deterministic device cannot be supplied by finite ordinary queries. At fixed high joint accuracy the number of queries grows at least linearly with $d$ in the worst case. The average state $\rho_S$ enters once a thermodynamic experiment chooses its input.

[Supplement, Sec. S4, Eqs. (113)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

The conditional smooth max-entropy of $A$ given $S$ bounds the work of the erasure step. In the independent-copy limit the resulting work per use approaches $k_{\mathrm B}T\ln 2\, [S(\rho_S)-S(\rho'_S)]$, with entropies in bits. The physical accounting thus starts from an available coupling and prices the restoration of its auxiliary register. Ordinary queries price an earlier resource, the coherent coupling that produces the joint state in the first place.

