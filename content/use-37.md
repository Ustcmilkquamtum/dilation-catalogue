## Where the protocol uses the dilation

Fassarella constructs each gate from a channel description. For step $s$ let $A^{(s)}_i$ denote its Kraus operators. The gate maps $|\psi\rangle|0\rangle$ to $\sum_i A^{(s)}_i|\psi\rangle|i\rangle$ on a fresh ancilla. After two steps the component carrying outcomes $i,j$ is $A^{(2)}_j A^{(1)}_i|\psi\rangle$. A joint measurement on the system and the two records can therefore resolve

$$
p(\phi,i,j)=
 \big|\langle\phi|A^{(2)}_j A^{(1)}_i|\psi\rangle\big|^2 .
$$

Summing over $i,j$ gives the probability of the system outcome $\phi$ in the reduced composition. The ancillas make the finer experiment possible.

[Original paper, v2, Quantum Channels and UD strategy for Quantum Simulation, unitary dilation and circuit for channel composition](https://arxiv.org/pdf/2611.12784v2)

## Cost of supplying the dilation

In the simulation the Kraus matrices specify the gates and their readout bases. Suppose instead that an individual gate must be supplied as a callable dilation of an arbitrary unknown $d$-dimensional channel using queries to its reduced action alone. Two sequential uses of the same gate, with their environment outputs retained, give the two coherent calls of Fig. S2(b). No finite deterministic supplier can realize that service exactly. At fixed joint error $0<\varepsilon<1/2$ its worst-case cost is $\Omega(d)$ queries. Assigning the original meaning to a particular record $i$ also requires the basis prescribed by the implementation.

[Supplement, Fig. S2(b) and Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

If only the composed system channel is required, the laboratory can query each available reduced channel once in the prescribed order. If the goal is the resolved distribution above, the experiment also needs the specific records used to define $i,j$. The paper counts the ancilla qubits and gates for its explicit implementation, including the option to recycle measured ancillas.
