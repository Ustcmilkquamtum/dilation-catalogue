## Where the protocol uses the switch

Hirata and Tsukada's SWITCH term takes a qubit, a target and two function arguments $f,g$. Its branches compute $f(g(y))$ and $g(f(y))$. The arguments may contain measurements. The syntactic dilation of the program exposes unitaries $U_f,U_g$ and moves both inside the coherent conditional. Writing $P_b=|b\rangle\langle b|$ and leaving the untouched work registers implicit, the ordered products have the form

$$
P_0\otimes U_f U_g+P_1\otimes U_g U_f .
$$

Each argument has its own initialized workspace. The translated program discards those workspaces outside the conditional, after the branches have acted coherently.

[Original paper, v1, SWITCH example, string diagram for its syntactic dilation, and execution corollary](https://arxiv.org/pdf/2607.15873v1)

## Cost of supplying the switch

The execution corollary uses the implementations of the actual arguments. If the arguments instead arrive as ordinary black boxes for arbitrary unknown $d$-dimensional channels, executing the same SWITCH on every input would supply a universal switch. Theorem S2.7 excludes a deterministic implementation with finite query count. At fixed diamond error $0<\varepsilon<1/2$, the two channel oracles together must be called $\Omega(d)$ times in the worst case. This is a bound on providing the complete controlled-order transformation.

[Supplement, Theorem S2.7 and Sec. S3](../sources/supplement.pdf)

## Consequence for the protocol

For arguments presented as programs the compiler can locate the qubit initializations, unitary gates and discards, then change their placement in the joint circuit. This is how the language gives executable meaning to the quantum conditional. With opaque channel queries the intermediate workspace is internal to the device. It is precisely the information the translation uses to generate the coherent code.
