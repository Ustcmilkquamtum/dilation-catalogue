## Where the protocol uses the dilation

Zhi and colleagues analyze an entangle-and-measure strategy in the security section. The observer starts with the same pure probe $\lvert E\rangle$ for every signal basis state and applies $U_E\lvert k,E\rangle=\sum_h a_{kh}\lvert h\rangle\lvert e_{kh}\rangle$. The signal continues to the next participant. The observer keeps the second register, which can carry information about the shares already encoded in the signal.

[Original paper, arXiv:2006.12790v1](https://arxiv.org/abs/2006.12790v1) · [Related source, arXiv:1801.05939v1](https://arxiv.org/abs/1801.05939v1) · [Related source, arXiv:2009.14598v1](https://arxiv.org/abs/2009.14598v1)

## Cost of supplying the dilation

Unitarity makes the joint columns orthonormal. For any isometry $V$, its component $(\langle h\rvert\otimes I)V\lvert k\rangle$ can serve as $a_{kh}\lvert e_{kh}\rangle$. Thus an unrestricted probe accommodates every channel on $d$ signal levels. Consider supplying this interaction twice from its signal marginal, with fresh probes prepared alike. The tester may keep the first probe through any intervening operation. Reproducing the joint state costs $\Omega(d^2)$ ordinary queries in the worst case at fixed high accuracy.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The protocol subsequently asks which interactions leave the prescribed checks undisturbed. Those conditions narrow the admissible probe states. The query comparison applies to the general coupling before those checks and leaves the observer's information about the secret to the security analysis.
