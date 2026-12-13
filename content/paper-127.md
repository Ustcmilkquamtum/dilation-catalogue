## Where the protocol uses the switch

In the collision model of Molitor and colleagues, the joint switch uses

$$
W_{ij}=M_iN_j\otimes|0\rangle\langle0|+N_jM_i\otimes|1\rangle\langle1|.
$$

The target stays isolated while the control interacts with its bath. Each fresh thermal qubit $\Theta_E$ then induces the control channel

$$
\Lambda(X)=\operatorname{Tr}_E[U_{CE}(X\otimes\Theta_E)U_{CE}^\dagger].
$$

After $n$ collisions the experiment measures the Pauli observable $X$ on the control.

[Original paper, arXiv:2405.09631v1](https://arxiv.org/abs/2405.09631v1)

## Cost of supplying the switch

Consider supplying the joint stage immediately before the first collision. Its Kraus operators define a channel on the full system and control space. Requiring this channel for arbitrary input states with a reference and every pair of $d$-dimensional maps costs $\Theta(d^2)$ total ordinary queries at fixed diamond distance $0<\varepsilon<1/2$ in the worst case. No finite universal simulation is exact.

[v4, Theorem S3.4](../v4/2611.10615v4.pdf#page=35) · [Corollary S3.10](../v4/2611.10615v4.pdf#page=50)

## Consequence for the protocol

The experiment starts with a product state. In the interaction picture for the target’s free evolution, applying $\operatorname{id}_S\otimes\Lambda^n$ and retaining the measurement outcome cannot increase trace distance between joint states. Thus an accurate switch controls the error in the joint record and target, even though postselection on a rare record can amplify conditional error.
