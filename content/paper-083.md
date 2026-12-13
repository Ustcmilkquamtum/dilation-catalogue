## Where the protocol uses the dilation

In the purified strategy of Kon and colleagues, Alice receives challenge $x$ and qubit $Q$ and holds $q$ qubits in $A$. With shared classical label $r$ fixed, her interaction satisfies

$$
\mathcal E^{xr}_{AQ}(\rho)=\operatorname{Tr}_{P_A} U^{xr}(\rho\otimes|0\rangle\langle0|_{P_A})(U^{xr})^\dagger.
$$

Bob has a separate gate depending on his challenge $y$. Both parties exchange subsystems simultaneously and then perform local measurements.

[Original paper, arXiv:2506.03549v2](https://arxiv.org/abs/2506.03549v2) · [Related source, arXiv:2104.06301v3](https://arxiv.org/abs/2104.06301v3)

## Cost of supplying the dilation

The input dimension on Alice’s side is $d=2^{q+1}$. The prescribed $P_A$ has exactly $d^2$ levels, enough for every square map on $AQ$. Reuse one fixed $U^{xr}$ with fresh $P_A$ and allow arbitrary processing of the first outputs and memory before the second call. In the worst case this requires $\Omega(4^{q+1})$ queries to the reduced local operation at fixed joint error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The enlarged strategy gives an upper bound on the score achievable with the original resources. The query dimension comes from the joint signal and memory. It measures the cost of furnishing one local gate before the exchange, independently of how often the final answers agree.
