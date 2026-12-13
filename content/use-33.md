## Where the protocol uses the dilation

Alice encodes a symbol $i$ in $\rho_i$. A channel isometry $V:A\to BE$ sends $B$ to Bob and $E$ to an observer. In the minimal-assistance model the two observers choose local POVMs $\{M_l\}$ and $\{N_k\}$ without exchanging messages during measurement. If $f(l,k)$ is the decoded symbol, its distribution is

$$
p(j|i)=\sum_{l,k:\,f(l,k)=j}
 \operatorname{Tr}\!\left[(M_l\otimes N_k)V\rho_i V^\dagger\right].
$$

The sum accounts for all pairs decoded as $j$. If the environment outcome is discarded before decoding, Bob sees the probabilities $\operatorname{Tr}[M_l\mathcal A(\rho_i)]$ alone.

[Original paper, v1, Fig. 1 and appendix on degrees of environment assistance](https://arxiv.org/pdf/2509.09340v1)

## Cost of supplying the dilation

The two observers receive quantum systems before choosing their local POVMs. A device delivering both systems on demand lets a user keep the first environment through an intervening operation and apply the same $V$ again. For arbitrary unknown channels with equal input and system-output dimension $d$, these calls implement the switch with one extra query. This rules out finite exact supply and gives an $\Omega(d^2)$ worst-case cost at fixed high joint accuracy. The square-channel comparison uses a different dimension choice from the rectangular example below.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

For the encoding illustrated in Fig. 1, an isometry sends a basis state labelled by shape and colour to the shape at $B$ and the colour at $E$. Reading both labels distinguishes four symbols, even though each observer has a binary readout. The communication test concerns the conditional probability matrix $p(j|i)$. Its entries can be measured directly when the apparatus supplies both outputs.
