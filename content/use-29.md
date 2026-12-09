## Where the protocol uses the dilation

In Rethinasamy, LaBorde and Wilde’s definition of Close Image, a supplied circuit implements $U:AE'\to BE$. Initializing $E'$ gives a dilation of $\mathcal N:A\to B$ for every input $\sigma_A$. Another circuit prepares a purification of a fixed state $\rho_B$. The promise distinguishes two ranges of

$$
\max_{\sigma_A} F\!\left(\rho_B,\,
 \operatorname{Tr}_E\!\left[U(\sigma_A\otimes\lvert0\rangle\langle0\rvert_{E'})U^\dagger\right]\right).
$$

The fidelity here uses the reduced state on $B$. The input specification nevertheless supplies the circuit implementing $U$, so its user has the environment as well until the trace is performed.

[Original paper, v2, definition “Problem of Close Image” and the ensuing QIP-EB(2) ensemble variant](https://arxiv.org/pdf/2309.10081v2)

## Cost of supplying the dilation

An implementation of the supplied gate can be run twice on fresh inputs with $E'$ initialized each time. Its environment outputs are then available on either side of an intervening channel call. A deterministic procedure furnishing this gate from $q$ ordinary calls to arbitrary unknown $\mathcal N$ would give a switch simulation with $q+1$ calls. Exact finite-query supply is impossible in general. Fixed high joint accuracy requires $\Omega(d)$ ordinary queries in the worst case on the square-channel family $\dim A=\dim B=d=2^n$. The fixed-state preparation circuit is a separate input throughout.

[Supplement, Sec. S4, Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

For a pure target $\rho_B=\lvert b\rangle\langle b\rvert$ and a supplied trial $\sigma_A$, a projection onto $\lvert b\rangle$ after a single ordinary channel call has success probability $\langle b\rvert\mathcal N(\sigma_A)\lvert b\rangle$, the squared fidelity used in the paper. The full decision problem optimizes over inputs and includes mixed targets. The supply bound concerns the more informative gate included in the instance. In the ensemble variant the entanglement-breaking restriction applies to the prover’s action.
