## Where the protocol uses the dilation

In the four-party communication model of Boche and colleagues, a setting $\theta$ selects an isometry $U_\theta\colon A\to BE$. The receiver sees $N_\theta(\rho)=\operatorname{Tr}_E(U_\theta\rho U_\theta^\dagger)$ and the wiretapper sees $\operatorname{Tr}_B(U_\theta\rho U_\theta^\dagger)$. For a sequence of settings the sender's code must protect the message against the resulting collection of environmental outputs.

[Original paper, arXiv:1712.05702v1](https://arxiv.org/abs/1712.05702v1)

## Cost of supplying the dilation

The jammer may repeat one setting. Fix that constituent and take $\dim A=\dim B=d$. Its reduced map can be any channel on $d$ levels. A provider of $U_\theta$ must allow two successive calls with the first environment still available and arbitrary processing in between. The joint test therefore requires $\Omega(d^2)$ ordinary queries to $N_\theta$ in the worst case at fixed high accuracy.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Holding the setting fixed isolates the cost of the physical link. The coding problem adds a different requirement. The receiver must decode reliably and the wiretapper must learn little even when the jammer changes the setting from one transmission to the next.
