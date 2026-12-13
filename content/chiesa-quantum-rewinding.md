## Where the protocol uses the dilation

In the full version of their paper, Chiesa and coauthors define black-box access to a quantum operation as access to a unitary dilation and its inverse. The role of the inverse can be seen in their repeated game. On challenge $r$, the player's response unitary $U_r$ prepares an answer register $Z$ together with private workspace. The referee measures the winning predicate $f(r,z)$ and returns the register and the outcome. For a win, the projector on $Z$ is $P_r=\sum_{z:\,f(r,z)=1}\lvert z\rangle\langle z\rvert$. Pulling this test back through the response unitary gives the projector on the player's input space,

$$
U_r^\dagger(P_r\otimes I_{\rm priv})U_r .
$$

Answers with the same predicate value can remain in superposition. The inverse acts jointly on the returned register and the workspace that the forward call produced.

[Original paper, v2, “Black-box access”, p. 19](https://arxiv.org/pdf/2103.08140v2#page=19) · [Repeated game, p. 24](https://arxiv.org/pdf/2103.08140v2#page=24) · [Oracle for value estimation, p. 28](https://arxiv.org/pdf/2103.08140v2#page=28)

## Cost of supplying the dilation

The definition allows any unitary dilation. Fix one choice and initialize the auxiliary input to zero on each of two forward calls. This gives two successive uses of the same isometry. Retaining the first environment through an intervening operation allows the exchange in Fig. 1(b), so supplying the pair from $q$ ordinary queries yields a switch simulator with $q+1$ queries.

For arbitrary unknown channels of dimension $d\ge2$, exact deterministic supply is impossible at finite cost. At fixed joint error $0<\varepsilon<1/2$ the forward pair requires $\Omega(d^2)$ ordinary queries in the worst case. A shared Haar rotation attains this order for the forward pair. Rewinding also uses the inverse of the chosen unitary.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51) · [Sec. S4.E, quantum rewinding](../v4/2611.10615v4.pdf#page=54)

## Consequence for the protocol

A circuit description lets the authors build a unitary dilation of comparable size. Running it backward after the predicate measurement restores the input registers while preserving coherence among winning answers. The extractor counts uses of that oracle once it is available. The quadratic lower bound measures the additional task of constructing its forward calls from an unknown reduced operation.
