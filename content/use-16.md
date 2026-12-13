## Where the protocol uses the dilation

Ericsson and coauthors place a channel unitary $U$ in one arm of an interferometer. Its environment starts in $\lvert0\rangle$. In the reference arm a flip takes $\lvert0\rangle$ to the basis state $\lvert\mu\rangle$. The component of the channel arm that can interfere with the reference arm is therefore $m_\mu=\langle\mu\rvert U\lvert0\rangle$. For an internal state $\rho$ the fringe gives

$$
\nu_\mu e^{i\alpha_\mu}
=\operatorname{Tr}_{SE}\!\left[U(\rho\otimes\lvert0\rangle\langle\mu\rvert)\right]
=\operatorname{Tr}_S(m_\mu\rho).
$$

Changing the flip selects a different Kraus component. An ordinary query sums over the environment when it returns the system.

[Original paper, v2, reference-beam flip and the interference amplitude following the quantum network](https://arxiv.org/pdf/quant-ph/0205160v2)

## Cost of supplying the dilation

The reference flip chooses which environmental amplitude reaches the reference arm. A device implementing the channel arm on demand gives the full joint output before this comparison. Two uses with fresh ancillas allow a user to store the first environment and choose the next input, as in Fig. 1(b). For arbitrary unknown $d$-dimensional channels, finite ordinary queries cannot supply these calls exactly. Even the forward calls cost $\Omega(d^2)$ queries in the worst case at fixed high joint accuracy. A chosen flip also fixes a basis and phase reference.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The measured phase is $\arg\operatorname{Tr}(m_\mu\rho)$ whenever the visibility is nonzero. An environment rotation mixes the $m_\mu$ and leaves the reduced channel unchanged, so the choice of reference flip is part of the physical specification of that phase. Once the arm and flip are available, the experiment needs only the output fringe to read it.
