## Where the protocol uses the dilation

Liu, Han and Nour pad the two Kraus families to equal length and form $V_A=\sum_i A_i\otimes\lvert i\rangle$ and $V_B=\sum_i B_i\otimes\lvert i\rangle$. Both arms use the same environment basis. After recombination, port zero has joint amplitude $(V_A+e^{i\theta}V_B)/2$. Its probability on $\rho$ is $\operatorname{Tr}(E_\theta\rho)/4$, with

$$
\begin{aligned}
E_\theta
 &=\sum_i(A_i+e^{i\theta}B_i)^\dagger(A_i+e^{i\theta}B_i)\\
 &=2I+e^{i\theta}T+e^{-i\theta}T^\dagger,\\
T&=\sum_i A_i^\dagger B_i.
\end{aligned}
$$

Trace preservation gives the $2I$ term. The environment contraction pairs $A_i$ with $B_i$ at the same index in $T$. The probability above gives the trace of the unnormalized output at port zero. To compare two incident states the authors keep the full output operator. With $M_i=A_i+e^{i\theta}B_i$, it is $\Psi_\theta(\rho)=\tfrac14\sum_i M_i\rho M_i^\dagger$.

[Original paper, v1, interferometric coupling, port map and port-frame criterion](https://arxiv.org/pdf/2604.24363v1)

## Cost of supplying the dilation

Choose one arm and keep its environment before the two arms interfere. Supplying that arm on demand permits two successive calls to the same isometry with a channel between them. For arbitrary unknown $d$-dimensional channels, the resulting switch rules out exact deterministic supply with finitely many ordinary queries. At fixed high joint accuracy even this one arm costs $\Omega(d^2)$ queries in the worst case. The port map also depends on the pairing of the two environment bases.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The paper studies when the port map distinguishes pure input states up to global phase. Independently rotating one set of Kraus operators preserves its individual channel and can change $T$, hence the observable port map. The frame conditions characterize injectivity once that pairing is fixed.
