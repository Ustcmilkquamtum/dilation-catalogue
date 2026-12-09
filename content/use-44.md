## Where the protocol uses the dilation

Alice can postpone her choice of which bit to open if she keeps the quantum memory of her commitment strategy. D’Ariano and coauthors construct that strategy one node of the classical transcript at a time. At Alice’s node $x$, they compose the honest operation $T_x$ with the map $R_x$ that recovers the honest description of her current memory. In the paper’s Heisenberg convention the Stinespring representation reads

$$
(R_x T_x)(X)=V_x^\dagger\pi_x(X)V_x .
$$

Here $\pi_x$ represents observables of the possible successor nodes on a larger space. The projection for an outgoing message selects its transcript sector. Alice sends the prescribed message and retains the private part of this space. Following the purified zero strategy until commitment therefore gives her a memory on which she can still act when she chooses how to open.

[Original paper, v2, construction of locally coherent strategies and proof of the no-go theorem](https://arxiv.org/abs/quant-ph/0605224v2)

## Cost of supplying the dilation

Alice chooses and implements her own strategy in this model. A different resource question arises if a laboratory receives an unknown local channel through ordinary calls and must furnish its coherent implementation on demand. Fix a transcript and consider an arbitrary $d$-dimensional channel at that node. If the laboratory supplies two successive uses of the same dilation, its user can retain the first environment, insert a second channel, and exchange the environments after the second use. This realizes Fig. S2(b) with just one query beyond those spent by the laboratory. Exact universal supply takes more than any finite query budget. At fixed high accuracy, the worst case requires $\Omega(d)$ ordinary queries.

[Supplement, Eqs. (113)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

To open zero, Alice applies the revert operation to the memory she kept. To open one, she first transforms that memory by a transcript-dependent unitary. Bob’s view up to commitment is the same in either case because the choice acts locally on Alice’s side after commitment. The paper uses concealment to bound how well the second opening imitates an honest one. The query estimate prices the coherent implementation one would have to furnish to Alice if her local step were supplied only as a reduced channel.

[Original paper, v2, proof of the bit-commitment theorem, opening strategies](https://arxiv.org/abs/quant-ph/0605224v2)
