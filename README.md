# BioModel Index · Biological AI Benchmark Leaderboards

[Explore the leaderboards](https://forxhunter.github.io/biomodel-index/) · [Check ranking reliability](https://forxhunter.github.io/biomodel-index/ranking-reliability/) · [Download the offline HTML](https://github.com/forxhunter/biomodel-index/releases/latest/download/BioModel-Index.html) · [Contribute](CONTRIBUTING.md)

**Which biological AI model performs best on your task, and how much does it lead by?** BioModel Index brings published benchmark results for proteins, DNA, RNA, single cells, small molecules and pathology into one searchable site. Compare models on the same metric, see ties and score gaps, and follow the numbers back to the [original results and papers](https://forxhunter.github.io/biomodel-index/sources/).

**17 leaderboards · 326 entries · 1,842 scores** in the 31 December 2026 snapshot. Available in English and Chinese. The interactive HTML also works offline without a sign-in, API key or model download.

[![FoldBench v1 protein structure leaderboard with interface success rates and the lead over second place](docs/overview.png)](https://forxhunter.github.io/biomodel-index/)

## Find a benchmark by task

| Biological question | Leaderboards |
| --- | --- |
| Which model predicts protein complexes or nucleic acid structures? | [FoldBench interfaces](https://forxhunter.github.io/biomodel-index/) · [RNA and DNA monomers](https://forxhunter.github.io/biomodel-index/benchmarks/foldbench-nucleic-acid-structure/) · [BioTender runtime](https://forxhunter.github.io/biomodel-index/benchmarks/biotender-folding-runtime/) |
| How well do protein language models predict mutation effects? | [ProteinGym zero-shot](https://forxhunter.github.io/biomodel-index/benchmarks/proteingym-zero-shot/) · [Supervised splits](https://forxhunter.github.io/biomodel-index/benchmarks/proteingym-supervised/) |
| How do DNA foundation models perform with fewer labels? | [GENEB genome classification](https://forxhunter.github.io/biomodel-index/benchmarks/geneb-genome-classification/) |
| Which models predict RNA structure or mRNA properties? | [RNAGym monomers](https://forxhunter.github.io/biomodel-index/benchmarks/rnagym-monomer/) · [Multimers](https://forxhunter.github.io/biomodel-index/benchmarks/rnagym-multimer/) · [mRNABench](https://forxhunter.github.io/biomodel-index/benchmarks/mrnabench/) |
| How do single-cell RNA denoising methods compare? | [Open Problems error](https://forxhunter.github.io/biomodel-index/benchmarks/single-cell-rna-denoising/) · [Runtime](https://forxhunter.github.io/biomodel-index/benchmarks/single-cell-denoising-runtime/) · [Memory](https://forxhunter.github.io/biomodel-index/benchmarks/single-cell-denoising-memory/) |
| Can a model predict small-molecule absorption and permeability? | [TDC ADMET absorption](https://forxhunter.github.io/biomodel-index/benchmarks/tdc-intestinal-absorption/) · [P-glycoprotein](https://forxhunter.github.io/biomodel-index/benchmarks/tdc-p-glycoprotein/) · [Caco-2](https://forxhunter.github.io/biomodel-index/benchmarks/tdc-caco-2-permeability/) |
| Can pathology models predict gene expression or generalize across hospitals? | [HEST spatial gene expression](https://forxhunter.github.io/biomodel-index/benchmarks/hest-spatial-gene-expression/) · [PathoROB robustness](https://forxhunter.github.io/biomodel-index/benchmarks/pathorob/) |

## Read a leaderboard

On FoldBench v1, AlphaFold 3 scored **72.93%** on protein–protein interfaces. OpenFold 3 Preview scored **69.96%**. The observed lead is **2.97 percentage points**. Select antibody–antigen instead and the second-place model changes to Protenix. The gap describes this test set. Establishing whether it is statistically distinguishable requires a matching uncertainty analysis.

- Select a metric to rank the best results first. Correlations and success rates run high to low. Error, runtime and memory run low to high.
- Compare the top score, lead over the next entry, median and last score. Equal displayed values share a rank. Filtering preserves the full leaderboard as the reference for ranks and gaps.
- Search with Ctrl+K or ⌘K. Compare two to four entries side by side or export a filtered CSV with reported values, ranks, gaps and source links.

## What the scores mean

One model can appear in multiple tasks. The entry count includes these appearances. All scores come from public tables or repository reports. The index preserves the reported test sets, model versions and units. It does not combine them into a single model ranking.

The reliability page summarizes 16 evaluations from [Cai et al., Extended Data Table 2](https://arxiv.org/pdf/2612.40659#page=31). Different candidate sets and scoring procedures can change the result. For example, the ProteinGym leaderboard here has 97 entries, while the zero-shot analysis covers 96. The uncertainty estimates apply to the analysis that produced them.

## Run from source

Open [site/index.html](site/index.html) from a local copy, or serve the static directory.

```sh
git clone https://github.com/forxhunter/biomodel-index.git
cd biomodel-index
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

Open [localhost](http://127.0.0.1:8000/). To run the data checks and build the offline file with Node.js 22 or later, run

```sh
node tests/data.test.mjs
node scripts/build.mjs --pages
node tests/pages.test.mjs
```

The build generates `BioModel-Index.html` and a static site in `_site/`, including the [sitemap](https://forxhunter.github.io/biomodel-index/sitemap.xml). The [change log](CHANGELOG.md) records coverage changes. To recheck every score added in v0.2.0 against pinned GitHub tables, run `python3 scripts/verify_tables.py` with network access. The data tests and HTML build run offline.

## Contribute

[Report a score discrepancy](https://github.com/forxhunter/biomodel-index/issues/new?template=score.md) or [suggest a benchmark](https://github.com/forxhunter/biomodel-index/issues/new?template=benchmark.md). Pull requests for data corrections, translations and accessibility improvements are welcome. See the [contribution guide](CONTRIBUTING.md) and [interface guidelines](docs/DESIGN.md).

中文用户可以直接提交中文 Issue 或 Pull Request。纠正数值时，请附上原始表格、模型版本、评测划分及指标名称，方便复核。

## License

Original code and documentation are source-available under [MITNC-1.0](LICENSE). Section 2 excludes Anthropic, PBC and the other parties defined there. Eligible users may modify and redistribute the work subject to the license, including its notice and downstream requirements. This license differs from standard MIT and falls outside the [Open Source Definition, section 5](https://opensource.org/osd).

The [license text](https://github.com/the-shop/mitnc/blob/main/versions/MITNC-1.0/LICENSE) comes from The Shop. Third-party data, names, publications and fonts remain subject to their own terms. See [source notes](docs/SOURCES.md) and the [Inter notices](site/assets/inter-license.txt).
