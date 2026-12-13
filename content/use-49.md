## Where the protocol uses the dilation

Alice wants Bob to prepare a state $\rho$, and Bob already holds $\mathcal E(\rho)$. In the side-information protocol of Anshu and coauthors, both parties know the same Stinespring implementation of $\mathcal E$. A unitary $V$ acts on the input $A$ and clean ancillas $BC$. With $P_0=|0\rangle\langle0|_{BC}$, the enlarged state and Bob’s side information satisfy

$$
\omega(\rho)=V(\rho\otimes P_0)V^\dagger,\qquad
\operatorname{Tr}_{AC}\omega(\rho)=\mathcal E(\rho).
$$

Alice computes the description of $\omega(\rho)$ and Bob that of $\omega(\sigma)$ from their respective state descriptions. At the end Bob has an approximation to $\omega(\rho)$ on all three registers. He applies $V^\dagger$ and discards $BC$. This last operation returns $\rho$ for the ideal enlarged state.

[Original paper, v4, side-information protocol and proof of the theorem for a known Stinespring representation](https://arxiv.org/abs/1404.1366v4)

## Cost of supplying the dilation

The shared description specifies the enlarged states and the inverse Bob should implement. With ordinary calls to an arbitrary unknown $d$-dimensional channel, even the forward direction presents a resource question. Initialize the ancilla twice and keep the first output while a second channel acts. The same isometry then supplies both sides of the exchange in Fig. 1(b). Exact supply at finite cost is impossible and the worst-case cost at fixed high joint accuracy is $\Omega(d^2)$ ordinary queries.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

For $\operatorname{supp}\rho\subseteq\operatorname{supp}\sigma$, the communication estimate depends on the relative entropy lost under $\mathcal E$,

$$
D(\rho\Vert\sigma)
 -D\!\left(\mathcal E(\rho)\Vert\mathcal E(\sigma)\right).
$$

Relative entropy is invariant under the common isometric embedding, so the first term also measures the distinguishability of the enlarged states. The second measures distinguishability already present in Bob’s side information. These two terms explain why the shared implementation enters a compression theorem. With that implementation supplied, the theorem bounds the classical bits sent at the prescribed fidelity.

[Original paper, v4, theorem and proof for the channel side-information protocol](https://arxiv.org/abs/1404.1366v4)
