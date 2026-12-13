## Where the protocol uses the dilation

Bashir and colleagues implement the channel in their Stinespring construction with a joint unitary and a clean ancilla. Writing $V_\theta=U_\theta(I\otimes\lvert0\rangle)$, the observable seen at the input is $O_\theta=V_\theta^\dagger(M\otimes I)V_\theta=\mathcal E_\theta^\dagger(M)$. For a Pauli $Z$ detector, amplitude damping gives $O_\gamma=\gamma I+(1-\gamma)Z$. Its identity component shifts the mean prediction.

[Original paper, arXiv:2611.30175v1](https://arxiv.org/abs/2611.30175v1)

## Cost of supplying the dilation

With sufficient workspace and unrestricted gates, the architecture covers every channel on a $d$-dimensional input and output. Fix one setting. Providing $V_\theta$ twice with fresh ancillas allows a tester to act arbitrarily on the first system and ancilla before submitting the next input. The resulting joint test needs $\Omega(d^2)$ ordinary channel queries in the worst case at fixed high accuracy, even though the detector probes just one observable.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

To predict the readout, one can send the input through the reduced channel and measure $M$ directly. Each repetition gives another sample. Keeping the ancillary output would let a later quantum operation use correlations absent from these samples.
