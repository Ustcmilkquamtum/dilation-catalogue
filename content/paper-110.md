## Where the protocol uses the dilation

Hayden and colleagues derive a forward-assisted code by purifying the encoder's marginal Choi operator $Z^{AA'}/(\lvert B\rvert\lvert C\rvert)$. Its partial trace over $A'$ is $I_A$, so the purification determines an encoding isometry $V\colon A\to A'R$. Alice feeds $A'$ into $\mathcal N\colon A'\to BC$. The full register $R$ travels unchanged to the decoder acting on $RBC$.

[Original paper, arXiv:2505.07218v1](https://arxiv.org/abs/2505.07218v1)

## Cost of supplying the dilation

The query returns only the encoder output headed for the noisy link, via $\rho\mapsto\operatorname{Tr}_R(V\rho V^\dagger)$. For $\dim A=\dim A'=d$ the code definition permits any such encoder marginal. A tester can save $R$ and intervene arbitrarily between two calls to the same encoder. Reproducing the joint outputs at fixed high accuracy costs $\Omega(d^2)$ queries to that marginal in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

A noiseless link can carry $R$ once Alice has produced it. Ordinary access to the encoder marginal alone loses its correlations with $A'$. The query bound applies at this preparation stage, before the noisy broadcast channel or the joint decoder enters the code.
