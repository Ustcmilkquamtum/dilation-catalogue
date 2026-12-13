## Where the protocol uses the switch

In the first-order superswitch of Kechrimparis and colleagues, one inner device has operators

$$
K_{ij}=E_iF_j\otimes|0\rangle\langle0|_1+F_jE_i\otimes|1\rangle\langle1|_1.
$$

A second device $\widetilde K_{kl}$ acts on the same target and a separate control. The third qubit selects $K_{ij}\widetilde K_{kl}$ or $\widetilde K_{kl}K_{ij}$. The provider reads all three controls and reports the results to Bob.

[Original paper, arXiv:2406.19373v1](https://arxiv.org/abs/2406.19373v1)

## Cost of supplying the switch

Isolate one inner operation before composing it with the other. Its two channels can vary independently over all $d$-dimensional channels. Furnishing its joint target and control output for arbitrary inputs with a reference costs $\Theta(d^2)$ total ordinary queries in the worst case at fixed diamond distance $0<\varepsilon<1/2$. Exact universal supply has no finite budget.

[v4, Theorem S3.4](../v4/2611.10615v4.pdf#page=35) · [Corollary S3.10](../v4/2611.10615v4.pdf#page=50)

## Consequence for the protocol

Separate inner records let Bob distinguish cases in which the two order measurements disagree. His optimal discrimination measurement can depend on that distinction. In the later Pauli example, the relevant data are the conditional output ensembles and the probabilities of the three-bit records.
