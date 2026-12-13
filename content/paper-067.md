## Where the protocol uses the dilation

In the collective attack model, the forward interaction acts on an $n$-qubit traveler $T$ and a private probe initially in $|\chi\rangle_E$. On the computational basis,

$$
U_F|a\rangle_T|\chi\rangle_E=\sum_{b=0}^{2^n-1}|b\rangle_T|e_{a,b}\rangle_E .
$$

When Bob measures and resends, the returned symbol is correlated with the corresponding probe vector. Reflection can preserve superpositions across different $b$. The reverse interaction $U_R$ acts on the traveler and the retained probe.

[Original paper, arXiv:1907.11340v1](https://arxiv.org/abs/1907.11340v1)

## Cost of supplying the dilation

The same forward gate $U_F$ can act in separate rounds with fresh probes. Its unrestricted reduced map acts on $d=2^n$ levels. Allow an arbitrary intervention on the first traveler, probe and memory between two forward calls. The worst-case cost is then $\Omega(4^n)$ ordinary forward queries at fixed joint error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The two legs of a single transmission involve potentially different unitaries. The bound concerns furnishing the outward interaction for reuse across rounds. Bob’s two specific choices and the resulting key statistics probe only a restricted part of that interaction.
