## Where the protocol uses the dilation

Wilde’s verifier chooses coherently between two channel implementations $W_0,W_1:AG\to BE$. The prover supplies the input $A$ of $\lvert\psi\rangle_{RA}$ and the verifier initializes $G$ in $\lvert0\rangle$. The joint state after the controlled gate is

$$
\frac{1}{\sqrt2}\sum_{i=0}^1 \lvert i\rangle_{R_1}(I_R\otimes W_i)
\bigl(\lvert\psi\rangle_{RA}\lvert0\rangle_G\bigr).
$$

Only $B$ goes to the prover. The verifier retains $E$ until the prover returns $B$ and a guess qubit $F$, then applies the controlled inverse to $BE$. This ordering allows the verifier to test a Bell pair on $R_1F$ and the zero outcome on $G$.

[Wilde, v1, coherent guessing game from the controlled-unitary equation through the final verifier measurement](https://arxiv.org/abs/2001.02668v1)

## Cost of supplying the dilation

Holding the branch register fixed at $i$ and initializing $G$ selects the forward isometry $W_i(I_A\otimes\lvert0\rangle_G)$. A reusable implementation supplies that isometry again after the client has processed the first joint output. Uniformly furnishing even these forward calls for arbitrary unknown $d$-dimensional channels from their ordinary outputs has no exact deterministic finite-query solution and has worst-case cost $\Omega(d)$ at fixed high joint accuracy. Coherent branch selection and reversal are further features of the verifier’s oracle.

[Supplement, Sec. S4, Eqs. (113)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

The prover must place its answer in $F$ while preserving enough coherence for the final Bell test. The acceptance probability therefore evaluates a particular discrimination game with the controlled implementations already available. The supply estimate prices the verifier’s ability to retain a channel’s environment through a response and use the same underlying gate again.

