## Where the protocol uses the dilation

In Huang and Tang’s ideal functionality, a request specifies a sign $b\in\{+1,-1\}$ and a state $\rho$. The oracle returns $W^b\rho W^{-b}$ for the $W$ chosen at initialization. Their extension convention uses ancillary ones. With $r$ such qubits the forward column is

$$
V_W|\psi\rangle=W(|1\rangle^{\otimes r}\otimes|\psi\rangle).
$$

Tracing out the extra outputs gives the original map $\Phi$.

[Original paper, arXiv:2601.08969v1](https://arxiv.org/abs/2601.08969v1)

## Cost of supplying the dilation

Choose $b=+1$ twice and initialize a fresh bank of ancillas in $|1\rangle^{\otimes r}$ each time. The caller can process all first outputs and a reference before preparing the next input. Averaging the final joint state over the single hidden $W$ implements the joint test for a shared random dilation. For arbitrary square channels of dimension $d$ and sufficient width, fixed joint error $0<\varepsilon<1/2$ requires $\Omega(d^2)$ ordinary queries in the worst case.

A caller can store the first auxiliary output through one intervening channel query and exchange it with the second. This gives the switch in Fig. 1(b) and rules out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The obfuscator starts with circuit code, and the security definition limits which distinguishers can test it. A simulator given only $\Phi$ faces a different demand. It must reproduce the correlations between the two forward responses even for an unrestricted test. The inverse available in the ideal functionality would give the caller still more control.
