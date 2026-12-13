## Where the protocol uses the dilation

Guţă and Kiukas prepare every incoming unit in $|\chi\rangle$ and repeat one interaction $U$. Writing $K_i=\langle i|U|\chi\rangle$ on the system, two collisions produce, in chronological order,

$$
\sum_{i,j}K_jK_i|\varphi\rangle_S\otimes|i\rangle_{E_1}|j\rangle_{E_2}.
$$

The investigator can trace out $S$ and measure the field $E_1E_2$. Ordinary queries to the system channel trace out precisely those units.

[Original paper, arXiv:1402.3535v1](https://arxiv.org/abs/1402.3535v1) · [Related source, arXiv:2603.20761v1](https://arxiv.org/abs/2603.20761v1) · [Related source, arXiv:2204.08964v5](https://arxiv.org/abs/2204.08964v5)

## Cost of supplying the dilation

The model admits every family with $\sum_iK_i^\dagger K_i=I$. With $d^2$ levels per unit this covers all channels on a $d$-dimensional system. Access to the collision gate also lets a caller intervene between collisions, performing any operation on $SE_1$ and a reference before the same $U$ acts on a fresh unit. Matching every such joint experiment at fixed error $0<\varepsilon<1/2$ requires $\Omega(d^2)$ ordinary queries in the worst case.

The two emitted units take the role of the two environments in Fig. 1(b). One intervening query then gives the switch, ruling out finite exact supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

An uninterrupted field measurement uses one particular evolution between emissions. Statistical precision for a parameter in a primitive family depends on the field states it produces.
