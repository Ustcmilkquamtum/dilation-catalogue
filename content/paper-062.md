## Where the protocol uses the dilation

The partial expectation theorem starts from a Hermiticity-preserving map $\mathcal L=\sum_i\lambda_i\mathcal E_i$ with real weights. The completely positive branches sum without weights to a channel $\mathcal E$. A dilation $V$ of this sum and an environment observable $Z$ satisfy

$$
\operatorname{Tr}[(A\otimes Z)V\rho V^\dagger]=\operatorname{Tr}[A\mathcal L(\rho)] .
$$

For environment measurement effects $P_i$ realizing the branches, the observable is $Z=\sum_i\lambda_i P_i$. Assigning weight $\lambda_i$ to outcome $i$ gives the same expectation.

[Original paper, arXiv:1409.2237v1](https://arxiv.org/abs/1409.2237v1)

## Cost of supplying the dilation

Every square channel of dimension $d$ can be the unweighted sum, even with a single branch. The construction makes $V$ available before choosing $A$ or measuring $Z$. Two calls to that same $V$ allow arbitrary processing of the first outputs with a reference before a second input. A universal implementation from ordinary calls to $\mathcal E$ therefore needs $\Omega(d^2)$ queries in the worst case for fixed joint error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Tracing out the label would give every branch weight one. The apparatus instead associates the recorded label with the appropriate signed contribution.
