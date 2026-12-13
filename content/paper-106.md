## Where the protocol uses the dilation

In Ozawa's indirect measurement model, the probe starts in $\lvert\xi\rangle$ and a unitary $U$ couples it to the object. For pointer $M$, target observable $A$ and another object observable $B$, the two differences are

$$
\begin{aligned}
N(A)&=U^\dagger(I\otimes M)U-A\otimes I,\\
D(B)&=U^\dagger(B\otimes I)U-B\otimes I.
\end{aligned}
$$

Their root mean squares in the initial joint state quantify noise and disturbance.

[Original paper, arXiv:quant-ph/0307057v1](https://arxiv.org/abs/quant-ph/0307057v1) · [Related source, arXiv:1007.3076v1](https://arxiv.org/abs/1007.3076v1)

## Cost of supplying the dilation

Ozawa's pure-probe realization covers every channel on an object of dimension $d$. Stop the apparatus after the coupling and before pointer readout. A tester can keep the first probe, process the output and reference arbitrarily, then use the same coupling with a fresh probe. Fixed high accuracy on the joint result requires $\Omega(d^2)$ ordinary queries to the channel on the object in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Ozawa also gives a statistical procedure using pointer data from three input preparations proportional to $\lvert\psi\rangle$, $A\lvert\psi\rangle$ and $(A+I)\lvert\psi\rangle$ when these are nonzero. Estimating the noise this way uses an existing apparatus. Supplying its reusable coherent interaction asks for access to both outgoing systems.
