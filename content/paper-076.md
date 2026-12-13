## Where the protocol uses the dilation

In the conversion from conditional disclosure to routing, each party implements its local message channel coherently. For classical inputs $x,y$ the isometries have outputs $M_0M'_0$ and $M_1M'_1$. Bob collects $M_0M_1$ and decodes when $f(x,y)=1$. When $f(x,y)=0$, privacy makes the message nearly independent of the secret. Decoupling then gives Alice a decoder on $M'_0M'_1$.

[Original paper, arXiv:2306.16462v6](https://arxiv.org/abs/2306.16462v6) · [Related source, arXiv:2404.14491v4](https://arxiv.org/abs/2404.14491v4)

## Cost of supplying the dilation

Fix $y$ and isolate $V^y$ from the right resource register $R$ to $M_1M'_1$. Taking $\dim R=\dim M_1=d$ allows any square message channel when $M'_1$ has $d^2$ levels. Two successive uses of this same local encoder allow arbitrary processing of its first pair of outputs with memory before the second input. At fixed joint error $0<\varepsilon<1/2$ this costs $\Omega(d^2)$ ordinary local queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The paper also converts private simultaneous quantum messages into coherent function evaluation. Copies of the classical inputs control a unitary on the purifications that aligns Schmidt vectors and sets relative phases. Both conversions use the local encoder before imposing the joint protocol’s correctness and privacy requirements.
