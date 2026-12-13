## Where the protocol uses the dilation

Say and Yakaryılmaz describe a real-time quantum finite automaton with a main register and an auxiliary register. For a letter $\sigma$, the unitary sends $|\omega_1\rangle|\psi\rangle$ to $\sum_j|\omega_j\rangle E_{\sigma,j}|\psi\rangle$. The measured auxiliary index is recorded in the classical state, enabling the machine to restore the auxiliary to $|\omega_1\rangle$ on the next step.

[Original paper, arXiv:1406.4048v1](https://arxiv.org/abs/1406.4048v1)

## Cost of supplying the dilation

With $d$ main states and sufficiently many auxiliary levels, the normalized column represents any transition channel $\mathcal E_\sigma$ on the main register. A provider of the joint gate can run that column on two successive inputs, handing back both registers before each auxiliary measurement. Allowing arbitrary intervening operations with memory and fixed joint error $0<\varepsilon<1/2$ requires $\Omega(d^2)$ ordinary queries to $\mathcal E_\sigma$ in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

For a word ending in $\sigma$, the reduced update is simply $\rho\mapsto\sum_j E_{\sigma,j}\rho E_{\sigma,j}^\dagger$. Iterating the letter channels and measuring the accepting subspace therefore gives the acceptance probability without reconstructing the auxiliary outputs.
