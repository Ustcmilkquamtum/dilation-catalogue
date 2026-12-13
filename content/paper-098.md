## Where the protocol uses the dilation

Das, Bäuml and Wilde describe the first two rounds of bidirectional secret key agreement explicitly. The isometry $U^{\mathcal N}\colon A'B'\to ABE$ sends $A$ to Alice, $B$ to Bob and $E$ to Eve. Alice and Bob use local memories and public messages to turn $A_1 B_1$ into the next inputs $A'_2 B'_2$. Eve also keeps a coherent record of their public communication.

[Original paper, arXiv:1712.00827v1](https://arxiv.org/abs/1712.00827v1) · [Related source, arXiv:1912.03646v1](https://arxiv.org/abs/1912.03646v1)

## Cost of supplying the dilation

Set $d=\dim(A'B')=\dim(AB)$. The joint channel to the users is unrestricted. To supply the entire interaction from that marginal, a simulator must reproduce two calls to the same isometry even when an arbitrary operation processes $A_1B_1E_1$ and a reference in between. Here $d$ counts both users' systems together. The worst-case cost at fixed high joint accuracy is $\Omega(d^2)$ ordinary queries.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The users really do adapt their second inputs. Their permitted operations are local, however, and Eve keeps her own system. A general supplier must support a broader range of interventions than these parties can perform. The key rate measures what the separated users achieve with the interaction already available.
