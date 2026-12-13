## Where the protocol uses the dilation

Alice can postpone her choice of which bit to open if she keeps the quantum memory of her commitment strategy. D’Ariano and coauthors construct that strategy one node of the classical transcript at a time. At Alice’s node $x$, they compose the honest operation $T_x$ with the map $R_x$ that recovers the honest description of her current memory. In the paper’s Heisenberg convention the Stinespring representation reads

$$
(R_x T_x)(X)=V_x^\dagger\pi_x(X)V_x .
$$

Here $\pi_x$ represents observables of the possible successor nodes on a larger space. The projection for an outgoing message selects its transcript sector. Alice sends the prescribed message and retains the private part of this space. Following the purified zero strategy until commitment therefore gives her a memory on which she can still act when she chooses how to open.

[Original paper, v2, construction of locally coherent strategies and proof of the no-go theorem](https://arxiv.org/abs/quant-ph/0605224v2)

## Cost of supplying the dilation

Fix a transcript and consider Alice’s local operation at that node. A supplier of its coherent implementation must return her private memory. With two successive uses of that implementation, the user can keep the first memory through one intervening query and exchange the two records to recover the switch. For arbitrary unknown $d$-dimensional operations, the worst case requires $\Omega(d^2)$ ordinary queries at fixed high joint accuracy. No finite budget suffices exactly. In the commitment model Alice chooses her own strategy.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

To open zero, Alice applies the revert operation to the memory she kept. To open one, she first transforms that memory by a transcript-dependent unitary. Bob’s view up to commitment is the same in either case because the choice acts locally on Alice’s side after commitment. The paper uses concealment to bound how well the second opening imitates an honest one. The freedom to delay this choice comes from keeping the private register coherent throughout commitment.

[Original paper, v2, proof of the bit-commitment theorem, opening strategies](https://arxiv.org/abs/quant-ph/0605224v2)
