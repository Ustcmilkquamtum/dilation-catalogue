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

Bob alone receives $B$ in the cryptographic task. Consider the cost to a simulator of furnishing the whole link, including Eve’s port, for two sequential calls from ordinary queries to unknown $\mathcal N$. A user with both joint outputs can make the intervening call and exchange the two environments in the switch circuit. Exact deterministic universal supply is therefore impossible with finitely many queries. For fixed high joint accuracy the worst-case supply cost is $\Omega(d)$ on the subfamily $\dim A'=\dim B=d=2^n$.

[Supplement, Sec. S4, Eqs. (114)–(115)](../sources/supplement.pdf#page=31)

## Consequence for the protocol

For independent channel uses in the paper’s free-noise model, Bob’s private-randomness capacity is $\log_2|B|+\max_{\phi_{AA'}}[S(A)_\psi-S(AB)_\psi]$ bits per use. The proof decouples his classical output from Alice and from Eve individually. Taking the joint link as supplied leaves the entropy optimization and the extraction rate intact. Furnishing that link from the reduced channel introduces the extra access cost before extraction.
