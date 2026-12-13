## Where the protocol uses the dilation

In their structural description of quantum demultiplexers, Sau, Jenčová and Guha start with a common induced channel $\Lambda_{\mathrm{ind}}$ and minimal isometry $V\colon A\to QE$. The selector passes through $V\otimes I_2$. For setting $s$ a choice of measurement effects $\{M_{s,x}\}$ on $E$ gives branches $\Lambda_{s,x}$ whose sum is always $\Lambda_{\mathrm{ind}}$. The ordinary output on $Q$ alone therefore carries no record of which measurement was selected.

[Original paper, arXiv:2606.17894v1](https://arxiv.org/abs/2606.17894v1)

## Cost of supplying the dilation

Fix the selector and stop before the environmental measurement. The gate now supplies $V$ with both $Q$ and $E$ accessible. Before optimization, $\dim A=\dim Q=d$ admits every square channel. A tester may intervene arbitrarily on the first output and memory before calling the same gate again. At fixed high joint accuracy this takes $\Omega(d^2)$ ordinary queries in the worst case.

One intervening query gives the switch in Fig. 1(b), ruling out exact finite supply for arbitrary channels. For the forward pair with one hidden Haar rotation of the $d^2$-dimensional environment, the optimal cost at fixed joint error $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

With $s=0$ the receiver computes a symbol $f(x)$. With $s=1$ the receiver chooses a correction on $Q$ using $g(x)$. Both tasks use a particular readout. A universal implementation of the preceding interaction leaves every environmental measurement available.
