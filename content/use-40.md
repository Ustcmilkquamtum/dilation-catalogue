## Where the protocol uses the switch

Hirata and Tsukada's SWITCH term takes a qubit, a target and two function arguments $f,g$. Its branches compute $f(g(y))$ and $g(f(y))$. The arguments may contain measurements. The syntactic dilation of the program exposes unitaries $U_f,U_g$ and moves both inside the coherent conditional. Writing $P_b=|b\rangle\langle b|$ and leaving the untouched work registers implicit, the ordered products have the form

$$
P_0\otimes U_f U_g+P_1\otimes U_g U_f .
$$

Each argument has its own initialized workspace. The translated program discards those workspaces outside the conditional, after the branches have acted coherently.

[Original paper, v1, SWITCH example, string diagram for its syntactic dilation, and execution corollary](https://arxiv.org/pdf/2607.15873v1)

## Cost of supplying the switch

The execution corollary starts with implementations of its arguments. Given only ordinary access to two arbitrary unknown channels on $d$ dimensions, executing SWITCH on the joint input would realize the universal quantum switch. No finite deterministic circuit does this exactly. At fixed diamond distance $0<\varepsilon<1/2$, the $O(d^2/\varepsilon)$ construction and the $\Omega(d^2)$ lower bound give an optimal worst-case total of $\Theta(d^2)$ queries to the two channels.

[v4, Theorem S3.4](../v4/2611.10615v4.pdf#page=35) · [Corollary S3.10](../v4/2611.10615v4.pdf#page=50)

## Consequence for the protocol

For arguments presented as programs the compiler can locate the qubit initializations, unitary gates and discards, then change their placement in the joint circuit. This is how the language gives executable meaning to the quantum conditional. With opaque channel queries the intermediate workspace is internal to the device. It is precisely the information the translation uses to generate the coherent code.
