## Where the protocol uses the dilation

In the Close Images reduction each circuit introduces its ancillas at the start and postpones every discard to the end. Writing $U_1$ for the first piece including initialization, one of the channels has the form

$$
Q_1(\rho)=\operatorname{Tr}_{B_n} V\rho V^\dagger,\qquad V=U_n\cdots U_1 .
$$

Before this trace, the output $B_nK_n$ still contains the work registers. Corresponding registers at earlier cuts enter the consistency checks.

[Original paper, arXiv:0712.2595v1](https://arxiv.org/abs/0712.2595v1)

## Cost of supplying the dilation

Consider $V$ before cutting the circuit. Equal input and retained output dimensions $d$ and sufficient workspace allow every square channel. Retain all of $B_nK_n$ and intervene arbitrarily on those outputs and a reference. Then rerun the same gate sequence with fresh ancillas. At fixed joint error $0<\varepsilon<1/2$, supplying those successive runs from ordinary calls to $Q_1$ costs $\Omega(d^2)$ queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The reduction has a gate list that specifies where to cut and which registers to compare. The parallel pieces take separate proposed states. Their depth and the probability of passing the swap tests are distinct from the cost of supplying the uncut coherent operation.
