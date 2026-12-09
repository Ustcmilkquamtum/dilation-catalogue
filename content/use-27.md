## Where the protocol uses the dilation

Yard, Hayden and Devetak let $V:A'\to BC$ be an isometric broadcast channel. Bob’s marginal channel is $\mathcal N_B(\rho)=\operatorname{Tr}_C(V\rho V^\dagger)$. Charlie receives the very system $C$ that this expression traces out. For a coherent codeword $\lvert\Upsilon_m\rangle$ entangled with Alice’s registers, the coding proof first forms

$$
\lvert\Upsilon'_m\rangle_{AB^nC^n}
=(I_A\otimes V^{\otimes n})\lvert\Upsilon_m\rangle_{AA'^n}.
$$

Bob and Charlie then decode the common label $m$ coherently into local registers. Preserving superpositions of these labels is what allows a common classical message to become tripartite entanglement.

[Original paper, v2, entanglement generation code and coding theorem for isometric broadcast channels](https://arxiv.org/pdf/quant-ph/0603098v2)

## Cost of supplying the dilation

The code takes a parallel block of broadcast uses. A provider offering the individual isometry on successive inputs must deliver both outputs of the first use before the second. If only $\mathcal N_B$ is given as an ordinary unknown channel, a user of such a joint device can route the calls around another channel and exchange the complementary outputs to realize the switch. No finite deterministic circuit can furnish that service exactly for arbitrary channels. At fixed high joint accuracy it costs $\Omega(d)$ queries in the worst case when $\dim A'=\dim B=d=2^k$.

[Supplement, Sec. S4, Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

The decoder aims at a product of an EPR state shared by Alice and Bob and a GHZ state shared by all three parties. For a chosen ensemble with classical label $T$, the construction achieves GHZ rates $Q<\min\{I(T;B),I(T;C)\}$ together with EPR rates $Q_B<I(A''\rangle BT)$ evaluated on the same state. Here $A''$ purifies the channel input conditional on $T$. Both receivers decode the common label, while Bob also recovers entanglement with Alice. These rates count entanglement generated per use of the supplied broadcast channel.
