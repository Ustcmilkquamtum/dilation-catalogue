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

The input resource includes two coherent arms and fixes how their environment bases and relative phase fit together. A device that could supply such arms for reuse could supply either arm on two successive inputs. These two uses alone enable a switch by admitting one additional channel call between them. For an arbitrary unknown channel on a $d=2^n$ dimensional system, no deterministic finite-query supplier is exact, and fixed high joint accuracy requires $\Omega(d)$ ordinary queries in the worst case. Choosing an independently rotated dilation for each arm would change the specified pairing.

[Supplement, Sec. S4, Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

The paper studies when the port map distinguishes pure input states up to global phase. Independently rotating one set of Kraus operators preserves its individual channel and can change $T$, hence the observable port map. The query estimate concerns obtaining the coherent arms before they are paired. The frame conditions in the paper address the subsequent injectivity question for a given pairing.
