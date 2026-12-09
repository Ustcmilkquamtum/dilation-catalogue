## Where the protocol uses the dilation

Gour and Wilde define channel merging by giving a source a broadcast isometry $V_A:T\to BE$ extending a channel $\mathcal A$. Bob receives $B$ and Eve receives $E$. For a block of $m$ uses, the source may prepare an arbitrary pure input jointly with a reference $R$. The state available before merging is

$$
\lvert\omega\rangle_{RB^mE^m}
 =(I_R\otimes V_A^{\otimes m})\lvert\psi\rangle_{RT^m}.
$$

Bob then uses local operations and classical communication to Eve so that she holds both shares, with their correlations with $R$ intact. The ideal state and the implemented protocol in the merging criterion both start from this same isometric output. With the reduced channel alone, Eve's registers have already been traced out.

[Original paper, v3, Sec. III, Fig. 1 and Eq. (54)](https://arxiv.org/pdf/1808.06980v3#page=7)

## Cost of supplying the dilation

Equation (54) feeds all $m$ inputs to the broadcast device together. A sequential device also releases $BE$ after the first call, so the user can prepare the second input using that output and a memory. When both calls implement the same $V_A$, the circuit in Fig. S2(b) retains the first environment, queries a second channel once, and exchanges the environments after the second dilation. The exchange and final partial trace preserve the joint error bound. Supplying the pair with $q$ ordinary queries to $\mathcal A$ therefore gives a switch simulation with $q+1$ total queries.

For arbitrary unknown channels with $\dim T=\dim B=d\ge2$, exact supply of the sequential device with finitely many queries is impossible. At $d=2^n$ and fixed joint error $0<\varepsilon<1/2$, supplying its two calls requires $\Omega(d)$ ordinary queries in the worst case.

[Supplement, Eqs. (114)–(115)](../sources/supplement.pdf#page=31) · [Sec. S4.D, Eq. (119)](../sources/supplement.pdf#page=33)

## Consequence for the protocol

Gour and Wilde take the parallel block as the starting resource. If Bob and Eve begin with a maximally entangled state of Schmidt rank $K$ and finish with one of rank $L$, merging has gained them $\log_2(L/K)$ ebits. Theorem 10 identifies their optimal asymptotic gain per use with the channel entropy $H(\mathcal A)$.

[Original paper, v3, Definition 9 and Theorem 10, Eqs. (55)–(56)](https://arxiv.org/pdf/1808.06980v3#page=7)
