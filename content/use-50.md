## Where the protocol uses the dilation

In the round reduction described by Vidick and Watrous, a prover supplies a purported midpoint of a longer interaction. The verifier randomly chooses to continue from that point or to retrace the earlier rounds. To run the backward test the verifier needs its private memory as well as the messages. After purification its round $k$ is represented, with padding, by a unitary

$$
V_k: Z_{k-1}\otimes Y_{k-1}\longrightarrow Z_k\otimes X_k .
$$

Here $Z_k$ is the verifier’s private memory and $X_k$ the message it sends. On the backward branch the verifier receives $X_k$ back and applies $V_k^\dagger$ jointly to $Z_k X_k$. Repeating this through the first round lets it measure whether the initial private memory has returned to zero. A description restricted to the outgoing message would lose the register on which this test acts.

[Original survey, v1, “Purifications of interactive games” and the forward/backward round-reduction construction](https://arxiv.org/abs/1610.01664v1) · [Underlying construction, Kempe et al., v1](https://arxiv.org/abs/0711.3715v1)

## Cost of supplying the dilation

The compiler has circuit descriptions and can reverse the purified gates in the opposite order. Consider the part of this resource needed to implement a single arbitrary verifier operation coherently when the laboratory has only ordinary calls to its reduced channel. Two successive forward uses with fresh workspaces already provide the same dilation on both sides of an intervening channel. Consequently a universal implementation of that gate with $q$ queries would simulate the switch with $q+1$. On arbitrary $d$-dimensional channels, exact supply has no finite deterministic query budget. At fixed high accuracy, even the forward pair requires $\Omega(d)$ queries in the worst case.

[Supplement, Eqs. (113)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

For an original interaction with $2^{r+1}+1$ turns, both branches of the new test use $2^r+1$ turns. An honest prover can supply the actual midpoint and pass either consistency test whenever the original interaction accepts with certainty. Iterating reduces the number of turns to three. The resource saved is rounds of communication with the prover. The query estimate concerns implementing a reversible verifier step when its circuit description is replaced by access to the reduced channel.

[Original survey, v1, count of forward and backward turns and perfect completeness](https://arxiv.org/abs/1610.01664v1)
