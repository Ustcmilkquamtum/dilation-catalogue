## Where the protocol uses the dilation

The gluing construction in *Holonomy for Quantum Channels* applies one of two joint unitaries according to the path, with the same initial ancilla $|a\rangle$. For Kraus families $\{V_n\}$ and $\{W_m\}$ the off-diagonal path block $X$ evolves as

$$
X\longmapsto\sum_{n,m} C_{nm}V_nXW_m^\dagger,\qquad CC^\dagger\leq I .
$$

The overlaps of the two sets of ancilla states determine $C$. Rotating the ancilla conditionally on the path changes those overlaps.

[Original paper, arXiv:0711.2140v2](https://arxiv.org/abs/0711.2140v2)

## Cost of supplying the dilation

Fix the path to zero and stop before discarding the ancilla. This isolates one full interaction for any square channel of dimension $d$. Use that same arm twice with fresh $|a\rangle$, allowing an arbitrary operation on the first outputs and a memory between calls. At fixed joint error $0<\varepsilon<1/2$ the worst-case cost from ordinary calls to that arm is $\Omega(d^2)$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

A prescribed gluing also needs relative alignment of the two implementations. Separate channel observations leave this alignment undetermined. The general gluing construction precedes the rank and overlap conditions used to define holonomy along a sequence.
