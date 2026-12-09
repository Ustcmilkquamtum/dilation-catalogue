## Where the protocol uses the dilation

Winter gives Charlie the environment $C$ of an isometry $U:A\to BC$ and gives Bob the system $B$. Over $m$ transmissions Alice uses an encoder $\mathcal E$ and Charlie measures a POVM $\{M_x\}$ collectively on $C^m$. For an input $\rho$, let $\omega=U^{\otimes m}\mathcal E(\rho)(U^\dagger)^{\otimes m}$. With the outcome sent to Bob, the recovered state is

$$
\sum_x\mathcal R_x\!\left(\operatorname{Tr}_{C^m}\big[(I_{B^m}\otimes M_x)\omega\big]\right).
$$

Summing the conditional outputs before recovery would discard precisely the label on which Bob’s choice of $\mathcal R_x$ depends.

[Winter, v1, “Quantum capacity with classical helper in the environment,” figure and code definition](https://arxiv.org/abs/quant-ph/0507045v1)

## Cost of supplying the dilation

The code uses a parallel block and permits Charlie to wait for all $m$ environments. A reusable device for the elementary coupling $U$ delivers $BC$ after one call and accepts a fresh input after an intervening operation. For arbitrary unknown channels on a $d$-dimensional system, providing two such calls would supply the dilation in the switch circuit. No finite ordinary-query circuit supplies the exact universal device deterministically. At fixed high joint accuracy the worst-case query cost is $\Omega(d)$.

[Supplement, Sec. S4, Eqs. (113)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

The assisted quantum capacity counts reliably transmitted qubits per channel use when Charlie has this access. Winter gives the capacity formula $\max_\rho\min\{S(\rho),S(\mathcal N(\rho))\}$, citing the theorem of Smolin, Verstraete and Winter. For a unital channel on equal input and output dimensions the maximally mixed state reaches $\log_2 d$ qubits per use. That rate assumes the helper already receives the environment. The supply estimate prices the joint channel needed to put it in Charlie’s hands on demand.

