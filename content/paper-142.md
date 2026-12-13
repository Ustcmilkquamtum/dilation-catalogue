## Where the protocol uses the dilation

Pellonpää and Tukiainen assign orthogonal apparatus vectors $|i,s\rangle$ to the $r_i$ Kraus operators of each outcome $i$. On the ready state $|\xi\rangle$, their unitary produces $\sum_{i,s}A_{is}|\psi\rangle|i,s\rangle$. A sharp pointer projects onto the span for a given $i$. The finite-dimensional minimum apparatus size is $\sum_i r_i$ for minimal outcome decompositions.

[Original paper, arXiv:1509.08886v1](https://arxiv.org/abs/1509.08886v1)

## Cost of supplying the dilation

Their single-outcome example already includes every channel on a $d$-dimensional system. The pointer then has only one possible result, yet the apparatus can require $d^2$ dimensions. Padding smaller apparatus spaces to this common size and supplying the same interaction twice with fresh ready states exposes both environment outputs. For arbitrary intervening processing with memory, fixed joint error $0<\varepsilon<1/2$ costs $\Omega(d^2)$ ordinary queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

A constant pointer report takes no channel queries at all. The apparatus must additionally deliver the transformed system and keep every amplitude within that single pointer subspace. Its minimum dimension and the query cost of supplying its coupling measure different resources.
