## Where the protocol uses the dilation

In the operational interpretation of the quantum information bottleneck, Datta, Hirche and Winter give Alice an encoder $U_X\colon X^n T_X\to WV$. She sends $W$ to Charlie and leaves $V$ untouched. Charlie combines $W$, his entanglement share $T_W$ and Bob's message $\widetilde W$ to recover $WY^n$. The fidelity comparison keeps $V$ and the source reference $R^n$ alongside that output.

[Original paper, arXiv:1810.03644v1](https://arxiv.org/abs/1810.03644v1)

## Cost of supplying the dilation

Before optimizing rates, take $\dim(X^n T_X)=\dim W=d$. Any channel from the input to $W$ fits the encoder definition. Supplying $U_X$ from that channel lets a tester store the first $V$ and apply arbitrary processing between successive uses of the same encoder. Accuracy on their joint state requires $\Omega(d^2)$ ordinary queries in the worst case for fixed $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

A decoder that reproduces the marginal on $Y^n$ could still disturb correlations between $W$ and $V$. Keeping $V$ in the fidelity test detects such changes. The coding rates measure the sizes of the transmitted messages once Alice has chosen and implemented her encoder.
