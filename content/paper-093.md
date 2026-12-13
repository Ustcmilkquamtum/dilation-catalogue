## Where the protocol uses the dilation

Lei and colleagues extend their composition construction in Theorem 2.2 to a link product. The first gate maps wires $0,2$ to $1,3,A_1$. The second takes wires $3,5$ to $4,6,A_2$. With tensor factors ordered for the connection, the joint isometry is

$$
(I_1\otimes V_2\otimes I_{A_1})(V_1\otimes I_5).
$$

Wire 1 and the first environment $A_1$ bypass the second gate.

[Original paper, arXiv:2309.03052v1](https://arxiv.org/abs/2309.03052v1)

## Cost of supplying the dilation

Isolate the reusable component $V_1$ and choose $\dim(H_0\otimes H_2)=\dim(H_1\otimes H_3)=d$. Its reduced channel is unrestricted. A tester can keep $A_1$ while using any intermediate channel on the available outputs and memory to prepare a second input for $V_1$. Joint simulation of those calls costs $\Omega(d^2)$ ordinary queries in the worst case at fixed high accuracy.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The displayed network uses two different gates. The repeated-call comparison concerns access to one component during construction. If the Choi operators are given, the paper also shows how to synthesize the network directly. If only the reduced network is needed, its shared wire can connect two ordinary calls.
