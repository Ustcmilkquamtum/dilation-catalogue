## Where the protocol uses the dilation

Li and coauthors build a new channel around an isometry $V:A\to BE$ for a given channel $\mathcal N$. The new device delivers $B$ and sends $E$ through a Weyl operation $W_j$. The elementary reason for hiding the key is visible in the uniform twirl. Writing $e=\dim E$ and summing over all $e^2$ Weyl operators gives

$$
\frac{1}{e^2}\sum_j(I_B\otimes W_j)V\rho V^\dagger
                 (I_B\otimes W_j^\dagger)
       =\mathcal N(\rho)\otimes I_E/e .
$$

The actual construction couples the choice of $j$ to an additional input and reports a classical description of the randomizing unitary. This allows the receiver to infer $j$ when a separate erasure channel delivers its input.

[Original paper, v2, The channel construction, Fig. 1, and the non-erased branch of the coherent-information calculation](https://arxiv.org/pdf/0903.4308v2)

## Cost of supplying the dilation

The coherent operation inside the construction is $V$ before encryption. A supplier that gave the experimenter two successive uses of the same $V$ on arbitrary inputs would also give the coherent gate used in Fig. S2(b). With only queries to an unknown $d$-dimensional channel, exact deterministic supply is impossible in general, and the two-use service requires $\Omega(d)$ queries in the worst case at fixed joint error $0<\varepsilon<1/2$. Access merely to the twirled output above already traces away the correlations needed by that reduction.

[Supplement, Fig. S2(b) and Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

On the non-erased branch Bob learns $j$ and applies $W_j^\dagger$. For an input purified by $R$, he now holds $BE$ in the joint pure state with $R$ obtained by applying $V$ to the input. Its coherent information is $S(BE)-S(RBE)=S(\rho_A)$. Averaging this value with the erased branch is the step used in the capacity result. The ordinary-query lower bound accounts for furnishing the inner coherent gate from an unknown channel.
