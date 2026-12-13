## Where the protocol uses the dilation

The sensing emulation appendix treats a parameter encoding $\mathcal U(\mu)$ followed by parameter-independent noise $\mathcal N$. For a pure ancilla, the unitary implementation on the proxy processor gives

$$
\mathcal V(\mu)(\rho)=\operatorname{Tr}_E W[\mathcal U(\mu)(\rho)\otimes|0\rangle\langle0|_E]W^\dagger .
$$

Changing the sensing parameter leaves the noise interaction $W$ fixed. The optimizer uses measurement probabilities and their derivatives.

[Original paper, arXiv:2006.06303v1](https://arxiv.org/abs/2006.06303v1)

## Cost of supplying the dilation

Isolate the noise gate after encoding. Let the noisy system have $d$ levels at input and output. With $d^2$ ancillary levels, the emulator can implement every noise channel on that system. A caller with access to $W$ can retain $E$ and perform an arbitrary operation with memory before a second use of $W$ on a fresh ancilla. Reproducing that joint access requires $\Omega(d^2)$ ordinary noise queries in the worst case at fixed error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

For mixed-unitary errors the emulator can sample a unitary on each run. That route reproduces the reduced noisy probabilities without keeping amplitudes for different error labels.
