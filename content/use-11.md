## Where the protocol uses the dilation

In Winter’s coherent feedback model an isometry $U:X\to BE$ implements the channel $T(\rho)=\operatorname{Tr}_E(U\rho U^\dagger)$. The receiver gets $B$ and the sender gets $E$. The sender begins with memory $M$ and prepares $X_1$. On receiving the first environment, the sender applies a second encoding channel of the form

$$
\varphi_2:ME_1\longrightarrow ME_1X_2 .
$$

The second input can therefore depend coherently on the first environment. The receiver retains $B_1$ during this operation and acquires $B_2$ after the second transmission. Tracing the sender’s registers at the end gives the receiver’s code state.

[Winter, v4, “Identification in the presence of feedback: ‘coherent feedback channels’,” definition of the strategy and identification code](https://arxiv.org/abs/quant-ph/0403203v4)

## Cost of supplying the dilation

The encoder $\varphi_2$ can use $E_1$ as soon as the first call returns. Give the encoder freedom to process that output and the same two feedback calls can surround a query to another channel in Fig. 1(b). Ordinary access to $T$ returns just $B_1$. For an arbitrary unknown square channel of dimension $d$, no finite circuit supplies the joint calls exactly. At fixed high accuracy the worst-case cost is $\Omega(d^2)$ and a common Haar rotation attains this order.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

For each candidate message the receiver has a yes-or-no test on $B_1\cdots B_m$ after $m$ rounds. Winter counts the identification messages distinguishable with the stipulated probabilities of false acceptance and false rejection. The feedback register is already available when the encoder chooses each new input. Bennett and coauthors instead ask how much communication and entanglement it takes to simulate the joint feedback output for a source. [Companion entry on coherent-feedback simulation](bennett-coherent-feedback.html)
