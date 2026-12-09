## Where the protocol uses the dilation

Wilde and Hsieh describe a noisy link by an isometry $U_{\mathcal N}:A'\to BE$. Eve holds $E$ and Bob holds $B$. If the sender labels an ensemble of inputs by a classical register $X$, the state before either recipient processes the transmission is

$$
\omega_{XBE}=\sum_x p_x\lvert x\rangle\langle x\rvert_X\otimes U_{\mathcal N}\rho_xU_{\mathcal N}^\dagger .
$$

Tracing over $E$ gives the ensemble available to Bob. Tracing over $B$ gives the complementary ensemble available to Eve. The communication model also allows the parties to discard local registers into bins accessible to Eve. Those bins enter the privacy analysis separately from the environment of the noisy link.

[Wilde and Hsieh, v1, communication-model figure and definition of public and private resources](https://arxiv.org/abs/1005.3818v1)

## Cost of supplying the dilation

A reusable implementation of the elementary link must deliver both shares of the same extension, with correlations to any external reference intact. Suppose a circuit supplies two such calls and accepts the second input after the first joint output has been processed. Connecting the calls around another channel implements the switch in one additional query. For arbitrary unknown channels on $d$-dimensional systems, exact deterministic supply is impossible at finite cost and the approximate supply cost is $\Omega(d)$ in the worst case at fixed high joint accuracy. This timing condition specifies the gate being supplied even when a code uses a parallel block.

[Supplement, Sec. S4, Eqs. (113)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

The authors describe a region of triples of public communication, private communication and secret-key generation or consumption per channel use. Giving Eve her share of $\omega_{XBE}$ specifies what information a private code must hide. The query estimate prices the jointly callable noisy link underlying the region. The achievable rates then depend on the code and on the additional public, private and key resources available to the parties.

