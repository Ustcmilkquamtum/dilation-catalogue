## Where the protocol uses the dilation

In Hasegawa’s counting experiment, a system interacts with an environment initially in $\lvert0\rangle_E$. The detector measures the environment after the interaction. If it finds $\lvert\phi_m\rangle$, it reports the value $g(m)$, with $g(0)=0$ for the no-count outcome. Writing the joint evolution as an isometry $V_A$ gives the system operator $A_m=(I\otimes\langle\phi_m\rvert)V_A$ for this outcome. On input $\rho$, the count probability is $p_m=\operatorname{Tr}(A_m\rho A_m^\dagger)$. An ordinary query to the channel returns the sum $\mathcal A(\rho)=\sum_m A_m\rho A_m^\dagger$ over all outcomes.

[Original paper, v4, Eq. (1)](https://arxiv.org/pdf/2003.08557v4#page=1) · [Fig. 1(a) and Eqs. (2)–(4)](https://arxiv.org/pdf/2003.08557v4#page=2)

## Cost of supplying the dilation

Before the detector fires, the apparatus makes a joint state available. Rotating the environment by $W$ replaces $A_m$ by $A'_m=\sum_i W_{mi}A_i$. Summing over $m$ cancels the cross terms by unitarity. A single detector outcome retains them,

$$
p'_m=\sum_{i,j}W_{mi}\overline{W_{mj}}\operatorname{Tr}(A_i\rho A_j^\dagger).
$$

Even if the supplier can choose the environment basis, two successive calls to the same isometry with both records available allow the exchange in Fig. 1(b). For arbitrary unknown $d$-dimensional channels, finite ordinary queries cannot supply that operation exactly. At fixed joint error $0<\varepsilon<1/2$ the worst-case cost is $\Omega(d^2)$. A common Haar rotation attains this order when the choice of basis is free. The laboratory detector fixes a particular basis.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51) · [Sec. S4.C, Eq. (151)](../v4/2611.10615v4.pdf#page=53)

## Consequence for the protocol

Even the identity channel admits a dilation that appends $\cos\alpha\lvert0\rangle+\sin\alpha\lvert1\rangle$ to every input. For a detector that counts $\lvert1\rangle$ and $0<\alpha<\pi/2$, the count probability is $\sin^2\alpha$ and $A_0=\cos\alpha\,I$. Hasegawa’s survival activity then becomes

$$
\begin{aligned}
\Xi &= \operatorname{Tr}\!\left[\rho(A_0^\dagger A_0)^{-1}\right]-1\\
    &= (\cos\alpha)^{-2}-1 = \tan^2\alpha .
\end{aligned}
$$

For this binary count, the ratio of the variance to the squared mean is $\cot^2\alpha=1/\Xi$, so the counting statistics saturate Hasegawa’s uncertainty relation. Changing $\alpha$ changes the measured activity while every ordinary query still returns the input unchanged. The detector distinguishes these couplings directly. No number of system-only queries can recover this apparatus-specific activity.
