## Where the protocol uses the dilation

Mele and Bittel ask how many uses of an unknown channel $\mathcal A$ suffice to estimate it in diamond distance. In Theorem IV.1 they give the learner access to a fixed Stinespring isometry $V_A$ at each query. On an input $\rho$, the learner receives $V_A\rho V_A^\dagger$, including the environment, and may retain that environment for the next query. Even with this access, learning a channel of Kraus rank at most $k$ to small constant error with constant success probability takes $\Omega(d_{\rm in}d_{\rm out}k)$ queries in the worst case.

[Original paper, v3, Theorem IV.1, p. 40](https://arxiv.org/pdf/2512.10214v3#page=40)

## Cost of supplying the dilation

The rank promise determines which unknown channels a circuit must handle when it supplies the learner with two successive dilation calls. Set $d_{\rm in}=d_{\rm out}=d=2^n$. A matching channel measures a basis label $x$ and prepares its partner $\pi(x)$. Its Kraus operators are $E_x=\lvert\pi(x)\rangle\langle x\rvert$. In the input-first convention its Choi matrix is

$$
J^{\mathcal E_\pi}=\sum_x
  \lvert x\rangle\langle x\rvert\otimes
  \lvert\pi(x)\rangle\langle\pi(x)\rvert .
$$

The $d$ summands project onto orthogonal vectors. The Choi rank is therefore $d$, so every matching belongs to the promised class as soon as $k\ge d$. Suppose a deterministic circuit supplied the two calls using $q$ ordinary queries, with joint error at most $\varepsilon$ for any reference input and intervening operation with memory. We could place the calls on either side of one further query to $\mathcal E_\pi$ in the switch circuit. All $q+1$ queries would then be to the same matching channel. The switch lower bound on this family implies $q=\Omega(d)$ at fixed $0<\varepsilon<1/2$.

[Supplement, Eqs. (114)–(115)](../sources/supplement.pdf#page=31) · [Sec. S4.A, Eq. (116)](../sources/supplement.pdf#page=32)

## Consequence for the protocol

The authors’ tomography algorithm starts by applying $\mathcal A$ to one half of a maximally entangled pair. In equal dimensions this prepares the normalized Choi state $J^{\mathcal A}/d$ with one ordinary query. The algorithm collects these copies in parallel, then uses them for purification and state tomography. It can therefore obtain every sample directly from the reduced channel. The linear supply cost arises when the learner is also to receive the environments granted in Theorem IV.1.

[Original paper, v3, description of the tomography algorithm, p. 2](https://arxiv.org/pdf/2512.10214v3#page=2)
