## Where the protocol uses the dilation

Alice keeps $R$ and sends $A$ of a pure state $\phi_{RA}$ through an isometry $V:A\to BE$. Bob receives $B$, and Eve chooses a squashing channel $\mathcal S:E\to E'$. In the resulting state
$\tau_{RBE'}=(\mathrm{id}_{RB}\otimes\mathcal S)[(I_R\otimes V)\phi_{RA}(I_R\otimes V)^\dagger]$,
Eve's retained information conditions the correlations between Alice and Bob. Optimizing first over Eve’s choice and then over Alice’s preparations gives

$$
E_{\rm sq}(\mathcal N)
 =\frac12\sup_{\phi_{RA}}\inf_{\mathcal S:E\to E'} I(R;B|E')_{\tau}.
$$

The order of operations locates the channel environment: it is the quantum input to Eve’s map.

[Original paper, v1, definition of squashed entanglement via squashing channels and its energy-constrained variant](https://arxiv.org/pdf/1801.08102v1)

## Cost of supplying the dilation

Take the joint output $BE$ before Eve chooses a squashing map. Releasing it before the next input lets the user keep the first $E$ and query the same extension after another channel acts. For arbitrary unknown $d$-dimensional channels and unrestricted inputs, the switch reduction rules out finite exact supply and Eq. (148) gives a worst-case cost of $\Omega(d^2)$ ordinary queries at fixed high joint accuracy. The energy constraint enters later, in the capacity optimization.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

In the energy-constrained capacity converse, Alice’s supremum runs only over states with $\operatorname{Tr}(G\phi_A)\le P$. Eve’s optimization determines how much conditional correlation remains for each admissible state. The paper uses this optimized quantity to bound communication rates. Both optimizations start with the unsquashed environment available to Eve.
