## Where the protocol uses the dilation

Aharonov, Kitaev and Nisan replace each gate $g$ of a known mixed-state circuit by a unitary $U_g$ acting on a clean ancilla. If the register $F$ is eventually discarded, then $g(\rho)=\operatorname{Tr}_F(V_g\rho V_g^\dagger)$, where $V_g|\psi\rangle=U_g(|\psi\rangle|0\rangle)$. Their subroutine theorem retains these workspaces. Writing $U_s$ for the unitary compiled from the subroutine and $C_{\rm copy}$ for the gates that copy its classical answer to register $Y$, the compute, copy and reverse stages act as

$$
(U_s^\dagger\otimes I_Y)\,C_{\rm copy}\,(U_s\otimes I_Y).
$$

Copying makes the answer register correlated with the computation. The authors therefore test for residual garbage after the reverse stage. If garbage remains, they copy the input bits to fresh ancillas before discarding the work registers.

[Original paper, v1, Substituting General Gates by Unitary Gates and the proof of the probabilistic subroutine theorem](https://arxiv.org/pdf/quant-ph/9806029v1)

## Cost of supplying the dilation

The theorem counts gates from an available family of unitary substitutions and their adjoints. A black-box supplier of the corresponding reusable coherent gate for a general unknown channel would already furnish its forward isometry on a fresh ancilla. Two successive forward calls to the same implementation suffice for Fig. S2(b). For a universal family including equal input and output dimensions $d$, exact deterministic supply has no finite ordinary-query implementation. Fixed joint error $0<\varepsilon<1/2$ requires $\Omega(d)$ queries in the worst case. The need for an inverse in uncomputation makes the compiler’s access assumption stronger still.

[Supplement, Fig. S2(b) and Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

For a subroutine of $k$ gates with $m$ input bits and $r$ answer bits, the construction uses $O(k+r+m)$ gates per substituted call. The $k$ term includes the forward and backward circuits, and the extra gates handle copying and the workspace. This overhead describes inlining given code. The dilation lower bound applies when a compiler is asked to manufacture a coherent replacement using only calls to the unknown reduced gate.
