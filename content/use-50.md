## Where the protocol uses the dilation

In the round reduction described by Vidick and Watrous, a prover supplies a purported midpoint of a longer interaction. The verifier randomly chooses to continue from that point or to retrace the earlier rounds. To run the backward test the verifier needs its private memory as well as the messages. After purification its round $k$ is represented, with padding, by a unitary

$$
V_k: Z_{k-1}\otimes Y_{k-1}\longrightarrow Z_k\otimes X_k .
$$

Here $Z_k$ is the verifier’s private memory and $X_k$ the message it sends. On the backward branch the verifier receives $X_k$ back and applies $V_k^\dagger$ jointly to $Z_k X_k$. Repeating this through the first round lets it measure whether the initial private memory has returned to zero. A description restricted to the outgoing message would lose the register on which this test acts.

[Original survey, v1, “Purifications of interactive games” and the forward/backward round-reduction construction](https://arxiv.org/abs/1610.01664v1) · [Underlying construction, Kempe et al., v1](https://arxiv.org/abs/0711.3715v1)

## Cost of supplying the dilation

The compiler reverses the purified gates using their descriptions. Focus on supplying one arbitrary verifier step from ordinary calls to its reduced channel alone. Two forward uses of the step with fresh workspaces supply a common isometry on either side of an intervening operation. The switch then costs one additional query. For arbitrary unknown $d$-dimensional steps, exact supply exceeds every finite budget and fixed high joint accuracy requires $\Omega(d^2)$ ordinary queries in the worst case.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

For an original interaction with $2^{r+1}+1$ turns, both branches of the new test use $2^r+1$ turns. An honest prover can supply the actual midpoint and pass either consistency test whenever the original interaction accepts with certainty. Iterating reduces the number of turns to three. The resource saved is rounds of communication with the prover. The verifier can implement the backward test because it knows which gates prepared the midpoint.

[Original survey, v1, count of forward and backward turns and perfect completeness](https://arxiv.org/abs/1610.01664v1)
