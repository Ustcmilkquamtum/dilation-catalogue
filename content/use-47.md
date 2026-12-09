## Where the protocol uses the dilation

In the broadcast simulation of Cheng, Gao and Berta, the sender first applies the channel’s local isometry $V:A\to B_1 B_2 E$. She holds all three outputs before either receiver obtains a message. For the purified de Finetti test input used in the achievability proof, let $Z$ denote both reference registers and write $\mathcal V(X)=VXV^\dagger$. The state that enters two-receiver splitting is

$$
\zeta_{B_1^m B_2^m E^m Z}
  =(\mathcal V^{\otimes m}\otimes\mathrm{id}_Z)(\zeta_{A^m Z}).
$$

The sender retains $E^m$ and uses entanglement-assisted splitting to deliver $B_1^m$ and $B_2^m$ separately. Applying the reduced broadcast channel would trace out the very register assigned to the sender at the start of splitting.

[Original paper, v2, broadcast achievability proof, de Finetti input and two-party splitting](https://arxiv.org/abs/2304.12056v2)

## Cost of supplying the dilation

The block in this calculation applies $V$ in parallel. To furnish the encoder with a reusable local gate, a supplier must also permit a second input chosen after the first joint output arrives. The first environment can then be kept until after the second call. With an intervening channel this gate realizes the switch as in Fig. S2(b). If a circuit could furnish the gate for every unknown broadcast channel, it could do so for the subclass in which one receiver obtains an arbitrary $d$-dimensional channel output and the other a fixed pure state. Discarding that fixed output leaves a dilation usable in the two-call test. Exact universal supply is therefore impossible with finitely many ordinary queries, and at fixed high accuracy the worst case takes $\Omega(d)$ queries.

[Supplement, Eqs. (113)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

Once the local gate is available, the authors send $m r_1$ and $m r_2$ classical bits to the two receivers, respectively. Bounds from multipartite convex splitting control the joint state error. Tracing out the sender’s environment can only decrease that error, giving the receivers a simulation of the reduced broadcast channel. The two communication rates price the distribution of the gate’s outputs. The ordinary-query bound prices giving the sender successive uses of the gate in the first place.

[Original paper, v2, state-splitting error and subsequent partial trace](https://arxiv.org/abs/2304.12056v2)
