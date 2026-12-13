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

Stop at $V$ before encryption. Two successive calls release the environmental records that a switch circuit can exchange after an intervening channel acts. For arbitrary unknown $d$-dimensional channels, this forward gate is impossible to supply exactly with finite ordinary queries and costs $\Omega(d^2)$ queries in the worst case at fixed high joint accuracy. The twirl averages away the correlations that make the exchange possible.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

On the non-erased branch Bob learns $j$ and applies $W_j^\dagger$. For an input purified by $R$, he now holds $BE$ in the joint pure state with $R$ obtained by applying $V$ to the input. Its coherent information is $S(BE)-S(RBE)=S(\rho_A)$. Averaging this value with the erased branch is the step used in the capacity result. The distinction between the two branches is precisely whether the receiver can use the correlations held in the environment.
