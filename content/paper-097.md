## Where the protocol uses the dilation

Winter defines a weakly locked code using the link $V\colon A\to BE$. For an encoded message $\rho_m$ and a measurement $\{Q_j\}$ on $E^n$, Eve sees probabilities

$$
p(j\mid m)=\operatorname{Tr}[Q_j(\mathcal N^c)^{\otimes n}(\rho_m)].
$$

For each measurement these distributions must be close on average over messages to one distribution independent of $m$. Bob measures $B^n$ with the help of his key.

[Original paper, arXiv:1403.6361v1](https://arxiv.org/abs/1403.6361v1) · [Related source, arXiv:1307.5368v1](https://arxiv.org/abs/1307.5368v1)

## Cost of supplying the dilation

The elementary link permits any channel $\mathcal N$ with $\dim A=\dim B=d$. Supplying both outputs twice through the same isometry lets a tester use arbitrary processing of the first $BE$ to choose the next input. At fixed high joint accuracy this requires $\Omega(d^2)$ ordinary queries to Bob's channel in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Eve may measure all her systems jointly even when the code supplies every input in parallel. Her measurement takes place after transmission. A sequential implementation additionally lets the sender choose a later input in response to earlier outputs.
