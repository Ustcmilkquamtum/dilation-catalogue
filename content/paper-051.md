## Where the protocol uses the dilation

In the channel synthesis construction, Jiang uses $\ell=\lceil\log_b K\rceil$ auxiliary output qudits of local dimension $b$ for a channel of Choi rank $K$. With equal input and output widths, the circuit takes $\ell$ zero ancillas. Its action on that input is

$$
V|\psi\rangle=\sum_{a=0}^{K-1}|a\rangle_E\otimes A_a|\psi\rangle .
$$

Measuring the first $\ell$ wires and ignoring the result gives the requested channel.

[Original paper, arXiv:2607.08200v2](https://arxiv.org/abs/2607.08200v2) · [Related source, arXiv:1609.08103v2](https://arxiv.org/abs/1609.08103v2)

## Cost of supplying the dilation

Take $n$ data qudits and write $d=b^n$. The construction admits all $K\leq d^2$. Run the same compiled gates twice with fresh zeros, leaving the measurements out. A caller can process the first label, data and reference arbitrarily before supplying the second input. Starting from the reduced channel alone, matching every such joint test at fixed error $0<\varepsilon<1/2$ costs $\Omega(d^2)$ queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The synthesis theorem counts controlled increments and, for prime $b$, SUM gates once the isometry is specified. The query cost arises one step earlier when the only specification available is a box that has already discarded the label.
