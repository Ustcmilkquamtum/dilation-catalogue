## Where the protocol uses the dilation

In Oreshkov's temporal description, Bob acts at a fixed time. Alice's device acts on the particle before or after Bob according to the path qubit. The temporal circuit contains two controlled applications involving Alice's auxiliary ports $a_I,a_O$. For the circuit fragment with Bob's wires left open, Oreshkov identifies subsystems $A_I,A_O$ for which the whole transformation factors as

$$
U_{\rm fragment}
 = U_A^{\,a_I A_I\to a_O A_O}
      \otimes I^{\,\overline{A_I}\to\overline{A_O}} .
$$

Here the barred subsystems are the unused factors of the joint input and output spaces. The factorization identifies one local operation. Fig. 7 specifies how to test it by preparing states on $a_I A_I$ and measuring $a_O A_O$.

[Original paper, v4, The quantum SWITCH and its physical realization, Figs. 5–7 and the factorization following Fig. 7](https://arxiv.org/pdf/1801.07594v4)

## Cost of supplying the dilation

Initializing $a_I$ in a pure state gives an isometry from $A_I$ to $a_O A_O$. An ordinary call to the resulting reduced channel returns only $A_O$. Suppose one must furnish that joint isometry as a gate that accepts successive inputs to the same implementation, using only calls to an arbitrary unknown reduced channel with $\dim A_I=\dim A_O=d$. Retaining the first joint output before the second input gives the sequential resource in Fig. S2(b). Exact deterministic supply with finitely many queries is impossible, and fixed joint error $0<\varepsilon<1/2$ costs $\Omega(d)$ ordinary queries in the worst case.

[Supplement, Fig. S2(b) and Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

The two appearances of Alice's controlled unitary realize one local operation on a time-delocalized subsystem. The supply comparison asks what it takes to make this local operation available for a second, independently chosen input. In the proposed test the experiment already provides the local interaction and its auxiliary ports. Preparing and measuring those ports is what makes the factor $U_A$ experimentally identifiable.
