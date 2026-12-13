## Where the protocol uses the dilation

Wilde’s verifier chooses coherently between two channel implementations $W_0,W_1:AG\to BE$. The prover supplies the input $A$ of $\lvert\psi\rangle_{RA}$ and the verifier initializes $G$ in $\lvert0\rangle$. The joint state after the controlled gate is

$$
\frac{1}{\sqrt2}\sum_{i=0}^1 \lvert i\rangle_{R_1}(I_R\otimes W_i)
\bigl(\lvert\psi\rangle_{RA}\lvert0\rangle_G\bigr).
$$

Only $B$ goes to the prover. The verifier retains $E$ until the prover returns $B$ and a guess qubit $F$, then applies the controlled inverse to $BE$. This ordering allows the verifier to test a Bell pair on $R_1F$ and the zero outcome on $G$.

[Wilde, v1, coherent guessing game from the controlled-unitary equation through the final verifier measurement](https://arxiv.org/abs/2001.02668v1)

## Cost of supplying the dilation

Fix the branch register at $i$ and initialize $G$ to select $W_i(I_A\otimes\lvert0\rangle_G)$. The verifier keeps the first environment throughout the prover’s turn. Allowing arbitrary processing between two forward uses of this same column gives the switch test in Fig. 1(b). For arbitrary unknown $d$-dimensional channels, even this part of the controlled oracle requires $\Omega(d^2)$ ordinary queries in the worst case at fixed high joint accuracy. No finite deterministic supplier is exact.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The prover must place its answer in $F$ while preserving enough coherence for the final Bell test. The acceptance probability therefore evaluates a particular discrimination game with the controlled implementations already available. The verifier can run the final test because the first environment survives the prover’s response.
