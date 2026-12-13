## Where the protocol uses the dilation

Shen and coauthors synthesize operations such as $K_1K_2+K_2K_1$ from a specified Kraus representation of a channel. Their query takes an input label $i$ and returns the coherent column $U_K\lvert i\rangle\lvert\psi\rangle=\sum_a\lvert i+a-1\rangle K_a\lvert\psi\rangle$. Tracing over that label gives the channel. Keeping it allows the algorithm to combine amplitudes for distinct Kraus histories. An idle sector of the supplied unitary also fixes a phase reference when histories of different lengths are combined.

[Shen et al., v1, “Operations on a coherent Kraus implementation,” active-column equation and Polynomial Kraus synthesis corollary](https://arxiv.org/abs/2610.08714v1)

## Cost of supplying the dilation

Fix the input label and initialize it afresh for each call. The two output columns implement one and the same isometry. Keeping the first label through an intervening operation gives exactly the freedom needed for the controlled exchange in Fig. 1(b). For arbitrary unknown $d$-dimensional channels, no finite number of ordinary queries suffices exactly. At fixed high joint accuracy even this forward part costs $\Omega(d^2)$ queries in the worst case. The polynomial also depends on the chosen Kraus basis and phase reference.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

For output polynomials $F_b(K)$ and normalization $\beta$, selecting the successful sector and discarding its label gives
     
$$
\rho\longmapsto \frac{1}{\beta^2}\sum_b F_b(K)\rho F_b(K)^\dagger .
$$

Its trace is the success probability on $\rho$. The synthesis query count measures calls to the complete coherent oracle. The forward column has to be available before the circuit can select a successful sector.
