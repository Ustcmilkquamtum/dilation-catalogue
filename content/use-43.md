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

A pure input on $a_I$ selects an isometry from $A_I$ to $a_OA_O$. Ordinary access returns just $A_O$. A device that offers the same isometry for a second input chosen after the first output lets the user exchange the two $a_O$ registers as in Fig. 1(b). For arbitrary unknown channels with $\dim A_I=\dim A_O=d$, exact universal supply is impossible at finite cost. The two forward uses require $\Omega(d^2)$ ordinary queries in the worst case at fixed high joint accuracy.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The two appearances of Alice's controlled unitary realize one local operation on a time-delocalized subsystem. The supply comparison asks what it takes to make this local operation available for a second, independently chosen input. In the proposed test the experiment already provides the local interaction and its auxiliary ports. Preparing and measuring those ports is what makes the factor $U_A$ experimentally identifiable.
