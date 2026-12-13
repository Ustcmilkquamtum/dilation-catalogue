## Where the protocol uses the dilation

Douglas treats the visits left over after the last complete block in the construction of the repeated unitary. For each such visit a fresh preallocated cell $F_t$ starts in $\lvert0\rangle$. The collision implements a minimal isometry $V_\Phi\lvert\psi\rangle=\sum_i K_i\lvert\psi\rangle\lvert i\rangle_{F_t}$. A clock routes the system to the appropriate cell. The device returns the system immediately and keeps the spent cell.

[Original paper, arXiv:2609.18267v1](https://arxiv.org/abs/2609.18267v1) · [Related source, arXiv:0808.3851v1](https://arxiv.org/abs/0808.3851v1)

## Cost of supplying the dilation

For an arbitrary channel $\Phi$ on a $d$-dimensional system, consider furnishing the builder with this collision gate. Applying it to two equally prepared cells exposes two uses of the same isometry. A tester can keep the first cell and insert any operation with memory before the next collision. Since the cells remain accessible at the gate output, a controlled exchange of the two cells is one possible final test. At fixed high joint accuracy the worst-case cost is $\Omega(d^2)$ ordinary queries to $\Phi$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The user of the finished device can choose the next system input but has no access to the spent cells. Douglas counts the bath dimension and its initial entropy over the service period.
