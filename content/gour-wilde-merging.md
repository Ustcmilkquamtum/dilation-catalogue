## Where the protocol uses the dilation

Gour and Wilde define channel merging by giving a source a broadcast isometry $V_A:T\to BE$ extending a channel $\mathcal A$. Bob receives $B$ and Eve receives $E$. For a block of $m$ uses, the source may prepare an arbitrary pure input jointly with a reference $R$. The state available before merging is

$$
\lvert\omega\rangle_{RB^mE^m}
 =(I_R\otimes V_A^{\otimes m})\lvert\psi\rangle_{RT^m}.
$$

Bob then uses local operations and classical communication to Eve so that she holds both shares, with their correlations with $R$ intact. The ideal state and the implemented protocol in the merging criterion both start from this same isometric output. With the reduced channel alone, Eve's registers have already been traced out.

[Original paper, v3, Sec. III, Fig. 1 and Eq. (54)](https://arxiv.org/pdf/1808.06980v3#page=7)

## Cost of supplying the dilation

Take two uses and keep the same hidden Haar rotation of a $d^2$-dimensional environment for both. When the two inputs are ready together, averaging over that rotation gives

$$
\begin{aligned}
&\int \mu_{\mathcal A}(\mathrm d V_A)
(\mathcal V_A^{\otimes 2}\otimes\operatorname{id}_R)(\rho)\\
&\quad =[\Xi_2(\mathcal A^{\otimes 2})\otimes\operatorname{id}_R](\rho).
\end{aligned}
$$

Here $\mathcal V_A(X)=V_AXV_A^\dagger$ and $\Xi_2$ converts the two ordinary calls into the averaged parallel operation exactly. Now let the user choose the second input after receiving $BE$ from the first. Keeping the first environment while another channel acts allows the exchange in Fig. 1(b). For arbitrary unknown channels with $\dim T=\dim B=d\ge2$, no finite number of queries suffices exactly in this sequential setting. At fixed joint error $0<\varepsilon<1/2$ the optimal worst-case cost for the shared random dilation is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51) · [Sec. S4.D, parallel and sequential access](../v4/2611.10615v4.pdf#page=53)

## Consequence for the protocol

Gour and Wilde take the parallel block as the starting resource. If Bob and Eve begin with a maximally entangled state of Schmidt rank $K$ and finish with one of rank $L$, merging has gained them $\log_2(L/K)$ ebits. Theorem 10 identifies their optimal asymptotic gain per use with the channel entropy $H(\mathcal A)$.

[Original paper, v3, Definition 9 and Theorem 10, Eqs. (55)–(56)](https://arxiv.org/pdf/1808.06980v3#page=7)
