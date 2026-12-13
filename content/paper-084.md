## Where the protocol uses the dilation

The channel-to-Hamiltonian lemma starts from a gate list $U_\Phi=V_T\cdots V_1$. Register $A$ holds the input, while $B$ and $E$ start at zero. The channel is

$$
\Phi(\rho)=\operatorname{Tr}_{AE} U_\Phi(\rho_A\otimes|0\rangle\langle0|_{BE})U_\Phi^\dagger .
$$

The propagation terms follow each gate and then idle for $L$ steps. Omitting an output penalty allows a ground-state history for each input.

[Original paper, arXiv:2510.06796v3](https://arxiv.org/abs/2510.06796v3)

## Cost of supplying the dilation

Set $\dim A=\dim B=d$. The specified $E$ has $d^2$ levels and the full environment after computation is $AE$. After any processing of the first $ABE$ and a reference, the caller can run the same circuit on a new input with fresh $BE$. From $\Phi$ alone, supplying the two joint calls at fixed error $0<\varepsilon<1/2$ costs $\Omega(d^2)$ queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Only $T$ of the $T+L+1$ clock positions precede completion. This gives a trace-norm deviation at most $2T/(T+L+1)$ for the output marginal of a corresponding history. Building the Hamiltonian uses the individual gates, information that ordinary channel queries omit.
