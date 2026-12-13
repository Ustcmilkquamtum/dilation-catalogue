## Where the protocol uses the dilation

Salek and Winter start genuine multipartite distillation with a local isometry $V_i=\sum_x E_x^{(i)}\otimes\lvert x\rangle_{X_i}$. Each branch has one Kraus operator. The participant retains both $A_i'$ and $X_i$. Across copies a further isometry computes a function of the label string while keeping that string available for coherent decoding.

[Original paper, arXiv:2308.01134v1](https://arxiv.org/abs/2308.01134v1) · [Related source, arXiv:2008.04964v1](https://arxiv.org/abs/2008.04964v1)

## Cost of supplying the dilation

The one-operator condition applies separately to each outcome. It limits neither the matrix rank of $E_x^{(i)}$ nor the number of labels. Taking one label per Kraus operator therefore includes every total channel on $\dim A_i=\dim A_i'=d$. Between two uses of the same local gate a tester may process $A_i'X_i$ and memory arbitrarily. The worst-case cost for fixed high joint accuracy is $\Omega(d^2)$ queries to the channel that discards $X_i$.

The exchange in Fig. 1(b) acts directly on the two coherent outcome registers. One intervening query then gives the switch, ruling out finite exact supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Reading $X_i$ immediately would remove the off-diagonal blocks $E_x^{(i)}\rho E_y^{(i)\dagger}$ for $x\ne y$. The parties preserve those blocks during local decoding. Their distillation rate measures the GHZ states they extract per copy of the specified source.
