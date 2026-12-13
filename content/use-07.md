## Where the protocol uses the dilation

Chen, Wang and Zhang ask whether an unknown channel $\mathcal E$ equals a known unitary channel $\mathcal U$ or differs from it by at least $\eta$ in diamond norm. Their source-code model supplies a unitary $W$ implementing $\mathcal E$. Preparing its ancillary input $B$ defines a coherent circuit on every signal input,

$$
V\lvert\psi\rangle_A=W(\lvert\psi\rangle_A\lvert0\rangle_B),\qquad
\mathcal E(\rho_A)=\operatorname{Tr}_B[V\rho_AV^\dagger].
$$

A tester with ordinary coherent access can retain quantum memory between queries. The source-code tester also accesses $B$ and uses controlled versions of $W$ and $W^\dagger$ in amplitude estimation. The known comparison unitary is supplied separately.

[Chen et al., v1, “Access models and a strict complexity hierarchy” and “Source-code access,” algorithm theorem](https://arxiv.org/abs/2604.26900v1)

## Cost of supplying the dilation

The source-code oracle lets the tester initialize fresh ancillas for two calls to $V$. The first environment can remain in memory while the tester chooses the second input. With one extra query to a second channel, these calls implement the switch. A deterministic circuit with ordinary access to arbitrary unknown $\mathcal E$ therefore faces a worst-case lower bound of $\Omega(d^2)$ queries at fixed high joint accuracy and cannot supply this gate exactly at finite cost. Here the error measures the quality of the gate on new inputs.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The source-code certification theorem uses $O(\sqrt d\log(1/\delta)/\eta)$ controlled queries to decide the promise with failure probability at most $\delta$. Its $\eta$ is the minimum distance in the testing promise. The promise gap controls how often the tester calls the supplied gate. The joint error above measures how closely a circuit reproduces the gate itself.
