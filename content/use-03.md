## Where the protocol uses the switch

Gao and coauthors give the experimenter two unknown channels with Kraus operators $C_i$ and $D_j$. For each pair of labels, the switch implements $S_{ij}=C_iD_j\otimes\lvert0\rangle\langle0\rvert+D_jC_i\otimes\lvert1\rangle\langle1\rvert$. With the control prepared in $\lvert+\rangle$, its projection onto $\lvert-\rangle$ selects $\langle-|S_{ij}|+\rangle=[C_i,D_j]/2$. Summing the resulting intensities gives

$$
p_-=\tfrac14\sum_{ij}\operatorname{Tr}\!\left(\rho\, [C_i,D_j]^\dagger[C_i,D_j]\right).
$$

[Gao et al., v4, “Experimental setup,” switch Kraus operators and minus-outcome probability](https://arxiv.org/abs/2208.06210v4)

## Cost of supplying the switch

The experiment prepares the control in the plus state, applies the switch, and measures the control at the output. The switch itself accepts an arbitrary control and target state. No deterministic circuit with finitely many ordinary channel queries supplies this operation exactly for all channel pairs. At fixed high accuracy its worst-case total query cost is $\Omega(d)$ for channels on a $d$-dimensional system. The construction in the Supplement uses $O(d^2/\varepsilon)$ queries for diamond distance at most $\varepsilon$.

[Supplement, Secs. S2 and S3.D](../sources/supplement.pdf#page=27)

## Consequence for the protocol

A universal switch simulator of diamond error $\varepsilon$ changes $p_-$ by at most $\varepsilon$ at this fixed preparation and readout. The paper uses the observed probability to report the noncommutativity $\sqrt{2p_-}$. Estimating this one number asks for a single measurement statistic. The lower bound here prices the switch that lets the experimenter choose the input, the target state and the final measurement.

