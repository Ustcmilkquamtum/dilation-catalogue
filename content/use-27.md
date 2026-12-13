## Where the protocol uses the dilation

Yard, Hayden and Devetak let $V:A'\to BC$ be an isometric broadcast channel. Bob’s marginal channel is $\mathcal N_B(\rho)=\operatorname{Tr}_C(V\rho V^\dagger)$. Charlie receives the very system $C$ that this expression traces out. For a coherent codeword $\lvert\Upsilon_m\rangle$ entangled with Alice’s registers, the coding proof first forms

$$
\lvert\Upsilon'_m\rangle_{AB^nC^n}
=(I_A\otimes V^{\otimes n})\lvert\Upsilon_m\rangle_{AA'^n}.
$$

Bob and Charlie then decode the common label $m$ coherently into local registers. Preserving superpositions of these labels is what allows a common classical message to become tripartite entanglement.

[Original paper, v2, entanglement generation code and coding theorem for isometric broadcast channels](https://arxiv.org/pdf/quant-ph/0603098v2)

## Cost of supplying the dilation

Take Bob’s marginal $\mathcal N_B$ as the ordinary channel. A device that delivers both outputs of the same isometry on successive inputs lets the user store the first complementary output until the second arrives. One intervening query then yields the switch. For arbitrary unknown marginals with $\dim A'=\dim B=d$, no finite number of queries suffices exactly. At fixed high joint accuracy the worst-case cost is $\Omega(d^2)$. The entanglement code starts with the broadcast uses already available in parallel.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The decoder aims at a product of an EPR state shared by Alice and Bob and a GHZ state shared by all three parties. For a chosen ensemble with classical label $T$, the construction achieves GHZ rates $Q<\min\{I(T;B),I(T;C)\}$ together with EPR rates $Q_B<I(A''\rangle BT)$ evaluated on the same state. Here $A''$ purifies the channel input conditional on $T$. Both receivers decode the common label, while Bob also recovers entanglement with Alice. These rates count entanglement generated per use of the supplied broadcast channel.
