## Where the protocol uses the switch

Simonov and colleagues first apply the switch to a joint state $\rho_{SC}$ of medium and control. For a product input with control $|+\rangle$, measuring in the $|\pm\rangle$ basis selects the unnormalized branch operators $(E_iF_j\pm F_jE_i)/2$. A plus outcome therefore samples anticommutators, while a minus outcome samples commutators of the channel Kraus operators.

[Original paper, arXiv:2208.04034v3](https://arxiv.org/abs/2208.04034v3) · [Related source, arXiv:2009.11265v4](https://arxiv.org/abs/2009.11265v4)

## Cost of supplying the switch

The general definition preceding the work optimization accepts two arbitrary channels on a $d$-dimensional medium. Furnishing the entire output $SC$ for arbitrary joint inputs with a reference requires the full switch. Its worst-case cost is $\Theta(d^2)$ total ordinary queries at fixed diamond distance $0<\varepsilon<1/2$. No deterministic simulator with finitely many queries works exactly for every pair.

[v4, Theorem S3.4](../v4/2611.10615v4.pdf#page=35) · [Corollary S3.10](../v4/2611.10615v4.pdf#page=50)

## Consequence for the protocol

For outcomes $x$ with probabilities $p_x$ and normalized states $\rho_{S|x}$, the objective averages the extractable work $\sum_x p_x\mathcal W(\rho_{S|x})$. The optimization over control preparations and measurements and the example with identical thermalizing channels use only selected features of this general operation.
