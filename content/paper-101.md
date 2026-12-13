## Where the protocol uses the dilation

In the extended network of Sutter, Popp and Hiesmayr, register 1 holds the input, register 2 is an ancillary neuron and register 3 becomes the output. The perceptron implements $V\lvert\psi\rangle=U(\lvert0\rangle_3\lvert0\rangle_2\lvert\psi\rangle_1)$. Prediction uses $\operatorname{Tr}_{12}(V\rho V^\dagger)$. Both the original neuron and the auxiliary neuron participate in the dilation.

[Original paper, arXiv:2502.09526v1](https://arxiv.org/abs/2502.09526v1)

## Cost of supplying the dilation

Choose all three neuron dimensions equal to $d$. If register 1 were the entire environment, the Kraus rank could be at most $d$. The pair of registers 1 and 2 provides the full $d^2$ levels. Fix the weights and initialize 2 and 3 afresh on each use. A tester can save all three outputs, intervene arbitrarily and call the same perceptron again. Simulating these joint outputs at fixed high accuracy costs $\Omega(d^2)$ ordinary queries to the learned channel in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

Two weight settings can agree on the predicted density matrix for every input and still differ on the discarded neurons. Training against output examples therefore tests a different property from reproducing a reusable joint gate. The universality statement here concerns one enlarged perceptron.
