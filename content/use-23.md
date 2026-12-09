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

The compilation starts from a circuit and uses its coherent gate $U$. If $\Phi$ arrives only as an ordinary unknown channel, a universal device supplying $U$ would also supply its clean column twice in sequence. Those two calls can surround one call to another channel in the switch circuit. The exact query obstruction and the $\Omega(d)$ worst-case bound at fixed high joint accuracy therefore apply to supplying the coherent gate, already on the family $\dim\mathcal H=\dim\mathcal K=d=2^n$.

[Supplement, Sec. S4, Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

On a clean input the displayed output itself is easy to prepare: make one ordinary call to $\Phi$ and append $\pi_{\mathcal B}$. The compiler implements a random-unitary channel on the entire enlarged input space and controls its behavior outside that subspace as well. This separates the demand for an intermediate coherent gate from reproducing the output on the promised clean inputs.
