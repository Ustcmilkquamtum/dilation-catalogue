## Where the protocol uses the dilation

In the repeated measurement model of Girotti and Vitale, each fresh probe starts in $|\chi\rangle$. After $U$ acts, result $i$ selects $a_i=\langle i|U|\chi\rangle$. Two successive results $i,j$ give the unnormalized system state $a_j a_i\rho a_i^\dagger a_j^\dagger$. Its trace is the probability of this record.

[Original paper, arXiv:2509.13377v1](https://arxiv.org/abs/2509.13377v1)

## Cost of supplying the dilation

Consider the finite-dimensional instances of the apparatus. On a system of dimension $d$, a probe of dimension $d^2$ allows every channel $\mathcal A(\rho)=\sum_i a_i\rho a_i^\dagger$. Furnishing the same coupling twice with the whole probe available before each readout permits arbitrary intervening processing with memory. Fixed joint error $0<\varepsilon<1/2$ costs $\Omega(d^2)$ ordinary queries to $\mathcal A$ in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

A qubit dephasing channel illustrates the importance of readout. Projectors onto the two basis states produce pure conditional outputs. The equivalent Kraus family $I/\sqrt2,Z/\sqrt2$ preserves each input’s purity along every trajectory. Averaging over outcomes erases this distinction, which matters for the long-time purification question.
