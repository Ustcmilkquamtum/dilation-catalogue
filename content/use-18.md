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

The system and ancilla emerge together from the Hamiltonian evolution. A device supplying the same joint operation on successive inputs lets a user keep the first ancilla while another channel acts. The controlled exchange in Fig. 1(b) converts a supplier using $q$ queries into a switch circuit with $q+1$ queries. For arbitrary unknown $d$-dimensional reduced channels, no finite budget works exactly. At fixed $0<\varepsilon<1/2$ the worst case requires $q=\Omega(d^2)$ ordinary queries.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

For a time-independent joint Hamiltonian the authors obtain $T\geq\hbar s_0/(2\Delta H_{AB})$. Its denominator is the energy uncertainty in the specified initial joint state, and its numerator is accessible through the interference measurement. The Hamiltonian and the prepared ancilla specify the evolution whose duration the experiment bounds.
