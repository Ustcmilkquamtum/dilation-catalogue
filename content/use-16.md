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

A device furnishing the general channel arm for reuse exposes the same isometry, including its environment, on successive inputs. Two such uses with one intervening channel implement the switch after a controlled exchange of the environment records. A deterministic supplier using ordinary queries alone thus cannot implement the general arm exactly with finite cost. At fixed joint error $0<\varepsilon<1/2$, the cost is $\Omega(d)$ in the worst case for $d=2^n$. The experiment additionally sets the environment basis and a phase reference against which the arm is compared.

[Supplement, Sec. S4, Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

The measured phase is $\arg\operatorname{Tr}(m_\mu\rho)$ whenever the visibility is nonzero. An environment rotation mixes the $m_\mu$ and leaves the reduced channel unchanged, so the choice of reference flip is part of the physical specification of that phase. Once the arm and flip are available, the experiment needs only the output fringe to read it.
