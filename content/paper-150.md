## Where the protocol uses the dilation

In Fig. 1 of Fuchs and Peres, a unitary couples the signal to Eve’s probe. For a pure preparation $|\psi_x\rangle$ and pure probe $|\chi\rangle$, write $V|\psi_x\rangle=U(|\psi_x\rangle|\chi\rangle)$. Bob’s discrepancy probability for a projection onto the original state is $1-\langle\psi_x|\rho'_x|\psi_x\rangle$, where $\rho'_x$ is his reduced output. Eve’s measurement supplies the other score, mutual information with $x$.

[Original paper, arXiv:quant-ph/9512023v1](https://arxiv.org/abs/quant-ph/9512023v1) · [Related source, arXiv:quant-ph/9611010v1](https://arxiv.org/abs/quant-ph/9611010v1)

## Cost of supplying the dilation

The general trial interaction permits a signal of dimension $d$ and a probe of dimension $d^2$. Every square signal channel therefore has such an implementation. Exposing both outputs on successive uses of the same interaction with fresh probes and arbitrary intervening processing with memory requires $\Omega(d^2)$ ordinary signal queries in the worst case at fixed joint error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Given the preparation label, Bob can evaluate the discrepancy test from the signal marginal. Eve needs the probe to try different readouts. The paper optimizes the coupling and measurement together, and its two-signal tradeoff concerns that chosen ensemble.
