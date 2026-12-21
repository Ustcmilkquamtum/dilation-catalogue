# Dilation Catalogue

[Browse the catalogue](https://ustcmilkquamtum.github.io/dilation-catalogue/) · [Paper on arXiv](https://arxiv.org/abs/2611.10615) · [Explore 150 papers in eight fields](https://ustcmilkquamtum.github.io/dilation-catalogue/#fields)

## [Quantum switch proofs in Lean 4](https://ustcmilkquamtum.github.io/dilation-catalogue/lean/)

**[All Lean checks passed](https://github.com/Ustcmilkquamtum/QuantumSwitch-Lean/actions/runs/50773462495)** for the [published revision](https://github.com/Ustcmilkquamtum/QuantumSwitch-Lean/tree/fbcf582e7fd7d42f4218821655180ca89b5dd2d9). The following note is from Caisheng Cheng and Chenxu Li.

**Paper and Supplement, arXiv v5.** We verified the original proofs. We guarantee their correctness and take full responsibility for them. The Lean code provides an extra safeguard and lets referees check each result. [Explore 23 results](https://ustcmilkquamtum.github.io/dilation-catalogue/lean/paper/) · [Lean code](https://github.com/Ustcmilkquamtum/QuantumSwitch-Lean/tree/fbcf582e7fd7d42f4218821655180ca89b5dd2d9/Paper)

**AI-generated accuracy note, Draft 3.** We have not yet independently verified the AI-generated derivations. We published Lean code for all 24 results, including the new lower bound, and confirmed that every formal proof passed the checks. [Explore 24 results](https://ustcmilkquamtum.github.io/dilation-catalogue/lean/accuracy/) · [Lean code](https://github.com/Ustcmilkquamtum/QuantumSwitch-Lean/tree/fbcf582e7fd7d42f4218821655180ca89b5dd2d9/Accuracy)

AI produced both Lean formalizations. The [verification guide](https://ustcmilkquamtum.github.io/dilation-catalogue/lean/#checks) explains the checks on the formal proofs. Assessing how faithfully the formal statements capture the manuscripts still requires human review.

## [Accuracy dependence of quantum switch simulation and Stinespring dilation](https://ustcmilkquamtum.github.io/dilation-catalogue/accuracy/)

**Draft 3 · 20 December 2026 · AI-generated research note**

Caisheng Cheng and Chenxu Li directed this research. AI developed the mathematical derivations, wrote the note and performed preliminary checks. Independent verification by the authors is in progress. The note is separate from the paper's Supplemental Material.

Draft 3 determines the joint dependence on dimension and approximation error. The constants below are uniform over $d\ge 2$ and $0<\varepsilon\le 1/4$.

- **Two successive uses of a common random Stinespring dilation** have matching upper and lower bounds of order $d^2/\sqrt{\varepsilon}$ in the draft.
- **The quantum switch** costs $\Theta(d^2/\varepsilon^{1/3})$ queries. A three-batch circuit attains this rate. The [new lower bound](https://ustcmilkquamtum.github.io/dilation-catalogue/lean/accuracy/#a-s5-5) allows arbitrary classical control of the query order.
- **The switch-to-dilation cost ratio** is $\Theta(\varepsilon^{1/6})$ at every dimension. [Read the proof in Lean](https://ustcmilkquamtum.github.io/dilation-catalogue/lean/accuracy/#a-s6-1).

[Read the derivations](https://ustcmilkquamtum.github.io/dilation-catalogue/accuracy/) · [PDF](https://ustcmilkquamtum.github.io/dilation-catalogue/accuracy/draft-3/accuracy-note.pdf) · [Single-file TeX](docs/accuracy/draft-3/accuracy-note.tex) · [Source ZIP](https://ustcmilkquamtum.github.io/dilation-catalogue/accuracy/draft-3/accuracy-source.zip) · [BibTeX](docs/accuracy/draft-3/cite.bib)

## Original proof and required attribution · December 12, 2026

**[Optimal query complexity of quantum switch simulation and sequential Stinespring dilation](https://ustcmilkquamtum.github.io/dilation-catalogue/optimality/)** · Caisheng Cheng

At each fixed error $0 < \varepsilon < 1/2$, both simulating the quantum switch and supplying two sequential uses of the same random Stinespring dilation have optimal worst-case query complexity $\Theta(d^2)$. The linear lower bound first appeared in [v2 on 6 December](https://arxiv.org/abs/2611.10615v2). [Version 3](https://arxiv.org/abs/2611.10615v3) discussed applications.

**Required attribution.** Anyone using or adapting this proof must explicitly credit Caisheng Cheng and cite both [arXiv:2611.10615](https://arxiv.org/abs/2611.10615) and [the research note dated 12 December 2026](https://ustcmilkquamtum.github.io/dilation-catalogue/optimality/).

[Full proof (PDF)](docs/optimality/optimality.pdf) · [LaTeX source](docs/optimality/optimality-source.zip) · [BibTeX](docs/optimality/cite.bib)

This proof was developed in discussions with ChatGPT, which contributed to the derivation, checking and writing of the argument. The paper contains the revised proof in Section S3.D and the dilation result in Section S4.

## Research catalogue

**[Browse the catalogue — 150 papers across 8 fields](https://ustcmilkquamtum.github.io/dilation-catalogue/)**

An ordinary call to a quantum channel returns the system output. Some protocols also need the environment, for instance to choose the next input or to make two alternatives interfere. What would it cost to supply that operation if the experimenter could query only the unknown channel?

Each entry points to the operation in the original paper, explains which query bound applies to supplying it, and follows the argument back to the protocol’s own task. A useful place to start is [Petz recovery](https://ustcmilkquamtum.github.io/dilation-catalogue/papers/gilyen-petz.html). In that example one ordinary query and a reset implement recovery exactly. On the same family of channels, supplying two successive calls to a common dilation takes $\Omega(d^2)$ queries in the worst case at fixed high accuracy.

## A note from the author

I have personally verified only the seven applications discussed in the Letter and its [Supplemental Material](https://ustcmilkquamtum.github.io/dilation-catalogue/v4/2611.10615v4.pdf#page=50). These are marked **Author-confirmed** in the field index. I wrote the other 143 entries with assistance from GPT. They may contain errors. If you spot a mistake, please email me at [ccs112202@mail.ustc.edu.cn](mailto:ccs112202@mail.ustc.edu.cn?subject=Dilation%20Catalogue%20correction) with the entry title and the passage or equation in question.

The entries use [the fixed-accuracy results](docs/v4/2611.10615v4.pdf#page=50). The field index includes 137 examples involving dilations and 13 involving the full switch. Each entry separates the cost of supplying an operation from the cost of the task that uses it.

## Suggest a paper

[Suggest a paper on GitHub](https://github.com/Ustcmilkquamtum/dilation-catalogue/issues/new?template=suggest-a-paper.md). Please include the DOI or arXiv version and the equation, figure or passage that uses the dilation or the quantum switch. A sentence explaining what happens to the environment or control will help locate the relevant step. You can also [send a suggestion by email](mailto:ccs112202@mail.ustc.edu.cn?subject=Paper%20suggestion%20for%20the%20Dilation%20Catalogue).

## Read locally or rebuild

Open `docs/index.html` in a browser to read the catalogue offline. The rendered pages, equation fonts and supplement are included. The source links open the original publications online.

The editable entries are in `content/`. Each entry has a Markdown file and a bibliographic record in `content/papers.json`. To rebuild after editing, install Node.js and PowerShell 7 (available as `pwsh`), then run these commands from the repository root.

```sh
npm install
npm run build
```

The research pages use `templates/index.html` and `templates/accuracy.html`. Their links to PDF pages are set in `content/accuracy-pages.json`. Run `node build-entry.cjs --research-only` to refresh both pages without rebuilding the 150 catalogue entries.

The three static pages in `docs/lean/` are generated in the [Lean project](https://github.com/Ustcmilkquamtum/QuantumSwitch-Lean) from the verified revision. In a clean checkout of that project, use `python3 scripts/reader.py <full-commit-sha> --release --run <successful-run-id>` after confirming that the GitHub Actions run succeeded for that commit. The generator reads the public GitHub run metadata and checks the revision, workflow and result before displaying a success badge. Copy the contents of `.lake/reader/` together to `docs/lean/`. The catalogue build preserves these pages.

The GitHub Pages publishing source is the `/docs` folder on `main`.
