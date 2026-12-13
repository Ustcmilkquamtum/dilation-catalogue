## Where the protocol uses the dilation

Vinjanampathy and Modi distinguish two environments in a preparation experiment. The initial bath $E$ is correlated with the system $S$ in $\rho_{SE}$. A fresh ancilla $F$ implements the intervention $\mathcal A$ through an isometry $V:S\to SF$. The system then interacts with the original bath through $U_{SE}$. Keeping the untouched wire implicit in each operation, the state retained at the end is

$$
\Upsilon_{SF}=\operatorname{Tr}_E
 \big[U_{SE} V\rho_{SE} V^\dagger U_{SE}^\dagger\big].
$$

Tracing out $F$ gives the ordinary final system state. Keeping $F$ includes the correlations created in implementing the intervention.

[Original paper, v2, sections on the operational approach and the entropic cost of implementing an operation](https://arxiv.org/pdf/1405.6140v2)

## Cost of supplying the dilation

The output of interest is available just after $V$, before $U_{SE}$ acts. At that point the ancilla can be kept while the user prepares the next input to the same intervention. Two such calls and one intervening channel yield the switch. For arbitrary $d$-dimensional interventions, exact deterministic supply from the reduced channel is impossible with finitely many queries. At fixed high joint accuracy the worst-case cost is $\Omega(d^2)$, attained when a shared Haar rotation is allowed.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

With $\sigma_S=\operatorname{Tr}_E\rho_{SE}$, the authors assign the change $S(\Upsilon_{SF})-S(\sigma_S)$ to the enlarged experiment. Keeping the ancilla changes the final entropy by $S(F|S)_\Upsilon$ relative to retaining $S$ alone. An experimenter who carries out the intervention can keep the ancilla and evaluate the entropy of the enlarged state.
