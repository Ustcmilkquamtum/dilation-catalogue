## Where the protocol uses the dilation

In the mitigation scheme of Zhao and colleagues, the weighted map $\sum_i c_i\mathcal C_i\circ\mathcal N$ should approximate the identity after noise $\mathcal N$. The authors test this condition on half of a maximally entangled state. Each candidate correction uses $U_i$ on the noisy output $B$ and a fresh register $R$ in $|0\rangle$, then discards the auxiliary output $R'$.

[Original paper, arXiv:2609.11327v1](https://arxiv.org/abs/2609.11327v1)

## Cost of supplying the dilation

Fix one candidate with input and output dimension $d$. The allowed choice $\dim R=\dim R'=d^2$ accommodates every square correction channel. Initialize $R$ afresh on each call to $U_i$. A user can keep the first $R'$ and act on it jointly with a memory before choosing the second input. Providing both calls from ordinary access to $\mathcal C_i$ costs $\Omega(d^2)$ queries in the worst case at fixed high joint accuracy.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Training selects the settings of the joint gates. The experiment can reuse those settings whenever it samples a correction. The noise enters the loss through its reduced action, so the noise environment can be discarded.
