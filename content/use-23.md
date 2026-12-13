## Where the protocol uses the dilation

Rosgen compiles a circuit for $\Phi:\mathcal H\to\mathcal K$ using a unitary $U:\mathcal A\otimes\mathcal H\to\mathcal K\otimes\mathcal B$. The clean input $\lvert0\rangle_{\mathcal A}$ selects the column that dilates $\Phi$. Before $U$ the compiler dephases and conditionally mixes the input. It leaves the clean subspace intact. After $U$ it completely randomizes $\mathcal B$. Writing $\pi_{\mathcal B}=I_{\mathcal B}/\dim\mathcal B$, the action on that subspace is

$$
\begin{aligned}
&\Phi'(\lvert0\rangle\langle0\rvert\otimes\rho)\\
&\quad=\operatorname{Tr}_{\mathcal B}\!\left[
 U(\lvert0\rangle\langle0\rvert\otimes\rho)U^\dagger\right]\otimes\pi_{\mathcal B}\\
&\quad=\Phi(\rho)\otimes\pi_{\mathcal B}.
\end{aligned}
$$

Immediately before the final randomization, the circuit still has the entire dilation output.

[Original paper, v2, construction of the random-unitary approximation and the clean-subspace proposition](https://arxiv.org/pdf/0804.1936v2)

## Cost of supplying the dilation

Isolate the clean input column of $U$ before the randomization step. Used twice with fresh ancillas, it returns the same dilation of $\Phi$ on either side of an intervening operation. This suffices for the switch test. For arbitrary unknown $\Phi$ with $\dim\mathcal H=\dim\mathcal K=d$, supplying $U$ from ordinary queries is impossible exactly with a finite budget and requires $\Omega(d^2)$ queries in the worst case at fixed high joint accuracy.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

On a clean input the displayed output itself is easy to prepare: make one ordinary call to $\Phi$ and append $\pi_{\mathcal B}$. The compiler implements a random-unitary channel on the entire enlarged input space and controls its behavior outside that subspace as well. This separates the demand for an intermediate coherent gate from reproducing the output on the promised clean inputs.
