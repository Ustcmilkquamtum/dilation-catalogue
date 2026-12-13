## Where the protocol uses the dilation

The appendix of Dunjko, Taylor and Briegel assigns the agent a memory $R_A$ and the environment a memory $R_E$. They take turns acting on a communication register $R_C$. After either turn a tester couples its record $R_T$ to the interface by $\lvert x\rangle_{R_C}\lvert t\rangle_{R_T}\mapsto\lvert x\rangle_{R_C} U^x\lvert t\rangle_{R_T}$. The circuit also shows enlarged private memories that implement each transition unitarily.

[Original paper, arXiv:1610.08251v1](https://arxiv.org/abs/1610.08251v1) · [Related source, arXiv:1507.08482v1](https://arxiv.org/abs/1507.08482v1)

## Cost of supplying the dilation

Fix one agent transition on $R_A R_C$, a space of dimension $d$. The model allows any channel there. Initializing a fresh private workspace $F$ and retaining its output gives an isometry into $R_A R_C F$. A supplier of that gate must support two calls to the same isometry with arbitrary processing of the first output between them. Any fixed joint error strictly between zero and one half requires $\Omega(d^2)$ ordinary queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The independent tester acts only through $R_C$. It can accumulate a history without ever inspecting $F$. The query bound concerns reconstructing the enlarged transition, while the learning experiment evaluates the record available through the interface.
