## Where the protocol uses the dilation

Bhargava and coauthors initialize the control in $\cos\alpha\lvert0\rangle+\sin\alpha\lvert1\rangle$. The two branches apply $U$ and $\widetilde U$ to the same system and clean ancillary register. Projecting the control onto $\lvert+\rangle$ gives a conditional Kraus operator for each environmental outcome $i$:

$$
\begin{aligned}
L_i&=\frac{\cos\alpha\,K_i+\sin\alpha\,\widetilde K_i}{\sqrt2},\\
p_+(\rho)&=\sum_i\operatorname{Tr}(L_i\rho L_i^\dagger).
\end{aligned}
$$

Here $K_i$ and $\widetilde K_i$ are the corresponding blocks of the two unitaries in the same basis. The selected output has numerator $\sum_i L_i\rho L_i^\dagger$ and normalization $p_+(\rho)$.

[Original paper, v1, Fig. 1(b) and “Conditions for a valid superposed channel”](https://arxiv.org/pdf/2606.10744v1)

## Cost of supplying the dilation

A definite control value selects one implementation. Using that branch twice with fresh ancillas and keeping both joint outputs gives two calls to one dilation. The first ancilla can be stored through an intervening channel for the exchange in Fig. 1(b). For arbitrary unknown $d$-dimensional channels, exact universal supply is impossible with finitely many ordinary queries. Fixed high joint accuracy requires $\Omega(d^2)$ queries in the worst case, even before the two implementations are given a common phase reference.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

If $\sum_i\widetilde K_i^\dagger K_i$ is proportional to the identity, $p_+$ is independent of the input. For nonzero $p_+$ the normalized port operation is then a linear channel. For Pauli arms, the coefficient of $\sigma_i$ in $L_i$ is proportional to $\cos\alpha\sqrt{p_i}+\sin\alpha\sqrt{\widetilde p_i}$, so an appropriate choice of amplitudes can cancel that error at the selected port. The success probability is a property of those arms and that choice of control.
