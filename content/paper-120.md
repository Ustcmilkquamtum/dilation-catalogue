## Where the protocol uses the switch

In the optical implementation of the quantum switch by Wechs and colleagues, a path qubit enters at $P_{\rm c}$ alongside a target at $P_{\rm t}$. Path $1$ sends the target through $A_1$ and then $A_2$. Path $2$ reverses their order. Temporarily removing mirrors between time slots redirects the photon to the remaining operation. The output includes both $F_{\rm t}$ and $F_{\rm c}$.

[Original paper, arXiv:2101.08796v3](https://arxiv.org/abs/2101.08796v3)

## Cost of supplying the switch

For Kraus operators $A_{1i},A_{2j}$ the two path amplitudes share the indices $i,j$. The joint operator is

$$
A_{2j}A_{1i}\otimes|1\rangle\langle1|+A_{1i}A_{2j}\otimes|2\rangle\langle2|.
$$

Reproducing this channel for arbitrary $d$-dimensional operations and arbitrary inputs with a reference is the full switch problem. At fixed diamond distance $0<\varepsilon<1/2$ it takes $\Theta(d^2)$ total ordinary queries in the worst case. No finite budget suffices exactly.

[v4, Theorem S3.4](../v4/2611.10615v4.pdf#page=35) · [Corollary S3.10](../v4/2611.10615v4.pdf#page=50)

## Consequence for the protocol

Measuring the path on entry still sends the target through both devices, but removes the off-diagonal output blocks. The optical proposal supplies coherent routing as a physical resource. The query count concerns simulating the resulting channel with ordinary access to the devices.
