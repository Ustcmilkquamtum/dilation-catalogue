## Where the protocol uses the dilation

In the broadcast simulation of Cheng, Gao and Berta, the sender first applies the channel’s local isometry $V:A\to B_1 B_2 E$. She holds all three outputs before either receiver obtains a message. For the purified de Finetti test input used in the achievability proof, let $Z$ denote both reference registers and write $\mathcal V(X)=VXV^\dagger$. The state that enters two-receiver splitting is

$$
\zeta_{B_1^m B_2^m E^m Z}
  =(\mathcal V^{\otimes m}\otimes\mathrm{id}_Z)(\zeta_{A^m Z}).
$$

The sender retains $E^m$ and uses entanglement-assisted splitting to deliver $B_1^m$ and $B_2^m$ separately. Applying the reduced broadcast channel would trace out the very register assigned to the sender at the start of splitting.

[Original paper, v2, broadcast achievability proof, de Finetti input and two-party splitting](https://arxiv.org/abs/2304.12056v2)

## Cost of supplying the dilation

Give one receiver an arbitrary $d$-dimensional channel output and the other a fixed pure state. An ordinary broadcast query then costs one ordinary channel query. Conversely, the pure output factors out of every dilation, leaving a dilation of the arbitrary channel. A reusable encoder gate therefore supplies two calls to that same isometry with room for an intervening operation. The switch test rules out exact finite supply and gives an $\Omega(d^2)$ worst-case cost at fixed high joint accuracy. The splitting calculation uses a parallel block.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Once the local gate is available, the authors send $m r_1$ and $m r_2$ classical bits to the two receivers, respectively. Bounds from multipartite convex splitting control the joint state error. Tracing out the sender’s environment can only decrease that error, giving the receivers a simulation of the reduced broadcast channel. The two rates measure the communication needed to distribute these outputs once the sender has prepared them.

[Original paper, v2, state-splitting error and subsequent partial trace](https://arxiv.org/abs/2304.12056v2)
