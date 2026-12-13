## Where the protocol uses the dilation

In Utsumi and Nakata’s decoder the encoder and noisy link compose to a channel $\mathcal F:AB\to D$. On a clean ancilla $F$, the specified unitary $U_{\mathcal F}$ implements the isometry $V_{\mathcal F}:AB\to ED$. The receiver introduces a register $E'$ and tests a Bell projector $\Phi_{\widehat E E'}$ on a copy $\widehat E$ of the environment and on $E'$. Pulled back through the channel unitary, the test becomes

$$
\widetilde\Pi_1=U_{\mathcal F}^{\dagger}
    \bigl(\Phi_{\widehat E E'}\otimes I_D\bigr)U_{\mathcal F}.
$$

Identities on spectator registers are implicit. To rotate about this projector, the receiver runs the unitary, accesses its environment for the Bell test, and reverses the unitary. A query returning only $D$ has already traced out the register on which the test acts.

[Original paper, v6, “Construction of the Petz-like decoder” and its performance theorem](https://arxiv.org/pdf/2405.06051v6)

## Cost of supplying the dilation

Preparing $F$ afresh on each forward call selects the same $V_{\mathcal F}$. The first environment can be kept through an intervening channel and exchanged with the second. This makes a switch simulator out of the forward calls alone. On arbitrary unknown composite channels with $\dim(AB)=\dim D=d$, exact universal supply at finite cost is impossible. At fixed high joint accuracy, the forward pair costs $\Omega(d^2)$ ordinary queries in the worst case. The decoder also needs the adjoint of the supplied gate.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The paper counts the circuit complexity of $U_{\mathcal F}$ in each amplification step. The Bell projection uses the environment made available by this gate. Amplification recovers a message when the decoupling condition makes $E$ nearly independent of the message reference $R$.
