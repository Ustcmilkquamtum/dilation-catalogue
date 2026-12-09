## Where the protocol uses the dilation

Alice encodes a symbol $i$ in $\rho_i$. A channel isometry $V:A\to BE$ sends $B$ to Bob and $E$ to an observer. In the minimal-assistance model the two observers choose local POVMs $\{M_l\}$ and $\{N_k\}$ without exchanging messages during measurement. If $f(l,k)$ is the decoded symbol, its distribution is

$$
p(j|i)=\sum_{l,k:\,f(l,k)=j}
 \operatorname{Tr}\!\left[(M_l\otimes N_k)V\rho_i V^\dagger\right].
$$

The sum accounts for all pairs decoded as $j$. If the environment outcome is discarded before decoding, Bob sees the probabilities $\operatorname{Tr}[M_l\mathcal A(\rho_i)]$ alone.

[Original paper, v1, Fig. 1 and appendix on degrees of environment assistance](https://arxiv.org/pdf/2509.09340v1)

## Cost of supplying the dilation

The protocol uses $V$ before either observer measures. Imagine supplying this gate for any unknown channel with equal input and system-output dimension $d$, with the user free to keep both quantum outputs and choose the next input. Two calls to the same $V$ could then be used on either side of one call to a second channel in Fig. S2(b). Consequently an exact deterministic supplier cannot use a finite number of ordinary queries, and at fixed joint error $0<\varepsilon<1/2$ the worst-case number is $\Omega(d)$. This estimate refers to the joint gate made available before the local POVMs. The paper also studies rectangular channels whose output dimension is smaller than their input dimension.

[Supplement, Fig. S2(b) and Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

For the encoding illustrated in Fig. 1, an isometry sends a basis state labelled by shape and colour to the shape at $B$ and the colour at $E$. Reading both labels distinguishes four symbols, even though each observer has a binary readout. The communication test concerns the conditional probability matrix $p(j|i)$. Its entries can be measured directly when the apparatus supplies both outputs.
