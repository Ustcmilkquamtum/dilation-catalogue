## Where the protocol uses the switch

Barrett, Lorenz and Oreshkov describe the switch as a four-node process in their example on cyclic causal models. Node $P$ prepares a control $Q$ and target $S$. In the $0$ sector the target follows $P\to A\to B\to F$, while in the $1$ sector it follows $P\to B\to A\to F$. The two wiring amplitudes add coherently, and $F$ receives $Q'S'$.

[Original paper, arXiv:2002.12157v2](https://arxiv.org/abs/2002.12157v2)

## Cost of supplying the switch

The allowed operations at $A$ and $B$ include every pair of trace-preserving channels with equal input and output dimension $d$. Leaving $QS$ open to a caller and returning $Q'S'$ gives the full switch on that family. Uniform simulation with an arbitrary reference costs $\Theta(d^2)$ total ordinary queries in the worst case for fixed $0<\varepsilon<1/2$ in diamond distance. No deterministic simulator with a finite query budget works exactly for every pair.

[v4, Theorem S3.4](../v4/2611.10615v4.pdf#page=35) · [Corollary S3.10](../v4/2611.10615v4.pdf#page=50)

## Consequence for the protocol

A measurement of $Q'$ in the order basis resolves two acyclic paths. A joint test in a superposition basis can also probe their cross terms. Matching a chosen table of intervention outcomes leaves open how the simulated process responds to that change of test.
