## Where the protocol uses the dilation

Aharonov, Kitaev and Nisan replace each gate $g$ of a known mixed-state circuit by a unitary $U_g$ acting on a clean ancilla. If the register $F$ is eventually discarded, then $g(\rho)=\operatorname{Tr}_F(V_g\rho V_g^\dagger)$, where $V_g|\psi\rangle=U_g(|\psi\rangle|0\rangle)$. Their subroutine theorem retains these workspaces. Writing $U_s$ for the unitary compiled from the subroutine and $C_{\rm copy}$ for the gates that copy its classical answer to register $Y$, the compute, copy and reverse stages act as

$$
(U_s^\dagger\otimes I_Y)\,C_{\rm copy}\,(U_s\otimes I_Y).
$$

Copying makes the answer register correlated with the computation. The authors therefore test for residual garbage after the reverse stage. If garbage remains, they copy the input bits to fresh ancillas before discarding the work registers.

[Original paper, v1, Substituting General Gates by Unitary Gates and the proof of the probabilistic subroutine theorem](https://arxiv.org/pdf/quant-ph/9806029v1)

## Cost of supplying the dilation

A unitary substitution can be run twice on clean workspaces. Keeping the first workspace through an intervening channel gives the two successive calls to the same isometry in Fig. 1(b). A compiler restricted to ordinary queries to arbitrary unknown $d$-dimensional channels cannot supply these calls exactly at finite cost. Fixed high joint accuracy requires $\Omega(d^2)$ queries in the worst case, even before asking for the adjoint used in uncomputation.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

For a subroutine of $k$ gates with $m$ input bits and $r$ answer bits, the construction uses $O(k+r+m)$ gates per substituted call. The $k$ term includes the forward and backward circuits, and the extra gates handle copying and the workspace. This overhead describes inlining given code. The compiler obtains its inverse by reversing the given circuit.
