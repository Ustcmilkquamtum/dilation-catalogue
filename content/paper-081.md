## Where the protocol uses the dilation

In the distributed CNOT simulation, Dulek and colleagues first run an arbitrary attack $A$ on plaintext registers $M^iM^j$ and side information $R$. They submit the data to the ideal gate and test later attacks for changes to encoded data and zero traps, including bit flips on the traps. The test flags determine whether to signal an abort.

[Original paper, arXiv:1909.13770v1](https://arxiv.org/abs/1909.13770v1)

## Cost of supplying the dilation

The attack convention enlarges $R$ to retain discarded systems. Write $D=M^iM^jR$ before enlargement. For an arbitrary square attack on $d=\dim D$ levels, the simulator can implement $V_A|\psi\rangle=U_A(|\psi\rangle_D|0\rangle_E)$. Two calls to the same first stage with fresh $E$ admit arbitrary processing of the first joint output with memory. At fixed joint error $0<\varepsilon<1/2$, furnishing this access from the reduced attack takes $\Omega(d^2)$ queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The measurement simulator withholds the actual input after its first attack. It challenges the next operation with $F|r\rangle$ for random Clifford $F$ and string $r$, checking the answer against $r$.
