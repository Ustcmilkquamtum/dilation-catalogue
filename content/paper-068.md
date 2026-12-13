## Where the protocol uses the dilation

For a $d$-letter alphabet write Eve’s collective interaction as $U|a\rangle|\chi\rangle=\sum_b|b\rangle|e_b^a\rangle$. In a key round Alice sends half of a maximally entangled pair. After tracing out Alice, Bob’s outcome $b$ leaves the unnormalized probe state $d^{-1}\sum_a|e_b^a\rangle\langle e_b^a|$. For the test signal $|x_0\rangle=d^{-1/2}\sum_a|a\rangle$ the corresponding probe vector is

$$
|f_b\rangle=d^{-1/2}\sum_a|e_b^a\rangle .
$$

[Original paper, arXiv:2307.09560v3](https://arxiv.org/abs/2307.09560v3)

## Cost of supplying the dilation

Both expressions use one fixed interaction. With $d^2$ levels in each fresh pure probe, the model admits every square channel on the traveling signal. Access to $U$ allows an arbitrary operation on the first signal, probe and reference before choosing a second signal. Supplying the two successive calls with fixed joint error $0<\varepsilon<1/2$ costs $\Omega(d^2)$ ordinary transit queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

The test probability $\langle f_b|f_b\rangle$ contains cross terms between different letters. These observations help constrain the conditional entropy of Bob’s symbol given Eve’s memory. The measured probabilities themselves are available from the reduced channel.
