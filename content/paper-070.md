## Where the protocol uses the dilation

The direct-sum circuit for quantum graph problems starts the flag $R$ in $\sqrt p|0\rangle+\sqrt{1-p}|1\rangle$. Each branch first runs the unitary gates of $C_i$ on the data and initialized workspace. Conditional swaps move that branch’s unwanted outputs to the end. Only then does the compiler trace out the common tail and measure $R$.

[Original paper, arXiv:2309.12887v2](https://arxiv.org/abs/2309.12887v2)

## Cost of supplying the dilation

Fix the flag to select one branch and stop before its swaps. The wires now carry $V_i|\psi\rangle=U_i(|\psi\rangle|0\cdots0\rangle)$. The definition permits equal data input and output dimension $d$ with arbitrary workspace. Repeating this same branch on fresh ancillas allows a caller to process all first outputs and memory before the next input. From the reduced branch alone, the worst-case cost is $\Omega(d^2)$ queries at fixed joint error $0<\varepsilon<1/2$.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Once the flag is read, the result is a classical choice of output sector. Sampling that choice and evaluating the selected channel suffices for the reduced statistics. The coherent implementation enters earlier, where the compiler uses the gate lists and wire layouts.
