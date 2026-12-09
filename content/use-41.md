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

Suppose the laboratory must deliver the unsquashed $BE$ outputs as a reusable gate for all unknown channels on a $d$-dimensional system. If it delivers both registers before each subsequent input, the user can retain the first environment through an intervening channel call and use the same $V$ again. The resulting switch circuit would be exact if the two calls were exact, which Theorem S2.7 excludes for any finite query budget. At fixed joint error $0<\varepsilon<1/2$, Eqs. (114)–(115) give a worst-case cost of $\Omega(d)$ ordinary queries. This comparison uses the unrestricted finite-dimensional class. An energy-constrained input family has a different error criterion and requires its own resource analysis.

[Supplement, Fig. S2(b) and Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

In the energy-constrained capacity converse, Alice’s supremum runs only over states with $\operatorname{Tr}(G\phi_A)\le P$. Eve’s optimization determines how much conditional correlation remains for each admissible state. The paper uses this optimized quantity to bound communication rates. The supply estimate concerns the physical dilation to which any chosen squashing map can be connected, before either optimization is performed.
