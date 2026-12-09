## Where the protocol uses the dilation

In Hasegawa’s counting experiment, a system interacts with an environment initially in $\lvert0\rangle_E$. The detector measures the environment after the interaction. If it finds $\lvert\phi_m\rangle$, it reports the value $g(m)$, with $g(0)=0$ for the no-count outcome. Writing the joint evolution as an isometry $V_A$ gives the system operator $A_m=(I\otimes\langle\phi_m\rvert)V_A$ for this outcome. On input $\rho$, the count probability is $p_m=\operatorname{Tr}(A_m\rho A_m^\dagger)$. An ordinary query to the channel returns the sum $\mathcal A(\rho)=\sum_m A_m\rho A_m^\dagger$ over all outcomes.

[Original paper, v4, Eq. (1)](https://arxiv.org/pdf/2003.08557v4#page=1) · [Fig. 1(a) and Eqs. (2)–(4)](https://arxiv.org/pdf/2003.08557v4#page=2)

## Cost of supplying the dilation

Suppose a deterministic circuit must furnish two successive uses of the same isometry, with both environment outputs available, from $q$ ordinary queries to an arbitrary unknown $\mathcal A$. Placing the calls on either side of one query to a second channel gives the quantum switch with $q+1$ queries. The final environment exchange and partial trace cannot increase the joint error of the supplied calls. Exact universal supply would therefore contradict Theorem S2.7. For $d=2^n$ and fixed joint error $0<\varepsilon<1/2$, Eq. (115) requires $q=\Omega(d)$ in the worst case.

Hasegawa’s detector resolves an individual environment label $m$. Rotating the output environment by $W$ leaves $\mathcal A$ invariant and replaces the operator for that label by $\sum_i\langle\phi_m\rvert W\lvert\phi_i\rangle A_i$. The same detector can therefore register different counts for two couplings with identical system outputs.

[Supplement, Eqs. (114)–(115)](../sources/supplement.pdf#page=31) · [Sec. S4.C, Eq. (118)](../sources/supplement.pdf#page=33)

## Consequence for the protocol

Even the identity channel admits a dilation that appends $\cos\alpha\lvert0\rangle+\sin\alpha\lvert1\rangle$ to every input. For a detector that counts $\lvert1\rangle$ and $0<\alpha<\pi/2$, the count probability is $\sin^2\alpha$ and $A_0=\cos\alpha\,I$. Hasegawa’s survival activity then becomes

$$
\begin{aligned}
\Xi &= \operatorname{Tr}\!\left[\rho(A_0^\dagger A_0)^{-1}\right]-1\\
    &= (\cos\alpha)^{-2}-1 = \tan^2\alpha .
\end{aligned}
$$

For this binary count, the ratio of the variance to the squared mean is $\cot^2\alpha=1/\Xi$, so the counting statistics saturate Hasegawa’s uncertainty relation. Changing $\alpha$ changes the measured activity while every ordinary query still returns the input unchanged. The detector distinguishes these couplings directly. No number of system-only queries can recover this apparatus-specific activity.
