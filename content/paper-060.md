## Where the protocol uses the dilation

The constant-bond construction for a local quantum Turing machine embeds each matrix product tensor in an isometry. At a bulk position $n$ its action on the processor $B$ and a blank cell can be written

$$
U_n(|\psi\rangle_B|0\rangle_n)=\sum_i A_n^i|\psi\rangle_B|i\rangle_n .
$$

The site index $i$ labels a physical tape state. Tracing over the cell gives the processor update $\rho\mapsto\sum_i A_n^i\rho(A_n^i)^\dagger$.

[Original paper, arXiv:1912.03767v1](https://arxiv.org/abs/1912.03767v1)

## Cost of supplying the dilation

Choose a bulk tensor with equal input and output bond dimensions $d$ and cells large enough for $d^2$ labels. This allows arbitrary processor channels. Reusing the same $U_n$ on two fresh cells permits any operation on the first written cell, processor and reference before the second use. Supplying both writes from the reduced update at fixed joint error $0<\varepsilon<1/2$ requires $\Omega(d^2)$ queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The boundary construction arranges for the processor to finish in a fixed state, leaving a pure tape without a final projection. That property uses a designed sequence of tensors. The access bound concerns a reusable bulk gate before imposing those boundary conditions.
