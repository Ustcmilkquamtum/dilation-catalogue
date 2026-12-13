# Dilation Catalogue

## Version 4 submitted to arXiv · December 12, 2026

**[Read the submitted manuscript (PDF, 55 pages)](https://ustcmilkquamtum.github.io/dilation-catalogue/v4/2611.10615v4.pdf)** · [LaTeX source (ZIP)](https://ustcmilkquamtum.github.io/dilation-catalogue/v4/2611.10615v4-source.zip) · [arXiv record](https://arxiv.org/abs/2611.10615) · [Browse the catalogue](https://ustcmilkquamtum.github.io/dilation-catalogue/#fields)

**Simulating the quantum switch and Stinespring dilation with quantum circuits is too inefficient to be possible**  
Caisheng Cheng · arXiv:2611.10615v4

> **Submitted to arXiv on Saturday, December 12, 2026** at **11:36 in Vienna (CET)** · 05:36 US Eastern (EST) · 10:36 UTC.  
> **Expected on arXiv on Tuesday, December 15, 2026** at 02:00 in Vienna (01:00 UTC), corresponding to Monday, December 14 at 20:00 US Eastern (EST). The full submitted paper is available here now.

### What v4 settles

We believe this is the **first work to settle the optimal query complexity of approximation for both tasks**. For every fixed $0 < \varepsilon < 1/2$, the optimal worst-case cost is $\Theta(d^2)$ ordinary channel queries in each case, where $d$ is the system dimension.

- **Quantum switch.** A single circuit must reproduce the switch for every pair of unknown channels. [Theorem 2](https://ustcmilkquamtum.github.io/dilation-catalogue/v4/2611.10615v4.pdf#page=4) gives the optimal total number of queries to the pair.
- **Stinespring dilation.** The circuit must supply two successive uses of the same random dilation of an unknown channel. The second input may depend on the first output, including its environment. [Corollary S4.1](https://ustcmilkquamtum.github.io/dilation-catalogue/v4/2611.10615v4.pdf#page=51) gives the matching bounds for this joint task.

[Version 3](https://arxiv.org/abs/2611.10615v3) left a gap between a linear lower bound and a quadratic upper bound. Version 4 closes it with a [quadratic lower bound](https://ustcmilkquamtum.github.io/dilation-catalogue/v4/2611.10615v4.pdf#page=35).

Earlier versions also proved that no finite number of ordinary queries suffices for exact universal simulation of either task. The [applications in five fields](https://ustcmilkquamtum.github.io/dilation-catalogue/v4/2611.10615v4.pdf#page=50) trace the cost of supplying dilation access in quantum learning, quantum algorithms and error correction, quantum thermodynamics, quantum Shannon theory, and quantum cryptography. We believe that coherent control of channel order and direct access to the channel environment are **two manifestations of a new form of quantum advantage**.

## Original proof and required attribution · December 12, 2026

**[Optimal query complexity of quantum switch simulation and sequential Stinespring dilation](https://ustcmilkquamtum.github.io/dilation-catalogue/optimality/)** · Caisheng Cheng

At each fixed error $0 < \varepsilon < 1/2$, both simulating the quantum switch and supplying two sequential uses of the same random Stinespring dilation have optimal worst-case query complexity $\Theta(d^2)$. The linear lower bound first appeared in [v2 on 6 December](https://arxiv.org/abs/2611.10615v2). [Version 3](https://arxiv.org/abs/2611.10615v3) discussed applications.

**Required attribution.** Anyone using or adapting this proof must explicitly credit Caisheng Cheng and cite both [arXiv:2611.10615](https://arxiv.org/abs/2611.10615) and [the research note dated 12 December 2026](https://ustcmilkquamtum.github.io/dilation-catalogue/optimality/).

[Full proof (PDF)](docs/optimality/optimality.pdf) · [LaTeX source](docs/optimality/optimality-source.zip) · [BibTeX](docs/optimality/cite.bib)

This proof was developed in discussions with ChatGPT, which contributed to the derivation, checking and writing of the argument. The submitted v4 manuscript contains the revised proof in Section S3.D and the dilation result in Section S4.

## Research catalogue

**[Browse the catalogue — 150 papers across 8 fields](https://ustcmilkquamtum.github.io/dilation-catalogue/)**

An ordinary call to a quantum channel returns the system output. Some protocols also need the environment, for instance to choose the next input or to make two alternatives interfere. What would it cost to supply that operation if the experimenter could query only the unknown channel?

Each entry points to the operation in the original paper, explains which query bound applies to supplying it, and follows the argument back to the protocol’s own task. A useful place to start is [Petz recovery](https://ustcmilkquamtum.github.io/dilation-catalogue/papers/gilyen-petz.html). In that example one ordinary query and a reset implement recovery exactly. On the same family of channels, supplying two successive calls to a common dilation takes $\Omega(d^2)$ queries in the worst case at fixed high accuracy.

## A note from the author

I have personally verified only the seven applications discussed in the Letter and its [Supplemental Material](https://ustcmilkquamtum.github.io/dilation-catalogue/v4/2611.10615v4.pdf#page=50). These are marked **Author-confirmed** in the field index. I wrote the other 143 entries with assistance from GPT. They may contain errors. If you spot a mistake, please email me at [ccs112202@mail.ustc.edu.cn](mailto:ccs112202@mail.ustc.edu.cn?subject=Dilation%20Catalogue%20correction) with the entry title and the passage or equation in question.

The entries use [the v4 results](docs/v4/2611.10615v4.pdf#page=50). The field index includes 137 examples involving dilations and 13 involving the full switch. Each entry separates the cost of supplying an operation from the cost of the task that uses it.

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
