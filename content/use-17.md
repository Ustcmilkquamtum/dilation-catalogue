## Where the protocol uses the dilation

Oi assigns independent pure environments $F$ and $E$ to the two arms. One arm applies $U$ to the system and $F$, leaving $E$ in $\lvert e_0\rangle$. The other applies $V$ to the system and $E$, leaving $F$ in $\lvert f_0\rangle$. Write $u_0=\langle f_0\rvert U\lvert f_0\rangle$ and $v_0=\langle e_0\rvert V\lvert e_0\rangle$. Taking the inner product between the two branch outputs projects each active environment back onto the state left untouched in the other branch. The fringe for internal state $\rho$ has complex overlap

$$
\operatorname{Tr}_{SEF}\!\left[
 \widetilde U^\dagger\widetilde V
 (\rho\otimes\lvert e_0 f_0\rangle\langle e_0 f_0\rvert)\right]
 =\operatorname{Tr}_S(u_0^\dagger v_0\rho),
$$

where the tildes extend each arm by the identity on the spectator environment.

[Original paper, v2, path-unitary construction and definition of coherent fidelity](https://arxiv.org/pdf/quant-ph/0303178v2)

## Cost of supplying the dilation

Take one of the arms as the device to be supplied. Running it twice with fresh environments gives two successive calls to one fixed dilation of its channel. As those calls expose their environments, a user can insert another channel between them and complete the switch. An exact deterministic supplier with a finite query budget would therefore give an exact switch. For fixed high joint accuracy, a supplier for arbitrary unknown $d$-dimensional channels needs $\Omega(d)$ ordinary queries in the worst case for $d=2^n$. A pair of phase-referenced arms also specifies their relative phase.

[Supplement, Sec. S4, Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

With the maximally mixed input the visibility is $|\operatorname{Tr}(u_0^\dagger v_0)|/d$. Which environmental record counts as “unchanged” affects this number. For example, an arm can leave the system intact while rotating its environment to an orthogonal state. This keeps the identity channel on the system but makes its interference with an untouched arm vanish.
