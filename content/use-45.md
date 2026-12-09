## Where the protocol uses the dilation

A server in a private information retrieval protocol sends the prescribed replies to the client. Which registers does privacy protect when the server keeps the workspace used to produce those replies? Baumeler and Broadbent replace each server operation by a unitary on a larger memory. The extra workspace starts in a pure zero state. Write $A_s$ for the server’s ordinary final memory, $E_s$ for the retained purifying register, and $B_s$ for the client’s final registers. For every initial state, tracing out $E_s$ recovers the honest execution. With an input reference $R$, the server side of the authors’ final privacy test is

$$
\omega_{A_s E_s R}
   =\operatorname{Tr}_{B_s}\omega_{A_s E_s B_s R}.
$$

The simulator has to reproduce the correlations in this marginal. In particular, the trace in the test leaves $E_s$ in the server’s hands.

[Original paper, v2, definitions of a purified adversary and ultimate privacy against purified servers](https://arxiv.org/abs/1304.5490v2)

## Cost of supplying the dilation

The server can retain the purifying registers when it implements its own rounds. Suppose instead that one such round is supplied as an arbitrary unknown channel and a circuit must make its joint output available on successive calls. The first call must return the workspace in time for an intervening operation to use it. A circuit supplying two such calls to the same implementation with $q$ ordinary queries would give a switch simulator with $q+1$ queries. For general channels on a $d$-dimensional system this rules out deterministic finite-query exact supply and gives a worst-case lower bound of $\Omega(d)$ at fixed high joint accuracy.

[Supplement, Eqs. (113)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

The authors derive a communication lower bound linear in the database length at fixed sufficiently small correctness and privacy errors. Their security hypothesis quantifies over the enlarged final memory, which is why retaining the workspace matters even if the client always receives the honest messages. The database length governs the communication bound. The dimension $d$ governs the cost of furnishing a reusable coherent server operation from its reduced channel.

[Original paper, v2, main theorem on communication complexity](https://arxiv.org/abs/1304.5490v2)
