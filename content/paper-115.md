## Where the protocol uses the dilation

In the two-way key distribution example of Zhuang, Zhu and Shor, the first party prepares $RW$ and retains the reference $W$. Eve couples $R$ to a pure register $V$, forwards $S$ and stores $E$. The second party encodes $x$ on $S$. A device channel $\Psi$ then produces $B$, leaving the joint state $[(\Psi\circ\varepsilon_x)\otimes\operatorname{id}_E](\rho_{SE})$ available in the strengthened model used for the information bound.

[Original paper, arXiv:1609.08592v2](https://arxiv.org/abs/1609.08592v2)

## Cost of supplying the dilation

Take $\dim R=\dim S=d$ and allow arbitrary pure workspace. Every square channel from $R$ to $S$ can occur in the first interaction. A supplier of this gate lets a tester keep $E$ and intervene arbitrarily before repeating the same outbound coupling. Fixed high joint accuracy requires $\Omega(d^2)$ ordinary queries to the channel that forwards $S$ in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Giving Eve all of $B$ allows a collective measurement on the pairs $BE$. The return path carries evidence about $x$ after encoding. It uses a different channel from Eve's outbound coupling.
