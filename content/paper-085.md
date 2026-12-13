## Where the protocol uses the dilation

In their discussion of autonomous programs beyond unitary circuits, Meier and colleagues load a sequence of gates onto a punch card. At ideal timing the sequence implements a unitary $V_{\mathcal E}$ on the whole target. For a channel on $k$ qubits the initialized program can act as $V_{\mathcal E}(\lvert\psi\rangle\lvert0\rangle)=\sum_i K_i\lvert\psi\rangle\lvert i\rangle$. A preparation step lets the data start in any pure state.

[Original paper, arXiv:2402.00111v1](https://arxiv.org/abs/2402.00111v1)

## Cost of supplying the dilation

Set $d=2^k$ and reserve $2k$ extra target qubits. Their $d^2$ levels accommodate every square channel on the data. Use the same punch card twice with fresh auxiliary qubits each time. A tester can save the first target, apply any intervening operation with memory and check the second target jointly with the retained registers. For this joint test, simulating the program from the data channel alone costs $\Omega(d^2)$ queries in the worst case at fixed high accuracy.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The clock controls when the instructions act. A programmer who already knows the gates can evaluate how timing errors affect their execution. The query cost enters earlier if only the reduced data channel is given and the programmer must also supply its coherent action on the extra qubits.
