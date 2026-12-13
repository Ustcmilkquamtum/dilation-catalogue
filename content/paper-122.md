## Where the protocol uses the switch

In the order configuration of the network of Guha, Roy and Chiribella, Alice’s local encoding produces a signal $T$ that can remain correlated with Charlie’s control $C$. The opening equations for communication with entangled control give the joint channel with Kraus operators

$$
S_{ij}=F_iE_j\otimes|0\rangle\langle0|+E_jF_i\otimes|1\rangle\langle1|.
$$

Bob receives the output signal while Charlie measures his control.

[Original paper, arXiv:2206.05247v1](https://arxiv.org/abs/2206.05247v1)

## Cost of supplying the switch

Take the network stage before Charlie’s measurement and let $\mathcal E,\mathcal F$ range independently over channels on a $d$-dimensional signal. A simulator must preserve the joint output on arbitrary $TC$ inputs, including correlations with any reference kept by Alice. This full switch requires $\Theta(d^2)$ total ordinary queries in the worst case at fixed diamond distance $0<\varepsilon<1/2$, and no finite number gives exact universal simulation.

[v4, Theorem S3.4](../v4/2611.10615v4.pdf#page=35) · [Corollary S3.10](../v4/2611.10615v4.pdf#page=50)

## Consequence for the protocol

A control measurement in a superposition basis can turn the off-diagonal blocks of the encoded input into differences between Bob’s conditional states. The perfect transmission examples use specific erasing channels. Their decoding performance tests only those channels and the chosen encoding.
