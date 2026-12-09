## Where the protocol uses the dilation

Shen and coauthors synthesize operations such as $K_1K_2+K_2K_1$ from a specified Kraus representation of a channel. Their query takes an input label $i$ and returns the coherent column $U_K\lvert i\rangle\lvert\psi\rangle=\sum_a\lvert i+a-1\rangle K_a\lvert\psi\rangle$. Tracing over that label gives the channel. Keeping it allows the algorithm to combine amplitudes for distinct Kraus histories. An idle sector of the supplied unitary also fixes a phase reference when histories of different lengths are combined.

[Shen et al., v1, “Operations on a coherent Kraus implementation,” active-column equation and Polynomial Kraus synthesis corollary](https://arxiv.org/abs/2610.08714v1)

## Cost of supplying the dilation

Two forward calls with the same input label supply successive uses of one dilation, with a fresh label register at each call. If a circuit supplied this operation for arbitrary unknown $d$-dimensional channels using $q$ ordinary queries, it could place a second channel between the two calls and simulate the switch in $q+1$ queries. This rules out exact deterministic supply with finitely many queries and gives $q=\Omega(d)$ in the worst case at fixed high joint accuracy. Specifying the Kraus basis and its phase reference gives the synthesis circuit additional implementation data.

[Supplement, Sec. S4, Eqs. (113)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

For output polynomials $F_b(K)$ and normalization $\beta$, selecting the successful sector and discarding its label gives
     
$$
\rho\longmapsto \frac{1}{\beta^2}\sum_b F_b(K)\rho F_b(K)^\dagger .
$$

Its trace is the success probability on $\rho$. The synthesis query count measures calls to the complete coherent oracle. The dilation bound identifies a cost already incurred in making its forward column available, before either the polynomial or the successful outcome is selected.

