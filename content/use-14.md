## Where the protocol uses the dilation

Wilde and Hsieh describe a noisy link by an isometry $U_{\mathcal N}:A'\to BE$. Eve holds $E$ and Bob holds $B$. If the sender labels an ensemble of inputs by a classical register $X$, the state before either recipient processes the transmission is

$$
\omega_{XBE}=\sum_x p_x\lvert x\rangle\langle x\rvert_X\otimes U_{\mathcal N}\rho_xU_{\mathcal N}^\dagger .
$$

Tracing over $E$ gives the ensemble available to Bob. Tracing over $B$ gives the complementary ensemble available to Eve. The communication model also allows the parties to discard local registers into bins accessible to Eve. Those bins enter the privacy analysis separately from the environment of the noisy link.

[Wilde and Hsieh, v1, communication-model figure and definition of public and private resources](https://arxiv.org/abs/1005.3818v1)

## Cost of supplying the dilation

The coding region starts with a shared extension. A device offering that extension on successive inputs releases both shares in time to choose the next input. The exchange of the two environment shares then gives the switch with one intervening query. For arbitrary unknown channels on $d$ dimensions, no deterministic circuit supplies this access exactly at finite cost. The worst-case cost at fixed high joint accuracy is $\Omega(d^2)$, attained when the two calls share one Haar rotation. The code itself can use a parallel block.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The authors describe a region of triples of public communication, private communication and secret-key generation or consumption per channel use. Giving Eve her share of $\omega_{XBE}$ specifies what information a private code must hide. The achievable rates depend on the code and the public, private and key resources the parties can use alongside the link.
