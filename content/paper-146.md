## Where the protocol uses the dilation

In the supplement on past quantum states, Gammelmark, Julsgaard and Mølmer keep the meter after the interaction $V|\psi\rangle=\sum_m A_m|\psi\rangle|m\rangle$. If later observations on the system have effect $F_y$, the unnormalized conditional meter state has entries $\sigma_{mm'}(y)=\operatorname{Tr}(F_y A_m\rho A_{m'}^\dagger)$. Its trace gives the probability of record $y$.

[Original paper, arXiv:1305.0681v3](https://arxiv.org/abs/1305.0681v3) · [Earlier version, arXiv:1305.0681v1](https://arxiv.org/abs/1305.0681v1) · [Related source, arXiv:1904.06364v1](https://arxiv.org/abs/1904.06364v1)

## Cost of supplying the dilation

An unrestricted meter coupling with a fresh pure meter can realize any channel on a $d$-dimensional system when the meter has enough levels. A reusable device must expose the same coupling on two successive calls. The caller may keep the early meter and apply an arbitrary intervening channel with memory. For fixed joint error $0<\varepsilon<1/2$, this requires $\Omega(d^2)$ ordinary queries in the worst case.

The first meter can stay in memory until the second arrives, just as required for the exchange in Fig. 1(b). One intervening query then gives the switch, ruling out finite exact supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The reduced channel predicts the probability of $y$ by summing diagonal terms. Reading the stored meter in a superposition basis can also probe $\sigma_{mm'}(y)$ for $m\ne m'$. The source experiment uses one early interaction to ask this conditional question.
