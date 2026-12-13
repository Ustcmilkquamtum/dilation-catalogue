## Where the protocol uses the dilation

Proposition 2 models one reverse step on $N$ qubits with a pure embedding $\tau_t$ on $N_\tau$ qubits. With $B$ discarded, the state retained on $A$ is

$$
\tilde\rho_{t-1}=\operatorname{Tr}_B[U(\tau_t\otimes\rho_t)U^\dagger] .
$$

The entropy decrease in this step is at most $N_\tau\ln 2$. The width of $B$ also limits how many independent Kraus operators the step can have.

[Original paper, arXiv:2401.07039v5](https://arxiv.org/abs/2401.07039v5)

## Cost of supplying the dilation

Set $d=2^N$ and allow $N_\tau=2N$. Varying $U$ now covers every square channel. Recreate the same $\tau_t$ on each call and expose both $A$ and $B$. A caller may process them with arbitrary memory before the second use at the same time setting. At fixed joint error $0<\varepsilon<1/2$, supplying this gate from ordinary denoising calls costs $\Omega(d^2)$ queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Sharing the trainable angles across different time steps still changes the gate input $\tau_t$. The numerical choice $N_\tau=N$ also limits the rank to $d$. The entropy budget applies across that trajectory, while the query bound uses the general single-step architecture.
