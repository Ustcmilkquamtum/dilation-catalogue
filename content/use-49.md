## Where the protocol uses the dilation

Alice wants Bob to prepare a state $\rho$, and Bob already holds $\mathcal E(\rho)$. In the side-information protocol of Anshu and coauthors, both parties know the same Stinespring implementation of $\mathcal E$. A unitary $V$ acts on the input $A$ and clean ancillas $BC$. With $P_0=|0\rangle\langle0|_{BC}$, the enlarged state and Bob’s side information satisfy

$$
\omega(\rho)=V(\rho\otimes P_0)V^\dagger,\qquad
\operatorname{Tr}_{AC}\omega(\rho)=\mathcal E(\rho).
$$

Alice computes the description of $\omega(\rho)$ and Bob that of $\omega(\sigma)$ from their respective state descriptions. At the end Bob has an approximation to $\omega(\rho)$ on all three registers. He applies $V^\dagger$ and discards $BC$. This last operation returns $\rho$ for the ideal enlarged state.

[Original paper, v4, side-information protocol and proof of the theorem for a known Stinespring representation](https://arxiv.org/abs/1404.1366v4)

## Cost of supplying the dilation

The shared description fixes which enlarged states the parties compute and which inverse Bob implements. Suppose the description is replaced by ordinary calls to an unknown channel, and a supplier must furnish a coherent device usable on arbitrary inputs. On fresh zero ancillas its forward operation alone gives two calls to the same dilation, even if the second input is chosen using the first output. In Fig. S2(b) this suffices to implement the switch with one further channel query. Hence no deterministic finite-query supplier works exactly for all channels. For channels acting on a $d$-dimensional system, supplying even the two forward calls costs $\Omega(d)$ ordinary queries in the worst case at fixed high accuracy.

[Supplement, Eqs. (113)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

For $\operatorname{supp}\rho\subseteq\operatorname{supp}\sigma$, the communication estimate depends on the relative entropy lost under $\mathcal E$,

$$
D(\rho\Vert\sigma)
 -D\!\left(\mathcal E(\rho)\Vert\mathcal E(\sigma)\right).
$$

Relative entropy is invariant under the common isometric embedding, so the first term also measures the distinguishability of the enlarged states. The second measures distinguishability already present in Bob’s side information. These two terms explain why the shared implementation enters a compression theorem. With that implementation supplied, the theorem bounds the classical bits sent at the prescribed fidelity.

[Original paper, v4, theorem and proof for the channel side-information protocol](https://arxiv.org/abs/1404.1366v4)
