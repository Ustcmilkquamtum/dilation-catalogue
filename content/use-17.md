## Where the protocol uses the dilation

Oi assigns independent pure environments $F$ and $E$ to the two arms. One arm applies $U$ to the system and $F$, leaving $E$ in $\lvert e_0\rangle$. The other applies $V$ to the system and $E$, leaving $F$ in $\lvert f_0\rangle$. Write $u_0=\langle f_0\rvert U\lvert f_0\rangle$ and $v_0=\langle e_0\rvert V\lvert e_0\rangle$. Taking the inner product between the two branch outputs projects each active environment back onto the state left untouched in the other branch. The fringe for internal state $\rho$ has complex overlap

$$
\operatorname{Tr}_{SEF}\!\left[
 \widetilde U^\dagger\widetilde V
 (\rho\otimes\lvert e_0 f_0\rangle\langle e_0 f_0\rvert)\right]
 =\operatorname{Tr}_S(u_0^\dagger v_0\rho),
$$

where the tildes extend each arm by the identity on the spectator environment.

[Original paper, v2, path-unitary construction and definition of coherent fidelity](https://arxiv.org/pdf/quant-ph/0303178v2)

## Cost of supplying the dilation

Block one arm and run the other twice with a fresh environment each time. If the joint output is available before the next input, one intervening channel and a controlled exchange give the switch. A universal implementation of an arm for arbitrary unknown $d$-dimensional channels therefore costs $\Omega(d^2)$ ordinary queries in the worst case at fixed high joint accuracy and admits no finite exact construction. Interfering the two arms further requires a definite relative phase.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

With the maximally mixed input the visibility is $|\operatorname{Tr}(u_0^\dagger v_0)|/d$. Which environmental record counts as “unchanged” affects this number. For example, an arm can leave the system intact while rotating its environment to an orthogonal state. This keeps the identity channel on the system but makes its interference with an untouched arm vanish.
