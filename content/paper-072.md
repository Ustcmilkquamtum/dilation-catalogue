## Where the protocol uses the dilation

The single effective query oracle maintains a flag $C$ and a private register $P$, initially zero. For $C=1$ it first applies $U_\Phi^\dagger$ to the query $Q$ and $P$. It flips $C$ in the subspace $P=0^m$, then applies $U_\Phi$ if the new flag is one. On the first request the last step produces

$$
U_\Phi(|\psi\rangle_Q|0^m\rangle_P) .
$$

[Original paper, arXiv:2603.00544v1](https://arxiv.org/abs/2603.00544v1)

## Cost of supplying the dilation

Consider the internal forward gate on its own. The definition permits every channel $\Phi$ on a $d$-dimensional query with sufficient private workspace. With a fresh $P$ on each use of the same gate, a caller can process the first $QP$ and a reference arbitrarily before the second query. Supplying both uses from ordinary $\Phi$ calls costs $\Omega(d^2)$ queries in the worst case at fixed joint error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The external caller gets $Q$ back. The oracle keeps $P$ and the flag, which govern its response to the next request. Opening a fresh private workspace on each call would change this one-time interface.
