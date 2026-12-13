## Where the protocol uses the dilation

In the coherent-feedback version of the reverse Shannon problem, Bob receives the output $B$ of a channel $\mathcal A$ and Alice keeps its environment $E$. The operation to be simulated is therefore an isometry $V_A$ from Alice's input $T$ to $BE$. Theorem 3(a) of Bennett and coauthors requires the simulation to preserve the correlations of both outputs with a reference $R$ purifying the source.

Write $V_A=\sum_i A_i\otimes\lvert i\rangle_E$. For an input $\rho_{RT}$, let $\omega_{RBE}$ be the state after the isometry. Its environment matrix elements are

$$
\begin{aligned}
\langle i\rvert_E\,\omega_{RBE}\,\lvert j\rangle_E
 &= (I_R\otimes A_i)\,\rho_{RT}\,(I_R\otimes A_j^\dagger).
\end{aligned}
$$

An ordinary query traces out $E$ and sums only the diagonal blocks $i=j$. The off-diagonal blocks are part of the joint state that coherent feedback must deliver.

[Original paper, v5, pp. 3–4, definition of coherent feedback](https://arxiv.org/pdf/0912.5537v5#page=3) · [v4, Sec. S4.D, Eq. (152)](../v4/2611.10615v4.pdf#page=53)

## Cost of supplying the dilation

The timing of Alice’s feedback matters. If she receives $E_1$ before choosing the second input, she can store it through an intervening operation and compare it coherently with $E_2$. The controlled exchange in Fig. 1(b) uses exactly this freedom. With $q$ queries for the two calls and one for the intervening channel, it implements the switch within the joint error of the feedback device.

For arbitrary unknown channels with $\dim T=\dim B=d\ge2$, no finite number of ordinary queries supplies the two calls exactly. At fixed $0<\varepsilon<1/2$ the worst-case cost is $\Omega(d^2)$. When both calls use one hidden Haar rotation of the environment, $\Theta(d^2)$ queries are optimal. If both inputs arrive together, the averaged parallel pair for that same distribution takes just two ordinary queries exactly.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51) · [Sec. S4.D, parallel and sequential access](../v4/2611.10615v4.pdf#page=53)

## Consequence for the protocol

For a known tensor-power source, Theorem 3(a) gives an asymptotic feedback simulation using $\tfrac12 I(R;B)_\omega$ qubits of forward communication and $\tfrac12 I(E;B)_\omega$ shared ebits per use. These rates count the resources Alice and Bob spend distributing the joint state $\omega$. A simulator that must also accept a second input chosen after the first output faces the query cost above when its only access to the unknown channel is through ordinary calls.

[Original paper, v5, Theorem 3(a), Eq. (17)](https://arxiv.org/pdf/0912.5537v5#page=8)
