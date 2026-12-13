## Where the protocol uses the dilation

In the pure-strategy description of oblivious string transfer, Alice’s first isometry $A_1$ takes an incoming message $X_1$ to an outgoing message $Y_1$ and private memory $Z_1$. The other party sees the message channel

$$
\mathcal N_1(\rho)=\operatorname{Tr}_{Z_1} A_1\rho A_1^\dagger .
$$

The remaining interactions can carry information from $Z_1$ forward into Alice’s final memory $Z_r$.

[Original paper, arXiv:1704.04033v1](https://arxiv.org/abs/1704.04033v1)

## Cost of supplying the dilation

Alice starts with a one-dimensional memory. With $\dim X_1=\dim Y_1=d$ and unrestricted $Z_1$, this first gate admits every square channel. Reusing that gate in two fresh executions allows arbitrary processing of the first message and private memory with a reference before the second input. At fixed joint error $0<\varepsilon<1/2$, supplying those calls from $\mathcal N_1$ costs $\Omega(d^2)$ queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Perfect correctness makes the projection for the chosen string $x_a$ nondisturbing. Alice then transforms $Z_r$ by $\Xi_a$ and tries the readout for $x_{1-a}$. Strategy fidelity governs this second attempt.
