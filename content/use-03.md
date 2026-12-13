## Where the protocol uses the switch

Gao and coauthors give the experimenter two unknown channels with Kraus operators $C_i$ and $D_j$. For each pair of labels, the switch implements $S_{ij}=C_iD_j\otimes\lvert0\rangle\langle0\rvert+D_jC_i\otimes\lvert1\rangle\langle1\rvert$. With the control prepared in $\lvert+\rangle$, its projection onto $\lvert-\rangle$ selects $\langle-|S_{ij}|+\rangle=[C_i,D_j]/2$. Summing the resulting intensities gives

$$
p_-=\tfrac14\sum_{ij}\operatorname{Tr}\!\left(\rho\, [C_i,D_j]^\dagger[C_i,D_j]\right).
$$

[Gao et al., v4, “Experimental setup,” switch Kraus operators and minus-outcome probability](https://arxiv.org/abs/2208.06210v4)

## Cost of supplying the switch

The experimenter chooses the control preparation and readout. The intervening switch acts on the whole control and target, including inputs correlated with a reference. For arbitrary pairs of $d$-dimensional channels, no finite deterministic circuit implements this operation exactly. At fixed diamond distance $0<\varepsilon<1/2$, the lower bound $Q_d(\varepsilon)\ge c_\varepsilon d^2$ and the construction with $O(d^2/\varepsilon)$ calls give the optimal worst-case total $\Theta(d^2)$.

[v4, Theorem S3.4](../v4/2611.10615v4.pdf#page=35) · [Corollary S3.10](../v4/2611.10615v4.pdf#page=50)

## Consequence for the protocol

A universal switch simulator of diamond error $\varepsilon$ changes $p_-$ by at most $\varepsilon$ at this fixed preparation and readout. The paper uses the observed probability to report the noncommutativity $\sqrt{2p_-}$. The experiment reads one probability from the output of a device that also accepts other preparations and measurements.
