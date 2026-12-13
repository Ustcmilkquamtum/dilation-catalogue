## Where the protocol uses the dilation

Pereg, Ferrara and Bloch include a finite-dimensional isometric broadcast channel $V\colon A\to BE$ in their confidential coding model. Bob's channel is $\mathcal N(\rho)=\operatorname{Tr}_E(V\rho V^\dagger)$. Eve receives its whole environment. She measures $E^n$ to estimate $m_0$, while Bob's measurement on $B^n$ depends on the key and estimates the pair $(m_0,m_1)$.

[Original paper, arXiv:2105.04033v1](https://arxiv.org/abs/2105.04033v1) · [Related source, arXiv:1208.3193v1](https://arxiv.org/abs/1208.3193v1)

## Cost of supplying the dilation

In the finite-dimensional model one can choose $E$ large enough for every Kraus rank. This includes every first marginal with $\dim A=\dim B=d$. A reusable implementation must preserve $E$ alongside $B$ and accept another input to the same isometry after arbitrary processing of the first output. The worst-case cost at fixed high joint accuracy is $\Omega(d^2)$ ordinary queries to Bob's channel.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Eve is an intended receiver of $m_0$, so her decoding outcome enters the joint success probability. Secrecy concerns the separate message $m_1$. These tests use a parallel code. The supply bound applies to the unrestricted elementary link before any specialization to a bosonic broadcast channel.
