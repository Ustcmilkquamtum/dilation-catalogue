## Where the protocol uses the dilation

In the Hamiltonian model of quantum causal processes, the preparation apparatus can use previous results to set the state of $A(k)$. For a pure preparation $|\eta_k\rangle$, the control pulse produces

$$
\omega_{SA(k)}=U_{SA(k)}(\rho_S\otimes|\eta_k\rangle\langle\eta_k|)U_{SA(k)}^\dagger .
$$

The next interaction couples $A(k)$ to the meter. Dephasing the record follows this readout. The unconditional control channel alone yields $\operatorname{Tr}_{A(k)}\omega_{SA(k)}$.

[Original paper, arXiv:1911.01730v3](https://arxiv.org/abs/1911.01730v3) · [Related source, arXiv:1810.00698v4](https://arxiv.org/abs/1810.00698v4)

## Cost of supplying the dilation

Hold the pulse and preparation fixed for two visits. With arbitrary couplings and sufficiently large ancillas, this includes every channel on a $d$-dimensional system. A caller can retain the ancilla instead of coupling it immediately to the meter. An arbitrary channel on the first joint output and a memory can then choose the second input. Supplying these joint states from the reduced control operation costs $\Omega(d^2)$ queries in the worst case at fixed error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The separate control and meter terms track when energy changes in a particular apparatus. A measured energy difference along one feedback trajectory uses much less information than the full interaction considered here.
