## Where the protocol uses the dilation

In the catalytic construction of Bluhm and colleagues, local unitaries approximately prepare $|\Xi_n\rangle_{L'R'}\otimes|\Psi\rangle_{LR}$ from a shared resource $|\Xi_n\rangle$ and clean registers. They execute isometric extensions of both rounds of their computation. Alice's first operation, for example, maps $AL$ to a retained register $K_a$, a message $M_b$ for Bob and a purifying register $F$. The final inverse local unitaries are chosen for the residual state $|\Theta\rangle$, which can differ from $|\Psi\rangle$.

[Original paper, arXiv:2505.23893v3](https://arxiv.org/abs/2505.23893v3)

## Cost of supplying the dilation

Consider the first local operation before imposing correctness of the entire computation. Its channel $AL\to K_a M_b$ can be arbitrary with both dimensions equal to $d$. A tester can save $F$ and use any intervening operation between two calls to that same local isometry. Providing both calls at fixed high joint accuracy costs $\Omega(d^2)$ ordinary queries to Alice's first local channel in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The two rounds of a computation generally use different gates. Retaining their purifications makes resource recovery possible even when the residual state differs from the working state.
