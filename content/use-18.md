## Where the protocol uses the dilation

Mondal and Pati’s open-system construction starts the ancilla $B$ in $\lvert\nu\rangle$. A unitary $U_{AB}(T)$ evolves the joint input and produces the given channel upon tracing out $B$. The reference path keeps the initial joint state. The overlap that enters the interferometric angle $s_0$ selects the return component $E_\nu(T)=\langle\nu\rvert U_{AB}(T)\lvert\nu\rangle$:

$$
\begin{aligned}
\cos(s_0/2)
 &=\left|\operatorname{Tr}_{AB}\!\left[
 (\rho_A\otimes\lvert\nu\rangle\langle\nu\rvert)U_{AB}(T)\right]\right|\\
 &=\left|\operatorname{Tr}_A[\rho_A E_\nu(T)]\right|.
\end{aligned}
$$

The reduced channel sums over every final ancilla state. The interference experiment singles out the final state matched to the reference path.

[Original paper, v1, Fig. 2 and “Speed limit under CPTP map”](https://arxiv.org/pdf/1403.5182v1)

## Cost of supplying the dilation

The joint arm also acts on a new system input with a freshly initialized ancilla. If a deterministic circuit supplies this forward operation twice in sequence for any unknown channel, its two ancilla outputs are available for the switch construction. One intervening channel call then turns a $q$-query supplier into a $(q+1)$-query switch circuit with the same joint error bound. Exact finite supply is impossible in general. For $d=2^n$ and fixed $0<\varepsilon<1/2$, the worst-case cost is $\Omega(d)$ queries.

[Supplement, Sec. S4, Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

For a time-independent joint Hamiltonian the authors obtain $T\geq\hbar s_0/(2\Delta H_{AB})$. Its denominator is the energy uncertainty in the specified initial joint state, and its numerator is accessible through the interference measurement. The query estimate applies to obtaining a reusable joint evolution from an unknown reduced channel. With a known Hamiltonian and a prepared ancilla, the paper already specifies the evolution whose duration is being bounded.
