# Dilation Catalogue

## New proof · 12 December 2026

**[Optimal query complexity of quantum switch simulation and sequential Stinespring dilation](https://ustcmilkquamtum.github.io/dilation-catalogue/optimality/)** · Caisheng Cheng

At each fixed error $0 < \varepsilon < 1/2$, both simulating the quantum switch and supplying two sequential uses of the same random Stinespring dilation have optimal worst-case query complexity $\Theta(d^2)$. The linear lower bound first appeared in [v2 on 6 December](https://arxiv.org/abs/2611.10615v2). [Version 3](https://arxiv.org/abs/2611.10615v3) discussed applications.

**Required attribution.** Anyone using or adapting this proof must explicitly credit Caisheng Cheng and cite both [arXiv:2611.10615](https://arxiv.org/abs/2611.10615) and [the research note dated 12 December 2026](https://ustcmilkquamtum.github.io/dilation-catalogue/optimality/).

[Full proof (PDF)](docs/optimality/optimality.pdf) · [LaTeX source](docs/optimality/optimality-source.zip) · [BibTeX](docs/optimality/cite.bib)

This proof was developed in discussions with ChatGPT, which contributed to the derivation, checking and writing of the argument. We expect the next arXiv announcement on Monday, 14 December at 8 p.m. US Eastern time, corresponding to Tuesday, 15 December at 2 a.m. in Vienna.

## Research catalogue

**[Browse the catalogue — 50 papers across 8 fields](https://ustcmilkquamtum.github.io/dilation-catalogue/)**

An ordinary call to a quantum channel returns the system output. Some protocols also need the environment, for instance to choose the next input or to make two alternatives interfere. What would it cost to supply that operation if the experimenter could query only the unknown channel?

Each entry points to the operation in the original paper, explains which query bound applies to supplying it, and follows the argument back to the protocol’s own task. A useful place to start is [Petz recovery](https://ustcmilkquamtum.github.io/dilation-catalogue/papers/gilyen-petz.html). For the family of matching channels in that example, a single ordinary query implements recovery, even though supplying the dilation at high accuracy takes many more queries in the worst case.

## A note from the author

I have personally verified only the seven applications discussed in the Letter and its [Supplemental Material](docs/sources/supplement.pdf). These are marked **Author-confirmed** in the field index. I wrote the other 43 entries with assistance from GPT. They may contain errors. If you spot a mistake, please email me at [ccs112202@mail.ustc.edu.cn](mailto:ccs112202@mail.ustc.edu.cn?subject=Dilation%20Catalogue%20correction) with the entry title and the passage or equation in question.

## Suggest a paper

[Suggest a paper on GitHub](https://github.com/Ustcmilkquamtum/dilation-catalogue/issues/new?template=suggest-a-paper.md). Please include the DOI or arXiv version and the equation, figure or passage that uses the dilation or the quantum switch. A sentence explaining what happens to the environment or control will help locate the relevant step. You can also [send a suggestion by email](mailto:ccs112202@mail.ustc.edu.cn?subject=Paper%20suggestion%20for%20the%20Dilation%20Catalogue).

## Read locally or rebuild

Open `docs/index.html` in a browser to read the catalogue offline. The rendered pages, equation fonts and supplement are included. The source links open the original publications online.

The editable entries are in `content/`. Each entry has a Markdown file and a bibliographic record in `content/papers.json`. To rebuild after editing, install Node.js and PowerShell 7 (available as `pwsh`), then run these commands from the repository root:

```sh
npm install
npm run build
```

The GitHub Pages publishing source is the `/docs` folder on `main`.
