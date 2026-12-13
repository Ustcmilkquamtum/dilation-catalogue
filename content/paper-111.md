## Where the protocol uses the dilation

Wang and colleagues write $\zeta_i=\mathcal E(\rho_i)$ for the latent state of a training example and $\sigma_i=\mathcal D(\zeta_i)$ for its reconstruction. The decoder can also act on a fixed mixed prior to generate data. Proposition 1 in Appendix A allows arbitrary channel pairs with $N_A=N_B=N_X+2N_Z$ auxiliary qubits when the joint unitaries are unrestricted.

[Original paper, arXiv:2402.17749v3](https://arxiv.org/abs/2402.17749v3)

## Cost of supplying the dilation

The permitted choice $N_Z=N_X$ gives $d=2^{N_X}$ on both sides of the encoder. Hold its parameters fixed and retain every output of the unitary acting on the data and clean ancillas. Repeating this operation with fresh ancillas supplies the same dilation twice. A tester may intervene arbitrarily between calls. Fixed high joint accuracy costs $\Omega(d^2)$ ordinary encoder queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

At equal widths the model still compares reconstructed states with data and latent states with the prior, even though it performs no dimensional compression. Those losses use reduced states. They need no record of which purification the encoder or decoder produced internally.
