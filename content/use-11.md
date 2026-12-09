## Where the protocol uses the dilation

In Winter’s coherent feedback model an isometry $U:X\to BE$ implements the channel $T(\rho)=\operatorname{Tr}_E(U\rho U^\dagger)$. The receiver gets $B$ and the sender gets $E$. The sender begins with memory $M$ and prepares $X_1$. On receiving the first environment, the sender applies a second encoding channel of the form

$$
\varphi_2:ME_1\longrightarrow ME_1X_2 .
$$

The second input can therefore depend coherently on the first environment. The receiver retains $B_1$ during this operation and acquires $B_2$ after the second transmission. Tracing the sender’s registers at the end gives the receiver’s code state.

[Winter, v4, “Identification in the presence of feedback: ‘coherent feedback channels’,” definition of the strategy and identification code](https://arxiv.org/abs/quant-ph/0403203v4)

## Cost of supplying the dilation

An ordinary query to $T$ delivers $B_1$, whereas $\varphi_2$ also needs $E_1$. A circuit charged with supplying the joint coupling must release that register in time for the encoder. If it supplies two sequential calls for arbitrary intervening processing, the circuit in Fig. 1(b) of the Letter can use that same timing to put another channel between them. Exact universal deterministic supply is impossible with finitely many ordinary queries. For square $d$-dimensional channels the worst-case cost at fixed high joint accuracy is $\Omega(d)$.

[Supplement, Sec. S4, Eqs. (113)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

For each candidate message the receiver has a yes-or-no test on $B_1\cdots B_m$ after $m$ rounds. Winter counts the identification messages distinguishable with the stipulated probabilities of false acceptance and false rejection. The query bound prices the feedback resource available to the encoder before those tests. Bennett and coauthors instead ask how much communication and entanglement it takes to simulate the joint feedback output for a source. [Companion entry on coherent-feedback simulation](bennett-coherent-feedback.html)

