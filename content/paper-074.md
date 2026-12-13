## Where the protocol uses the dilation

In Altenkirch and Grattage’s finite quantum computation model a program specifies a heap $H$ with initialization vector $h$, garbage $G$ and a unitary $\phi$ from $A\otimes H$ to $B\otimes G$. In the companion implementation, the isometric evaluator returns the action

$$
V|\psi\rangle=\phi(|\psi\rangle_A|h\rangle_H)
$$

along with the garbage size. The reduced evaluator implements $\rho\mapsto\operatorname{Tr}_G V\rho V^\dagger$.

[Original paper, arXiv:quant-ph/0409065v1](https://arxiv.org/abs/quant-ph/0409065v1) · [Companion paper, arXiv:0806.2735v1](https://arxiv.org/abs/0806.2735v1) (qpl08.tex, lines 1040–1059)

## Cost of supplying the dilation

Set $\dim A=\dim B=d$ and allow sufficiently large heap and garbage registers. The abstract unitary model then includes every square channel. Running the same reversible implementation twice with freshly initialized heaps lets a caller use $BG$ and a reference to prepare the next input by any intervening operation. Reconstructing this access from the reduced evaluator costs $\Omega(d^2)$ queries in the worst case at fixed joint error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The compiler has the program and can preserve the garbage wires when composing circuits. A black box for the reduced semantics has already erased those wires. This difference arises before any choice of an elementary gate alphabet for the implementation.
