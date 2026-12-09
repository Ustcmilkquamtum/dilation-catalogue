## Where the protocol uses the dilation

Alice encodes a message across a main channel and a public side channel. The main link is an isometry $V:A\to BE$ that sends $B$ to Bob and $E$ to Eve. Tracing over $E$ gives $\mathcal N$ and tracing over $B$ gives its complement $\mathcal N^c$. The separate public channel supplies equivalent side information to the two players. Each player measures their share to guess the same message.

[Original paper, v2, the guessing game, Fig. 1, and the channel comparison theorem](https://arxiv.org/pdf/1404.0277v2)

## Cost of supplying the dilation

An implementation of the main link must distribute $BE$ with their input correlations intact. If the implementation is universally callable in sequence, the two uses can instead be wired into Fig. S2(b), with both outputs of the first call available before the second. A $q$-query implementation of this resource gives a $(q+1)$-query switch. For arbitrary unknown $d$-dimensional channels no finite deterministic circuit supplies it exactly, and fixed joint error $0<\varepsilon<1/2$ requires $\Omega(d)$ ordinary queries in the worst case. The public channel in the game is supplied separately.

[Supplement, Fig. S2(b) and Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

For an antidegradable channel $\mathcal N=\mathcal D\circ\mathcal N^c$. Write $Y$ for the public side register and $\sigma_x^{EY}$ for Eve's state conditioned on message $x$. After identifying the two equivalent side outputs, Bob's conditional state is $(\mathcal D\otimes\mathrm{id}_Y)(\sigma_x^{EY})$. Thus for every outcome $y$ of Bob's guessing POVM,

$$
\operatorname{Tr}\!\left[M_y(\mathcal D\otimes\mathrm{id}_Y)(\sigma_x)\right]
=\operatorname{Tr}\!\left[(\mathcal D^\dagger\otimes\mathrm{id}_Y)(M_y)\,\sigma_x\right].
$$

The operators on the right form a POVM for Eve, so she can reproduce Bob's guessing probabilities. The paper proves the converse with the public side channel. Eve can always do at least as well exactly when the main channel is antidegradable.
