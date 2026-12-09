## Where the protocol uses the dilation

Belzig and coauthors let the encoder choose a joint input $\sigma_{m_1,m_2}$ across $n$ uses of a broadcast channel. Its Stinespring isometry $W:A\to B_1B_2E$ produces a state on both receivers and the environment. For message $m_1$, the unintended receiver can act jointly with $E$. Conditioned on the message pair, their state is

$$
\rho_{m_1,m_2}^{B_2^n E^n}
=\operatorname{Tr}_{B_1^n}\!
 \left[W^{\otimes n}\sigma_{m_1,m_2}(W^\dagger)^{\otimes n}\right].
$$

For message $m_2$ the trace is over $B_2^n$. Including $E^n$ tests what each unintended receiver can learn jointly from its channel output and the environment.

[Original paper, v1, Confidential classical communication with quantum inputs, protocol diagram and definition of a quantum-input confidential-message code](https://arxiv.org/pdf/2609.26750v1)

## Cost of supplying the dilation

The code takes a parallel block as its resource. To supply the underlying broadcast isometry as a gate, a circuit must additionally permit two sequential uses, releasing $B_1B_2E$ before the user chooses the second input. Treat $B_1B_2$ as the ordinary system output. The universal class includes channels with $\dim A=\dim(B_1B_2)=d$, for which this gate supplies the two calls in Fig. S2(b). Finitely many ordinary queries cannot supply it exactly for all such channels. At fixed joint error $0<\varepsilon<1/2$ the worst-case cost is $\Omega(d)$.

[Supplement, Fig. S2(b) and Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

The authors bound the decoding errors and the information left with each coalition. For the first message their constructions achieve $I(M_1;B_2^nE^n|M_2)\to0$, so the adversary can even know its own intended message. An isometric change of basis on $E^n$ preserves this quantity because the entire environment belongs to the coalition. The query bound concerns preparing the broadcast gate whose outputs enter that test. The code rates count confidential bits per use of the given broadcast channel.
