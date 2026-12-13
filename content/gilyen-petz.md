## Where the protocol uses the dilation

For a noise channel $\mathcal A$ and a reference state $\sigma$, the Petz map recovers $\sigma$ from $\mathcal A(\sigma)$. The algorithm of Gilyén and coauthors implements this map by weighting the input, applying the adjoint of the noise, and weighting the output. On the support of $\mathcal A(\sigma)$, it acts on an operator $X$ as

$$
\mathcal P^{\sigma,\mathcal A}(X)
=\sigma^{1/2}\mathcal A^\dagger\!\bigl(\mathcal A(\sigma)^{-1/2} X \mathcal A(\sigma)^{-1/2}\bigr)\sigma^{1/2}.
$$

For the two weights the authors assume block encodings of $\sigma$ and $\mathcal A(\sigma)$. For the adjoint they assume a circuit implementing a unitary $U$ for the noise. Preparing its ancillary input in $\lvert0\rangle$ gives a Stinespring isometry $V_A$. The circuit retains the environment $E$ and can be run in reverse, which gives access to the adjoint through $\mathcal A^\dagger(Y)=V_A^\dagger(Y\otimes I_E)V_A$. The forward circuit alone, run twice with fresh zero ancillas, already supplies two calls to the same isometry.

[Original paper, v2, p. 2, Eq. (2), “Assumptions” and “Rewriting the Petz recovery channel”.](https://arxiv.org/pdf/2006.16924v2#page=2)

## Cost of supplying the dilation

Consider noise on $T_1T_2$ of total dimension $d=2m$, where $T_2$ is a qubit. Let $\mathcal A(X)=(\mathcal N\otimes\operatorname{Ad}_U)(X)$, with $\mathcal N$ arbitrary on $T_1$ and $U$ an unknown Hermitian unitary on $T_2$. Here $\operatorname{Ad}_U(Y)=UYU^\dagger$.

Set $U=I$. One ordinary call to $\mathcal N$ realizes $\mathcal A$. Conversely, fixing the input of $T_2$ to $\lvert0\rangle$ and keeping $T_2E$ as the environment turns each call to $V_A$ into a dilation of $\mathcal N$. The two calls share the same isometry. In Fig. 1(b), we can keep the first environment while querying another channel, then exchange the two environments under control of the order qubit. The exchange and partial trace preserve the joint error bound. A supplier using $q$ ordinary queries thus yields a switch simulator using $q+1$ queries.

Exact universal supply is impossible with a finite query budget for $m\ge2$. At fixed $0<\varepsilon<1/2$, the worst-case cost for large $d$ satisfies

$$
q\ge Q_m(\varepsilon)-1\ge c_\varepsilon d^2/4-1 .
$$

For two forward uses with a shared Haar rotation of the environment, the general construction also gives an $O(d^2)$ upper bound. The recovery algorithm has access to the inverse as well.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Keep the same noise family and choose $\sigma=\lvert0\rangle\langle0\rvert\otimes I_2/2$. Write $\omega=\mathcal N(\lvert0\rangle\langle0\rvert)$ and let $P$ project onto its support. Then $\mathcal A(\sigma)=\omega\otimes I_2/2$. The two outer weights in the Petz formula cancel the factors from the maximally mixed qubit. Using $\langle0\rvert\mathcal N^\dagger(Y)\lvert0\rangle=\operatorname{Tr}(\omega Y)$ on the first factor gives, for $X$ supported on $P\otimes I_2$,

$$
\begin{aligned}
\mathcal P^{\sigma,\mathcal A}(X)
 &=\lvert0\rangle\langle0\rvert\otimes U^\dagger
   \operatorname{Tr}_{T_1}[(P\otimes I_2)X]U\\
 &=\lvert0\rangle\langle0\rvert\otimes U
   \operatorname{Tr}_{T_1}(X)U^\dagger .
\end{aligned}
$$

Here the factors on $T_1$ combine under the partial trace to give $\omega^{-1/2}\omega\omega^{-1/2}=P$, and $U=U^\dagger$. Query $\mathcal A$ once and reset $T_1$ to $\lvert0\rangle$. Trace preservation of $\mathcal N$ gives exactly the second line. Zero queries cannot suffice since $U=I_2$ and $U=\sigma_x$ give orthogonal recovered states on the same input $\omega\otimes\lvert0\rangle\langle0\rvert$. Recovery therefore takes exactly one query on this support.

[v4, Sec. S4.B, Eq. (150)](../v4/2611.10615v4.pdf#page=52)
