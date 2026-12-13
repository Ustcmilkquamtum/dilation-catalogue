## Where the protocol uses the dilation

Lederman and Pereg enlarge each letter encoder $\mathcal F^{(x)}\colon G_1\to A'$ to an isometry $F^{(x)}\colon G_1\to A'A_0$. Their code first selects a sequence of letters for the base message. Alice then applies the modulation $U(\gamma)$ for the extra message to the whole block $(A'A_0)^n$. Only after this operation does the augmented wiretap channel discard $A_0^n$.

[Original paper, arXiv:2401.12861v1](https://arxiv.org/abs/2401.12861v1) · [Related source, arXiv:2112.09227v1](https://arxiv.org/abs/2112.09227v1)

## Cost of supplying the dilation

Fix one letter $x$ and take $\dim G_1=\dim A'=d$. Its encoding channel is unrestricted. Two uses of this same gate allow arbitrary processing of the first $A'A_0$ and a reference before choosing the next input. This includes keeping $A_0$ coherent until after both calls. At fixed high joint accuracy this requires $\Omega(d^2)$ ordinary queries to the letter encoder in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Tracing out $A_0$ at the encoder would leave Alice fewer registers on which to implement the modulation. Retaining it makes the entire enlarged input available until transmission. The cost of obtaining that gate is distinct from the rates Bob can decode with and without his entanglement share.
