## Where the protocol uses the dilation

In the full version of their paper, Chiesa and coauthors define black-box access to a quantum operation as access to a unitary dilation and its inverse. The role of the inverse can be seen in their repeated game. On challenge $r$, the player's response unitary $U_r$ prepares an answer register $Z$ together with private workspace. The referee measures the winning predicate $f(r,z)$ and returns the register and the outcome. For a win, the projector on $Z$ is $P_r=\sum_{z:\,f(r,z)=1}\lvert z\rangle\langle z\rvert$. Pulling this test back through the response unitary gives the projector on the player's input space,

$$
U_r^\dagger(P_r\otimes I_{\rm priv})U_r .
$$

Answers with the same predicate value can remain in superposition. The inverse acts jointly on the returned register and the workspace that the forward call produced.

[Original paper, v2, “Black-box access”, p. 19](https://arxiv.org/pdf/2103.08140v2#page=19) · [Repeated game, p. 24](https://arxiv.org/pdf/2103.08140v2#page=24) · [Oracle for value estimation, p. 28](https://arxiv.org/pdf/2103.08140v2#page=28)

## Cost of supplying the dilation

The authors' guarantee holds for any choice of dilation. Once the implementing unitary $U$ is chosen, initializing its ancillary input to zero gives a particular Stinespring isometry. Running $U$ forward twice with fresh zero ancillas supplies the same isometry on two successive inputs and exposes both environments.

Suppose a deterministic circuit could supply this pair for any unknown channel $\mathcal A$ of dimension $d\ge2$ using $q$ ordinary queries. An operation with memory can retain the first environment while another channel $\mathcal B$ is called. The controlled exchange in Fig. S2(b) then gives the switch at the cost of $q+1$ queries. Exact universal simulation is impossible for finite $q$. If the two calls have joint error at most $\varepsilon$ for every such test, the final exchange and partial trace preserve that bound. For $d=2^n$ and fixed $0<\varepsilon<1/2$, supplying even the forward pair requires $\Omega(d)$ ordinary queries in the worst case.

[Supplement, Fig. S2(b)](../sources/supplement.pdf#page=23) · [Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

From a circuit description of the operation, Chiesa and coauthors obtain a unitary dilation of comparable circuit size. With only ordinary queries to the unknown operation, preparing the two forward calls already incurs the query lower bound above. Once the oracle is supplied, the extractor’s running time counts the operations it performs with that oracle.

[Supplement, Sec. S4.E, pp. 33–34](../sources/supplement.pdf#page=33)
