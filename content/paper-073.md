## Where the protocol uses the dilation

The covariance algorithm assumes a unitary $W$ from $AE'$ to $BE$. With a maximally entangled pair $|\Phi\rangle_{RA}$ the verifier prepares

$$
|\Psi\rangle_{RBE}=(I_R\otimes W)(|\Phi\rangle_{RA}|0\rangle_{E'}) .
$$

The test asks about symmetry of $RB$ under $\overline{U}_R(g)\otimes V_B(g)$. The prover acts on $E$ to supply the additional registers used in this test.

[Version used here, Testing symmetry on quantum computers (arXiv:2105.12758v1)](https://arxiv.org/abs/2105.12758v1) by LaBorde and Wilde

## Cost of supplying the dilation

The circuit specifies $W$ for all inputs. Take equal dimensions $d$ for $A$ and $B$, allowing arbitrary Kraus rank. Two calls to the same $W$ with fresh $E'$ permit an arbitrary operation on the first $RBE$ before the second input is prepared. At fixed joint error $0<\varepsilon<1/2$ a universal provider of these calls requires $\Omega(d^2)$ ordinary channel queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

An ordinary query on half an entangled pair already prepares the normalized Choi state on $RB$. The extra output $E$ enables the prover’s intervention.
