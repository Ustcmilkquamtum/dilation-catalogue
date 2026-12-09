## Where the protocol uses the switch

Das and Bandyopadhyay feed four channels to two inner switches. The first pair, with Kraus operators $A_i,B_j$, acts on a target and an order qubit $C$. Its joint Kraus operators are $K_{ij}=A_iB_j\otimes |0\rangle\langle0|_C+B_jA_i\otimes |1\rangle\langle1|_C$. Write $L_{kl}$ for the corresponding operators of the second pair. With $P_b=|b\rangle\langle b|$ on the outer control, the composite operation has Kraus operators

$$
K_{ij}L_{kl}\otimes P_0+L_{kl}K_{ij}\otimes P_1 .
$$

Both products act on the same target and inner control. The two control qubits can enter in an entangled state, so an implementation of an inner box must preserve correlations with a reference.

[Original paper, v3, Quantum switch of quantum switches, Fig. 1 and the Kraus operators on either side of the figure](https://arxiv.org/pdf/2111.08266v3)

## Cost of supplying the switch

Consider furnishing just the first inner box on every pair of unknown $d$-dimensional input channels. Its specification is already the complete switch on the target and $C$. Theorem S2.7 rules out exact deterministic simulation with finitely many channel queries, even before a second box is connected. At fixed error $0<\varepsilon<1/2$, approximating this operation in diamond distance requires $\Omega(d)$ total queries in the worst case. The diamond distance includes inputs in which the outer control serves as a reference.

[Supplement, Theorem S2.7 and Sec. S3](../sources/supplement.pdf)

## Consequence for the protocol

In the communication experiments the receiver measures the order qubits. For selected noise channels, a heralding outcome identifies a branch on which the receiver can recover the qubit perfectly. The paper compares probabilities of those outcomes with the corresponding probabilities for individual switches. The query estimate concerns the universal inner operation used to construct the device. Its heralding probability is calculated for the particular channels and control states chosen in each experiment.
