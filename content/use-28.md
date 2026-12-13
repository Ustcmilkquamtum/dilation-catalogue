## Where the protocol uses the dilation

In the server–client problem of Yang, Horodecki and Winter, Alice prepares $\lvert\phi\rangle_{AA'}$ and sends $A'$ through a channel $\mathcal N:A'\to B$. The proof of the private-randomness capacity assigns the complementary output $E$ to Eve. With $V:A'\to BE$ a Stinespring isometry, the state from which Bob extracts randomness is part of

$$
\begin{aligned}
\lvert\psi\rangle_{ABE}&=(I_A\otimes V)\lvert\phi\rangle_{AA'},\\
\psi_{AB}&=(\mathrm{id}_A\otimes\mathcal N)(\phi).
\end{aligned}
$$

The first expression gives Eve her correlated side information. The second is the marginal entering the entropy formula for Bob’s rate.

[Original paper, v4, server–client randomness capacity theorem and its proof](https://arxiv.org/pdf/1803.09989v4)

## Cost of supplying the dilation

Bob receives $B$ in the extraction protocol. To furnish the entire link from his marginal, a simulator must also deliver Eve’s port. If both are available before each new input, the user can retain Eve’s first output and exchange it with her second after an intervening channel acts. On arbitrary unknown channels with $\dim A'=\dim B=d$, this switch test rules out finite exact supply and gives a worst-case cost of $\Omega(d^2)$ ordinary queries at fixed high joint accuracy.

For the forward pair with a shared Haar rotation of the environment, the optimal worst-case cost at fixed $0<\varepsilon<1/2$ is $\Theta(d^2)$.

[v4, Corollary S4.1 and Eqs. (147)–(148)](../v4/2611.10615v4.pdf#page=51)

## Consequence for the protocol

For independent channel uses in the paper’s free-noise model, Bob’s private-randomness capacity is $\log_2|B|+\max_{\phi_{AA'}}[S(A)_\psi-S(AB)_\psi]$ bits per use. The proof decouples his classical output from Alice and from Eve individually. Taking the joint link as supplied leaves the entropy optimization and the extraction rate intact. Furnishing that link from the reduced channel introduces the extra access cost before extraction.
