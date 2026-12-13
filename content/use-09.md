## Where the protocol uses the dilation

### Channel fidelity

The verifier holds a Bell pair $T'T$. The minimizing prover supplies $A$ from a state $\lvert\psi\rangle_{RA}$. With $E'$ initialized in $\lvert0\rangle$, the verifier uses $T$ to select the implementation $U_i:AE'\to BE$ of channel $\mathcal N_i$. Writing $V_i=U_i(I_A\otimes\lvert0\rangle_{E'})$, the resulting superposition is $\sum_{i=0}^1\lvert ii\rangle_{T'T}(I_R\otimes V_i)\lvert\psi\rangle_{RA}/\sqrt2$. The verifier sends $T'$ and $E$ to the maximizing prover and checks the returned qubit against $T$ in a Bell measurement. The max-prover thus acts on the purifying information of the output, while the min-prover chose its input.

### Fixed-point generation

In the single-prover variant one prover both chooses the state and optimizes the response. The objective becomes $\sup_\rho F(\mathcal N_0(\rho),\mathcal N_1(\rho))$. For a channel $\mathcal N$ on a fixed system the authors choose $\mathcal N_0=\mathcal N$ and $\mathcal N_1=\mathrm{id}$. The optimum equals one because a fixed point exists. An input attaining one satisfies $\mathcal N(\rho)=\rho$ by faithfulness of fidelity.

[Rethinasamy et al., v4, channel-fidelity algorithm, “Estimating maximum output fidelity of channels” and “Generating fixed points of quantum channels”](https://arxiv.org/abs/2108.08406v4)

## Cost of supplying the dilation

In either verification circuit, set the control to the unknown channel and initialize $E'$ afresh. A verifier with two uses of the selected branch can keep the first environment, perform an intervening operation and query the same isometry again. This permits the switch test with one extra channel query. For arbitrary unknown channels on $d$ dimensions, finite ordinary queries cannot supply this gate exactly. At fixed high joint accuracy its forward calls alone cost $\Omega(d^2)$ queries in the worst case.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

For the competing provers the optimized Bell acceptance probability is $(1+\sqrt{F(\mathcal N_0,\mathcal N_1)})/2$. For the single prover an input that attains unit acceptance with the optimal response is itself a fixed point. At near-unit acceptance the input can instead have high fidelity with its image while remaining far from every exact fixed point, as the authors show. Both tests depend on retaining the branch coherence until the Bell measurement.
