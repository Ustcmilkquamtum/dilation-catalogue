## Where the protocol uses the dilation

### Channel fidelity

The verifier holds a Bell pair $T'T$. The minimizing prover supplies $A$ from a state $\lvert\psi\rangle_{RA}$. With $E'$ initialized in $\lvert0\rangle$, the verifier uses $T$ to select the implementation $U_i:AE'\to BE$ of channel $\mathcal N_i$. Writing $V_i=U_i(I_A\otimes\lvert0\rangle_{E'})$, the resulting superposition is $\sum_{i=0}^1\lvert ii\rangle_{T'T}(I_R\otimes V_i)\lvert\psi\rangle_{RA}/\sqrt2$. The verifier sends $T'$ and $E$ to the maximizing prover and checks the returned qubit against $T$ in a Bell measurement. The max-prover thus acts on the purifying information of the output, while the min-prover chose its input.

### Fixed-point generation

In the single-prover variant one prover both chooses the state and optimizes the response. The objective becomes $\sup_\rho F(\mathcal N_0(\rho),\mathcal N_1(\rho))$. For a channel $\mathcal N$ on a fixed system the authors choose $\mathcal N_0=\mathcal N$ and $\mathcal N_1=\mathrm{id}$. The optimum equals one because a fixed point exists. An input attaining one satisfies $\mathcal N(\rho)=\rho$ by faithfulness of fidelity.

[Rethinasamy et al., v4, channel-fidelity algorithm, “Estimating maximum output fidelity of channels” and “Generating fixed points of quantum channels”](https://arxiv.org/abs/2108.08406v4)

## Cost of supplying the dilation

Both circuits grant the verifier a forward implementation on clean $E'$ and a choice of channel branch. Setting the control to the branch of the unknown channel selects a dilation on an arbitrary input. Supplying it for two successive verifier calls, including the environment each time, suffices for the switch reduction. The deterministic universal supply problem is impossible exactly with finitely many ordinary queries and costs $\Omega(d)$ in the worst case at fixed high joint accuracy. The maximizing prover’s response in a particular run is one specific use of the released environment.

[Supplement, Sec. S4, Eqs. (113)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

For the competing provers the optimized Bell acceptance probability is $(1+\sqrt{F(\mathcal N_0,\mathcal N_1)})/2$. For the single prover an input that attains unit acceptance with the optimal response is itself a fixed point. At near-unit acceptance the input can instead have high fidelity with its image while remaining far from every exact fixed point, as the authors show. These are two distinct conclusions of using the verifier’s gate. The query bound applies once to furnishing that reusable gate.

