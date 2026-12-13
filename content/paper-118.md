## Where the protocol uses the dilation

In the security analysis of spacetime-constrained oblivious transfer, Bob acts at $P$ on Alice’s $n$ qubits $A$ and an ancilla in a pure state. The operation $V|\psi\rangle=U(|\psi\rangle_A|\chi\rangle_B)$ distributes the entire output $AB=B_0B_1$. At $Q_i$ the basis string $s$ determines how agent $i$ measures $B_i$. The agent combines the resulting guess $r_i$ with the local ciphertext $t_i=x_i\oplus r$.

[Original paper, arXiv:1512.05649v1](https://arxiv.org/abs/1512.05649v1) · [Related source, arXiv:1811.07410v1](https://arxiv.org/abs/1811.07410v1) · [Related source, arXiv:1907.02475v1](https://arxiv.org/abs/1907.02475v1)

## Cost of supplying the dilation

Set $\dim B_0=\dim A=d=2^n$ and allow $B_1$ at least $d^2$ levels. The marginal $\mathcal A(X)=\operatorname{Tr}_{B_1}(VXV^\dagger)$ can then be any square channel. A reusable splitter with a fresh $|\chi\rangle$ exposes both outputs on two successive calls. A test can store the first $B_1$ and exchange it coherently with the second. Requiring joint accuracy through arbitrary intervening processing with memory costs $\Omega(d^2)$ ordinary queries to $\mathcal A$ in the worst case at fixed high accuracy.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

If Bob discards $B_1$, the first agent’s statistics survive intact while the second loses the quantum input for guessing $r$. The security test asks whether both guesses succeed on one distributed signal. It imposes no second use of the splitter.
