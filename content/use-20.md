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

The circuit assumes coherent control of the two implementations with their relative phase fixed. A reusable implementation of even one arm would supply its full system–ancilla output twice on successive inputs. With another channel between those calls the controlled exchange in the switch circuit would yield both orders coherently. Supplying an arbitrary arm deterministically from ordinary channel queries is therefore impossible exactly with finite cost and requires $\Omega(d)$ queries in the worst case at fixed high joint accuracy for $d=2^n$.

[Supplement, Sec. S4, Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

If $\sum_i\widetilde K_i^\dagger K_i$ is proportional to the identity, $p_+$ is independent of the input. For nonzero $p_+$ the normalized port operation is then a linear channel. For Pauli arms, the coefficient of $\sigma_i$ in $L_i$ is proportional to $\cos\alpha\sqrt{p_i}+\sin\alpha\sqrt{\widetilde p_i}$, so an appropriate choice of amplitudes can cancel that error at the selected port. The success probability is a property of those arms and that choice of control.
