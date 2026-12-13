## Where the protocol uses the dilation

Model (iv) of the coherent memory Born machine permits any isometry from memory $M$ to $MWE$. In a basis of work and environment states, a round can be written

$$
V_\beta|\psi\rangle=\sum_{c,a}M_{\beta,c,a}|\psi\rangle_M|c\rangle_W|a\rangle_E .
$$

Measuring $W$ selects token $c$. Summing over $a$ gives the corresponding conditional memory update before normalization.

[Original paper, arXiv:2609.23050v2](https://arxiv.org/abs/2609.23050v2)

## Cost of supplying the dilation

For memory dimension $d$, the allowed choice $\dim E\geq d^2$ accommodates every reduced memory channel, even with $W$ fixed. Choose a single round $\beta$ and invoke its gate twice at unchanged parameters. Before the second input, a caller may process all of $MWE$ with arbitrary memory. Supplying this access from ordinary memory updates requires $\Omega(d^2)$ queries in the worst case at fixed joint error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

In the pen-stroke experiment, four work qubits distinguish sixteen moves, encoding eight directions with the pen up or down. Sampling those moves exposes only the readout. Successive rounds may have different parameters, whereas the bound concerns repeated access to one fixed round before readout.
