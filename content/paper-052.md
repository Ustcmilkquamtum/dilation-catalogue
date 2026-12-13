## Where the protocol uses the dilation

In the block-encoding fidelity experiment, a preparation unitary produces $|\psi\rangle$ and a channel $\mathcal N$ describes the subsequent evolution. The general two-level unitary construction places the Kraus operators in the first block column of a unitary on a space of dimension $dN$. On the zero ancilla this gives

$$
|\psi\rangle|0\rangle\longmapsto\sum_{i=0}^{N-1}N_i|\psi\rangle|i\rangle .
$$

The resulting state purifies the output used in the block encoding.

[Original paper, arXiv:2305.11093v2](https://arxiv.org/abs/2305.11093v2)

## Cost of supplying the dilation

The first block column acts on every system input independently of how the input was prepared. Allow $N$ up to $d^2$ for arbitrary square channels. A provider of this gate must allow two uses of the same column on fresh ancillas, with arbitrary processing of the first joint output and a reference before the second input arrives. At fixed joint error $0<\varepsilon<1/2$ this takes $\Omega(d^2)$ ordinary queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The experiment encodes $F^2=\langle\psi|\mathcal N(|\psi\rangle\langle\psi|)|\psi\rangle$ as the all-zero amplitude, giving probability $F^4$. A direct projection of the reduced output onto $|\psi\rangle$ already has probability $F^2$.
