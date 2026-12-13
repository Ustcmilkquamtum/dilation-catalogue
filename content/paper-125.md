## Where the protocol uses the dilation

In the cooperative estimation model of Rexiti and Mancini, a probe $\rho_A$ passes through $V_\alpha$ and reaches two observers as $\rho_{BF}(\alpha)=V_\alpha\rho_A V_\alpha^\dagger$. A pair of local effects $M_b,N_f$ has joint probability $\operatorname{Tr}[(M_b\otimes N_f)\rho_{BF}(\alpha)]$. Access to the channel from $A$ to $B$ gives only the sum over $f$ for this measurement.

[Original paper, arXiv:1808.03854v1](https://arxiv.org/abs/1808.03854v1)

## Cost of supplying the dilation

Before selecting a parameter family, allow $\dim A=\dim B=d$ and let $F$ carry an arbitrary purification. A universal provider of the probe interaction must deliver both outputs. If it supplies the same interaction twice in succession, a caller can retain $F$ and use any operation with memory to prepare the second probe. Fixed joint error below one half then requires $\Omega(d^2)$ ordinary queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

For example, an interaction can append a parameter-dependent pure state to an unchanged probe. Only the observer holding $F$ then sees the parameter directly. The mean squared error for a specified family depends on that family and the prior.
