## Where the protocol uses the dilation

In the monitored metrology model of Catana and Guță, each probe $B$ meets a fresh environment $C$ in state $|\chi\rangle$ through $W_\theta$. The outcome $c$ selects $A_c^\theta=\langle c|W_\theta|\chi\rangle$. For two probes, conditioning on $c_1,c_2$ applies the product of the corresponding operators to the correlated input, followed by normalization.

[Original paper, arXiv:1403.0116v2](https://arxiv.org/abs/1403.0116v2)

## Cost of supplying the dilation

The noise coupling can act immediately after each probe leaves the preparation memory. For a universal implementation take $\dim B=d$ and enough environmental levels to realize any noise channel. Exposing $BC$ twice in succession with the same coupling on fresh environments permits arbitrary processing with memory before choosing the second input. Uniform joint error $0<\varepsilon<1/2$ then costs $\Omega(d^2)$ ordinary noise queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The authors can also apply all the couplings after preparing the entire probe train. That gives the same state for their circuit. Supplying this particular parallel output imposes fewer tests than supplying an adaptive gate. Precision scaling within the chosen parameter family depends on the record and the conditional probe states.
