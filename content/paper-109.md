## Where the protocol uses the dilation

Pirandola and colleagues describe a forward link $U_{\mathcal N}\colon A'\to BE$. Alice keeps $A$ from a pure input $\lvert\Phi\rangle_{AA'}$, Bob receives $B$ and Eve gets $E$. Their joint state is $(I_A\otimes U_{\mathcal N})\lvert\Phi\rangle$. In the reverse protocol Bob processes the outcome of his measurement on $B^n$ into a key $S_B$ and the hint $M$.

[Original paper, arXiv:0809.3273v1](https://arxiv.org/abs/0809.3273v1)

## Cost of supplying the dilation

Take $\dim A'=\dim B=d$. Every square channel to Bob is allowed. A provider of the elementary link must supply both outputs on successive uses of the same isometry, even if the second input depends on arbitrary processing of $BE$ and a reference. Even allowing the supplier to choose a consistent environment basis, fixed high joint accuracy costs $\Omega(d^2)$ queries to Bob's channel in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The reverse protocol collects the channel outputs before Bob sends $M$. Alice's conditional measurement on $A^n$ estimates his key. This backward communication changes the decoder after transmission.
