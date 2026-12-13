## Where the protocol uses the dilation

A server in a private information retrieval protocol sends the prescribed replies to the client. Which registers does privacy protect when the server keeps the workspace used to produce those replies? Baumeler and Broadbent replace each server operation by a unitary on a larger memory. The extra workspace starts in a pure zero state. Write $A_s$ for the server’s ordinary final memory, $E_s$ for the retained purifying register, and $B_s$ for the client’s final registers. For every initial state, tracing out $E_s$ recovers the honest execution. With an input reference $R$, the server side of the authors’ final privacy test is

$$
\omega_{A_s E_s R}
   =\operatorname{Tr}_{B_s}\omega_{A_s E_s B_s R}.
$$

The simulator has to reproduce the correlations in this marginal. In particular, the trace in the test leaves $E_s$ in the server’s hands.

[Original paper, v2, definitions of a purified adversary and ultimate privacy against purified servers](https://arxiv.org/abs/1304.5490v2)

## Cost of supplying the dilation

The purified server keeps a workspace after each round. To supply a round as an on-demand gate from ordinary access alone, a circuit must return this workspace before accepting the next input. Two uses of the same purified gate can then surround a channel call in Fig. 1(b). For arbitrary unknown $d$-dimensional rounds this rules out exact supply at finite cost and gives a worst-case requirement of $\Omega(d^2)$ ordinary queries at fixed high joint accuracy.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The authors derive a communication lower bound linear in the database length at fixed sufficiently small correctness and privacy errors. Their security hypothesis quantifies over the enlarged final memory, which is why retaining the workspace matters even if the client always receives the honest messages. The database length governs the communication bound. The dimension $d$ governs the cost of furnishing a reusable coherent server operation from its reduced channel.

[Original paper, v2, main theorem on communication complexity](https://arxiv.org/abs/1304.5490v2)
