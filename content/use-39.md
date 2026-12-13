## Where the protocol uses the dilation

Belzig and coauthors let the encoder choose a joint input $\sigma_{m_1,m_2}$ across $n$ uses of a broadcast channel. Its Stinespring isometry $W:A\to B_1B_2E$ produces a state on both receivers and the environment. For message $m_1$, the unintended receiver can act jointly with $E$. Conditioned on the message pair, their state is

$$
\rho_{m_1,m_2}^{B_2^n E^n}
=\operatorname{Tr}_{B_1^n}\!
 \left[W^{\otimes n}\sigma_{m_1,m_2}(W^\dagger)^{\otimes n}\right].
$$

For message $m_2$ the trace is over $B_2^n$. Including $E^n$ tests what each unintended receiver can learn jointly from its channel output and the environment.

[Original paper, v1, Confidential classical communication with quantum inputs, protocol diagram and definition of a quantum-input confidential-message code](https://arxiv.org/pdf/2609.26750v1)

## Cost of supplying the dilation

The ordinary output here is $B_1B_2$. The complete broadcast gate also releases $E$. A user who receives all three systems before choosing a new input can route two calls to the same gate around one intervening channel. On arbitrary unknown channels with $\dim A=\dim(B_1B_2)=d$, the resulting switch gives a worst-case cost of $\Omega(d^2)$ ordinary queries at fixed high joint accuracy and rules out exact finite supply. The code begins with a parallel block of those outputs.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The authors bound the decoding errors and the information left with each coalition. For the first message their constructions achieve $I(M_1;B_2^nE^n|M_2)\to0$, so the adversary can even know its own intended message. An isometric change of basis on $E^n$ preserves this quantity because the entire environment belongs to the coalition. The code rates count confidential bits per use of this broadcast channel.
