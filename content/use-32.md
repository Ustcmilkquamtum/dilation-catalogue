## Where the protocol uses the dilation

Vinjanampathy and Modi distinguish two environments in a preparation experiment. The initial bath $E$ is correlated with the system $S$ in $\rho_{SE}$. A fresh ancilla $F$ implements the intervention $\mathcal A$ through an isometry $V:S\to SF$. The system then interacts with the original bath through $U_{SE}$. Keeping the untouched wire implicit in each operation, the state retained at the end is

$$
\Upsilon_{SF}=\operatorname{Tr}_E
 \big[U_{SE} V\rho_{SE} V^\dagger U_{SE}^\dagger\big].
$$

Tracing out $F$ gives the ordinary final system state. Keeping $F$ includes the correlations created in implementing the intervention.

[Original paper, v2, sections on the operational approach and the entropic cost of implementing an operation](https://arxiv.org/pdf/1405.6140v2)

## Cost of supplying the dilation

The joint output required from the intervention is already present just after $V$, before $U_{SE}$ acts. Suppose a circuit must furnish this operation for arbitrary $d$-dimensional interventions from ordinary queries to $\mathcal A$, and must let the user call the same implementation twice in sequence. The user can then keep the first ancilla through one intervening channel call, precisely the wiring in Fig. S2(b). A supplier using $q$ queries would implement the switch with $q+1$ calls. Exact universal supply is impossible with finite $q$. At fixed joint error $0<\varepsilon<1/2$, the worst case requires $q=\Omega(d)$.

[Supplement, Fig. S2(b) and Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

With $\sigma_S=\operatorname{Tr}_E\rho_{SE}$, the authors assign the change $S(\Upsilon_{SF})-S(\sigma_S)$ to the enlarged experiment. Keeping the ancilla changes the final entropy by $S(F|S)_\Upsilon$ relative to retaining $S$ alone. The query cost concerns preparing the coherent intervention that makes this joint state available. A laboratory that performs the intervention itself already has the coupling used in the calculation.
