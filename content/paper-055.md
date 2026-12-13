## Where the protocol uses the dilation

In the Stinespring parametrization, $q$ system qubits interact with up to $2q$ auxiliary qubits initialized in a pure state. For a setting $\Theta$ the ideal layer implements

$$
\mathcal E^{(\Theta)}(\rho)=\operatorname{Tr}_A U_\Theta(|0\rangle\langle0|_A\otimes\rho)U_\Theta^\dagger .
$$

The optimization compares the noisy realization with the target unitary on inputs $\eta_\alpha$. The reference entangled with the input is separate from the auxiliary qubits in this formula.

[Original paper, arXiv:2502.02324v1](https://arxiv.org/abs/2502.02324v1)

## Cost of supplying the dilation

Fix $\Theta$ and retain $A$ at the output of the joint gate. At full width $A$ has $d^2$ levels for $d=2^q$, enough to realize every square channel. Repeating the same gate with fresh zeros lets a caller process the first joint output arbitrarily with the reference before choosing the next input. Supplying both calls from the reduced channel costs $\Omega(d^2)$ queries in the worst case at fixed joint error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The optimizer minimizes over $\Theta$ and maximizes over $\alpha$ using reduced output distances. Its training cost depends on that objective and the available circuit family.
