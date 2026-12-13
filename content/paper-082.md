## Where the protocol uses the dilation

Tan and Wolf let Ben measure the near register locally. On the long route Eve applies a joint attack, sends the far output to Bob and keeps her share. After extending the attack to an invertible $V$, Ben’s effect $\widehat M$ can be represented on the far output and Eve’s register by

$$
M'=V(\widehat M\otimes I_E)V^\dagger .
$$

This implements the near measurement after undoing the interaction.

[Original paper, arXiv:2404.00792v1](https://arxiv.org/abs/2404.00792v1)

## Cost of supplying the dilation

Before the extra input dimensions are added, the attack can be any channel on a routed system and memory of total dimension $d$ with equal output dimension. A provider of the extension can use its forward action twice with fresh dilation ancillas. Keeping both outputs allows arbitrary processing with memory before the second input. Even these forward calls cost $\Omega(d^2)$ ordinary attack queries in the worst case at fixed joint error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The replacement strategy places Eve’s initial share in the routed register. It preserves generation-round states and test probabilities, with no guarantee of identical test-round side information. Implementing the inverse for the displayed measurement is an additional demand beyond the two forward calls.
