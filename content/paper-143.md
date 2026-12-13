## Where the protocol uses the dilation

In the Hadamard test of Del Re and colleagues, $A_1$ controls operations on the system $S$. The propagator between two times uses a distinct bank $A_2$ of $k$ clean qubits. Its operators $K_i(t,t')=\langle i|\mathcal U_K^{t,t'}|0^k\rangle$ describe all branches of the step. The robust variant measures and resets the control at successive insertions.

[Original paper, arXiv:2204.12400v2](https://arxiv.org/abs/2204.12400v2)

## Cost of supplying the dilation

Fix a propagation step and allow $2^k\ge d^2$ for a $d$-dimensional system. Every normalized Kraus family of length at most $d^2$ fits this bank. A reusable joint gate exposes the whole bank and takes a fresh one on its next invocation. Two successive calls to the same joint propagation gate at fixed joint error $0<\varepsilon<1/2$ through arbitrary interventions with memory require $\Omega(d^2)$ ordinary queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

When $A_2$ is ignored after each step, the reduced propagator acting on $S$ preserves its correlations with $A_1$ exactly as needed. An ordinary channel call suffices for that part of the correlator circuit.
