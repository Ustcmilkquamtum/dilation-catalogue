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

[Original paper, v5, pp. 3–4, definition of coherent feedback](https://arxiv.org/pdf/0912.5537v5#page=3) · [Supplement, Sec. S4.D, Eq. (119)](../sources/supplement.pdf#page=33)

## Cost of supplying the dilation

Alice’s first environment is precisely the register the switch circuit needs to keep while it queries $\mathcal B$ and prepares the second input. After a second use of the same feedback isometry, a controlled exchange of the two environments recovers the switch upon tracing out the auxiliary registers. Neither operation increases the joint error. A deterministic circuit that supplies these two successive feedback calls using $q$ ordinary queries to an arbitrary unknown $\mathcal A$ therefore gives a switch simulation at the same accuracy using $q+1$ queries in total.

Exact universal supply is impossible with finitely many queries for $d=\dim T=\dim B\ge 2$. For $d=2^n$ and fixed joint error $0<\varepsilon<1/2$, the switch lower bound requires $\Omega(d)$ ordinary queries in the worst case.

[Supplement, Fig. S2(b)](../sources/supplement.pdf#page=23) · [Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

For a known tensor-power source, Theorem 3(a) gives an asymptotic feedback simulation using $\tfrac12 I(R;B)_\omega$ qubits of forward communication and $\tfrac12 I(E;B)_\omega$ shared ebits per use. These rates count the resources Alice and Bob spend distributing the joint state $\omega$. A simulator that must also accept a second input chosen after the first output faces the query cost above when its only access to the unknown channel is through ordinary calls.

[Original paper, v5, Theorem 3(a), Eq. (17)](https://arxiv.org/pdf/0912.5537v5#page=8)
