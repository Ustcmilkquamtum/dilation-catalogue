## Where the protocol uses the dilation

In the multistep feedback model of Gregoratti and Werner, measuring a pure environment after the interaction resolves a channel into operations $\mathcal T_x(\rho)=t_x\rho t_x^\dagger$. For two identical steps the branch with results $x,y$ contributes $(\mathcal R_{x,y}\circ\mathcal T_y\circ\mathcal R_x\circ\mathcal T_x)(\rho)$ to the final state. The second recovery can account for the first correction.

[Original paper, arXiv:quant-ph/0403092v1](https://arxiv.org/abs/quant-ph/0403092v1) · [Related source, arXiv:2402.18941v1](https://arxiv.org/abs/2402.18941v1)

## Cost of supplying the dilation

The model allows different channels at different steps. Restrict to two uses of one arbitrary $d$-dimensional channel and the same joint interaction with fresh environments. A provider of that interaction before measurement lets the caller keep the first environment and apply any intervening correction with quantum memory. Fixed joint error $0<\varepsilon<1/2$ then requires $\Omega(d^2)$ ordinary queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

If a device already reports $x$ and supplies the corresponding conditional state, the controller can execute the displayed feedback rule directly. Computing the best recovery from this classical record is a separate optimization over the allowed corrections.
