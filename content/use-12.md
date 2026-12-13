## Where the protocol uses the dilation

Winter gives Charlie the environment $C$ of an isometry $U:A\to BC$ and gives Bob the system $B$. Over $m$ transmissions Alice uses an encoder $\mathcal E$ and Charlie measures a POVM $\{M_x\}$ collectively on $C^m$. For an input $\rho$, let $\omega=U^{\otimes m}\mathcal E(\rho)(U^\dagger)^{\otimes m}$. With the outcome sent to Bob, the recovered state is

$$
\sum_x\mathcal R_x\!\left(\operatorname{Tr}_{C^m}\big[(I_{B^m}\otimes M_x)\omega\big]\right).
$$

Summing the conditional outputs before recovery would discard precisely the label on which Bob’s choice of $\mathcal R_x$ depends.

[Winter, v1, “Quantum capacity with classical helper in the environment,” figure and code definition](https://arxiv.org/abs/quant-ph/0507045v1)

## Cost of supplying the dilation

Charlie can wait until all $m$ environments arrive. A callable elementary coupling $U$ also lets a user keep the first $BC$ and act on it before choosing a second input. The two calls to $U$ then allow the controlled exchange in Fig. 1(b). For arbitrary unknown $d$-dimensional channels this sequential access is impossible to supply exactly with finitely many ordinary queries. At fixed high joint accuracy the worst-case cost is $\Omega(d^2)$. For a common Haar rotation the sequential cost is quadratic, while the averaged parallel pair takes just two queries.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The assisted quantum capacity counts reliably transmitted qubits per channel use when Charlie has this access. Winter gives the capacity formula $\max_\rho\min\{S(\rho),S(\mathcal N(\rho))\}$, citing the theorem of Smolin, Verstraete and Winter. For a unital channel on equal input and output dimensions the maximally mixed state reaches $\log_2 d$ qubits per use. Charlie’s access to the environment is part of the channel model in that capacity formula.
