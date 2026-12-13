## Where the protocol uses the dilation

Allen and colleagues decompose the source space as $\mathcal H_A=\bigoplus_i(\mathcal H_{A_i^L}\otimes\mathcal H_{A_i^R})$. In sector $i$ a unitary $V_i$ couples $A_i^L$ to a zero ancilla $\lambda_B$, while $W_i$ couples $A_i^R$ to $\lambda_C$. Combining the sectors produces block unitaries satisfying $VW=WV$. Each acts trivially on the other auxiliary input.

[Original paper, arXiv:1609.09487v1](https://arxiv.org/abs/1609.09487v1) · [Related source, arXiv:1906.10726v1](https://arxiv.org/abs/1906.10726v1)

## Cost of supplying the dilation

Select a sector and consider its left factor alone. For $\dim A_i^L=\dim B=d$, the construction admits every channel to $B$ and allows $\lambda_B$ large enough for all sectors. Reinitializing $\lambda_B$ twice gives successive calls to the same $V_i$ with arbitrary processing of the first joint output and memory in between. Supplying the two calls from the reduced left channel requires $\Omega(d^2)$ queries in the worst case at fixed joint error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Commutation lets either interaction be placed last, making the absence of influence from $\lambda_C$ to $B$ and from $\lambda_B$ to $C$ explicit. Conditional independence constrains the assembled network. The query cost arises in supplying one unrestricted local interaction.
