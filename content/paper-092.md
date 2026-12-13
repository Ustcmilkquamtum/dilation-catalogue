## Where the protocol uses the dilation

Heinosaari and Miyadera characterize compatibility by comparing channels under postprocessing. In the state picture their isometric broadcast channel sends $\rho$ to $V\rho V^\dagger$ on $BE$. The first receiver gets $\Lambda(\rho)=\operatorname{Tr}_E(V\rho V^\dagger)$. The other has the complementary channel $\overline{\Lambda}(\rho)=\operatorname{Tr}_B(V\rho V^\dagger)$. Every compatible second marginal has the form $\Gamma\circ\overline{\Lambda}$ for some channel $\Gamma$.

[Original paper, arXiv:1608.01794v1](https://arxiv.org/abs/1608.01794v1)

## Cost of supplying the dilation

Leave the second output unprocessed and let the input and $B$ both have dimension $d$. Every square channel can occupy the first position. If the supplier chooses an isometry at random, both calls must use the same draw. A tester may process $BE$ and a reference arbitrarily before supplying the second input. At fixed high joint accuracy the worst-case cost is $\Omega(d^2)$ ordinary queries to $\Lambda$. For a single hidden Haar rotation of a $d^2$-dimensional environment shared by both calls, the optimal cost is $\Theta(d^2)$ for fixed $0<\varepsilon<1/2$. No finite query budget suffices for exact universal supply.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

For example, a recipient can always ignore $E$ and prepare a constant state. That particular compatible pair takes one ordinary call. For a specified isometry $V$, each compatible marginal can be obtained by a suitable postprocessing $\Gamma$ of $E$. The choice of $\Gamma$ can depend on $V$. A hidden Haar rotation makes the averaged single-use environment marginal maximally mixed, so a prescribed second output requires information about the rotation.
