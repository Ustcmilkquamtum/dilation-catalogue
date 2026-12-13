## Where the protocol uses the dilation

In the online protocol of Morguí-Sancho and colleagues, the monitoring unitary $U_{PS}$ couples reservoir $S$ to a probe $P$ prepared in $|0\rangle$. Outcome $m$ selects $\Omega_m=\langle\varphi_m|U_{PS}|0\rangle$. Immediately before readout the ensemble state is $\sigma_k=\Lambda(s_k)(\rho_{k-1})$. The feature $x_{k,m}=\operatorname{Tr}(\Omega_m\sigma_k\Omega_m^\dagger)$ enters the linear predictor.

[Original paper, arXiv:2607.14311v2](https://arxiv.org/abs/2607.14311v2) · [Related source, arXiv:2312.16165v3](https://arxiv.org/abs/2312.16165v3)

## Cost of supplying the dilation

Fix the monitoring setting and allow a $d$-dimensional reservoir with up to $d^2$ probe outcomes. The nonselective measurement channel can then be arbitrary. A provider of the joint gate returns the probe and accepts a fresh one next time. Requiring two uses of that same gate with arbitrary intervening processing and memory costs $\Omega(d^2)$ ordinary queries in the worst case at fixed joint error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Rotating the probe basis leaves the averaged reservoir update unchanged while redistributing the feature probabilities. A trained predictor can depend on that basis. Prediction accuracy also depends on the input dynamics and the features chosen for regression.
