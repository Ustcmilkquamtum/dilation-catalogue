## Where the protocol uses the dilation

Mele and Bittel ask how many uses of an unknown channel $\mathcal A$ suffice to estimate it in diamond distance. In Theorem IV.1 they give the learner access to a fixed Stinespring isometry $V_A$ at each query. On an input $\rho$, the learner receives $V_A\rho V_A^\dagger$, including the environment, and may retain that environment for the next query. Even with this access, learning a channel of Kraus rank at most $k$ to small constant error with constant success probability takes $\Omega(d_{\rm in}d_{\rm out}k)$ queries in the worst case.

[Original paper, v3, Theorem IV.1, p. 40](https://arxiv.org/pdf/2512.10214v3#page=40)

## Cost of supplying the dilation

How much of an arbitrary channel fits inside the rank promise? Take $d=2^n$ and let $m$ be the largest power of two with $m^2\le k\le d^2$. An arbitrary channel $\mathcal N$ on an $m$-dimensional factor $T_1$ can act alongside the identity on $T_2$ of dimension $d/m$. For $\mathcal A=\mathcal N\otimes\operatorname{id}_{T_2}$ the identity contributes a rank-one Choi factor, so $\operatorname{rank}J^{\mathcal A}=\operatorname{rank}J^{\mathcal N}\le m^2$.

One query to $\mathcal N$ implements an ordinary query to $\mathcal A$. Conversely, feed $\lvert0\rangle$ into $T_2$ at each dilation call and retain the output $T_2E$. The restricted isometry $V_{\mathcal N}=V_A(I\otimes\lvert0\rangle)$ satisfies

$$
\operatorname{Tr}_{T_2E}(V_{\mathcal N}X V_{\mathcal N}^{\dagger})
=\operatorname{Tr}_{T_2}\!\left[\mathcal N(X)\otimes\lvert0\rangle\langle0\rvert\right]
=\mathcal N(X).
$$

Two successive calls therefore give the same dilation of $\mathcal N$ twice, even when the second input depends on the first output. Inserting a second channel between them implements its switch with $\mathcal N$. Exact universal supply is impossible with finitely many queries for $m\ge2$. At fixed joint error $0<\varepsilon<1/2$, the worst-case count $q$ obeys $q+1\ge Q_m(\varepsilon)\ge c_\varepsilon m^2$ for large $m$. Since $m^2>k/4$, this costs $\Omega(k)$ queries as $k$ grows, reaching $\Omega(d^2)$ at full rank.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51) · [Sec. S4.A, Eq. (149)](../v4/2611.10615v4.pdf#page=52)

## Consequence for the protocol

The tomography algorithm prepares a maximally entangled pair and sends one half through $\mathcal A$. One ordinary query gives the normalized Choi state $J^{\mathcal A}/d$ directly. The algorithm collects these samples in parallel. The extra resource in the lower-bound model is the learner’s ability to keep the environment and use it to choose a later input.

[Original paper, v3, tomography algorithm, p. 2](https://arxiv.org/pdf/2512.10214v3#page=2)
