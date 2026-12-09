## Where the protocol uses the dilation

In Utsumi and Nakata’s decoder the encoder and noisy link compose to a channel $\mathcal F:AB\to D$. On a clean ancilla $F$, the specified unitary $U_{\mathcal F}$ implements the isometry $V_{\mathcal F}:AB\to ED$. The receiver introduces a register $E'$ and tests a Bell projector $\Phi_{\widehat E E'}$ on a copy $\widehat E$ of the environment and on $E'$. Pulled back through the channel unitary, the test becomes

$$
\widetilde\Pi_1=U_{\mathcal F}^{\dagger}
    \bigl(\Phi_{\widehat E E'}\otimes I_D\bigr)U_{\mathcal F}.
$$

Identities on spectator registers are implicit. To rotate about this projector, the receiver runs the unitary, accesses its environment for the Bell test, and reverses the unitary. A query returning only $D$ has already traced out the register on which the test acts.

[Original paper, v6, “Construction of the Petz-like decoder” and its performance theorem](https://arxiv.org/pdf/2405.06051v6)

## Cost of supplying the dilation

Even the forward part of this gate, initialized twice with fresh ancillas, supplies the same $V_{\mathcal F}$ to two successive inputs. Suppose a deterministic circuit furnishes those calls from $q$ ordinary queries to an arbitrary unknown channel, with joint error at most $\varepsilon$ under an intervening operation. Putting the calls on either side of a second channel gives the switch in $q+1$ queries. On the family with equal input and system-output dimensions $d=2^n$, no finite query budget suffices for exact universal supply. At fixed high accuracy the two forward calls require $\Omega(d)$ in the worst case. The adjoint is an additional capability used by this decoder.

[Supplement, Sec. S4, Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

The paper counts the circuit complexity of $U_{\mathcal F}$ in each amplification step. The decoding guarantee comes from decoupling: the environment $E$ must be nearly independent of the message reference $R$. Thus access to the gate and correctability answer successive questions. Supplying the gate pays for the Bell test, and decoupling explains when the resulting amplification recovers a message.
