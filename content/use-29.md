## Where the protocol uses the dilation

In Rethinasamy, LaBorde and Wilde’s definition of Close Image, a supplied circuit implements $U:AE'\to BE$. Initializing $E'$ gives a dilation of $\mathcal N:A\to B$ for every input $\sigma_A$. Another circuit prepares a purification of a fixed state $\rho_B$. The promise distinguishes two ranges of

$$
\max_{\sigma_A} F\!\left(\rho_B,\,
 \operatorname{Tr}_E\!\left[U(\sigma_A\otimes\lvert0\rangle\langle0\rvert_{E'})U^\dagger\right]\right).
$$

The fidelity here uses the reduced state on $B$. The input specification nevertheless supplies the circuit implementing $U$, so its user has the environment as well until the trace is performed.

[Original paper, v2, definition “Problem of Close Image” and the ensuing QIP-EB(2) ensemble variant](https://arxiv.org/pdf/2309.10081v2)

## Cost of supplying the dilation

Leave the state-preparation circuit untouched. Initializing $E'$ afresh at the channel gate supplies the same dilation on two successive inputs. Retaining the environment between calls permits one intervening channel query and the exchange in Fig. 1(b). For arbitrary unknown $\mathcal N$ with $\dim A=\dim B=d$, no finite circuit supplies the gate exactly from ordinary calls. The two forward uses alone cost $\Omega(d^2)$ queries in the worst case at fixed high joint accuracy.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

For a pure target $\rho_B=\lvert b\rangle\langle b\rvert$ and a supplied trial $\sigma_A$, a projection onto $\lvert b\rangle$ after a single ordinary channel call has success probability $\langle b\rvert\mathcal N(\sigma_A)\lvert b\rangle$, the squared fidelity used in the paper. The full decision problem optimizes over inputs and includes mixed targets. The ensemble variant places the entanglement-breaking restriction on the prover’s action.
