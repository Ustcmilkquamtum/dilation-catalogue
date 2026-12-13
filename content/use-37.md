## Where the protocol uses the dilation

Fassarella constructs each gate from a channel description. For step $s$ let $A^{(s)}_i$ denote its Kraus operators. The gate maps $|\psi\rangle|0\rangle$ to $\sum_i A^{(s)}_i|\psi\rangle|i\rangle$ on a fresh ancilla. After two steps the component carrying outcomes $i,j$ is $A^{(2)}_j A^{(1)}_i|\psi\rangle$. A joint measurement on the system and the two records can therefore resolve

$$
p(\phi,i,j)=
 \big|\langle\phi|A^{(2)}_j A^{(1)}_i|\psi\rangle\big|^2 .
$$

Summing over $i,j$ gives the probability of the system outcome $\phi$ in the reduced composition. The ancillas make the finer experiment possible.

[Original paper, v2, Quantum Channels and UD strategy for Quantum Simulation, unitary dilation and circuit for channel composition](https://arxiv.org/pdf/2611.12784v2)

## Cost of supplying the dilation

The Kraus matrices in the simulation specify a gate and the basis in which its environment is read. Two successive uses of that gate before readout give the same dilation on either side of an intervening channel. On arbitrary unknown $d$-dimensional channels, the switch test rules out finite exact supply of this gate and requires $\Omega(d^2)$ ordinary queries in the worst case at fixed high joint accuracy. Reading a prescribed record $i$ additionally requires the original detector basis.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

If only the composed system channel is required, the laboratory can query each available reduced channel once in the prescribed order. If the goal is the resolved distribution above, the experiment also needs the specific records used to define $i,j$. The paper counts the ancilla qubits and gates for its explicit implementation, including the option to recycle measured ancillas.
