## Where the protocol uses the dilation

In the channel construction of Cai, Govindarajan and Junge, the working system $A$ has $n$ qubits and the auxiliary register $F$ has $2n$. Each pulse prepares another qubit $E$ in $|0\rangle$ or $|1\rangle$, evolves $EFA$ with the same Hamiltonian and discards $E$. The pulse sequence approximates a chosen unitary channel on $FA$ in diamond norm.

[Original paper, arXiv:2610.01932v1](https://arxiv.org/abs/2610.01932v1)

## Cost of supplying the dilation

With $d=2^n$, initializing $F$ to zero restricts the target unitary to $V=U(|0\rangle_F\otimes I_A)$. Its $d^2$ environment levels accommodate every channel on $A$. The target can be reused with a fresh $F$ on the next call. A supplier working from that reduced channel alone must spend $\Omega(d^2)$ queries in the worst case to furnish two successive uses of this same column with arbitrary intervening operations and memory at fixed joint error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The synthesis procedure can choose pulse settings for a specified joint target and discard $F$ at the end. The query comparison asks what access to the reduced channel reveals about such a target. Pulse count and evolution time depend on the control construction.
