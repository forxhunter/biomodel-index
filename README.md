# BioModel Index

Compare biological AI models on the task you care about and trace each score to its source. The English and Chinese interface runs locally in a browser. No sign-in, API key or model downloads.

[Open BioModel Index](https://forxhunter.github.io/biomodel-index/) · [Download the offline HTML](https://github.com/forxhunter/biomodel-index/releases/latest/download/BioModel-Index.html) · [Check the data sources](docs/SOURCES.md) · [Contribute](CONTRIBUTING.md)

![The protein structure leaderboard with separate results for protein pairs, antibody interfaces and ligand interfaces](docs/overview.png)

## Start with a biological question

- **Which models rank protein mutations well?** Search for “mutation”. Use ProteinGym to compare activity, binding or stability. Filter by model family or compare single and multiple substitutions.
- **What changes when the test split changes?** Search for Kermut and open supervised variant effects. Compare the same method on random, modulo and contiguous splits.
- **Does a model beat a historical structure match?** Search for RNAGym. Read ΔTM alongside TM, separately for monomers and multimer chains.
- **Are tissue features sensitive to collection site?** Open PathoROB to compare robustness across medical centers.
- **How do results change with training labels?** Open DNA and compare full data, 10-shot and 1-shot scores on GENEB.
- **Can the benchmark tell the leaders apart?** Open Ranking reliability. The observed lead and the gap needed to distinguish two leaders share a scale within each evaluation. See the confidence set for the best model separately.

Choose a task by clicking its title or press Ctrl+K or ⌘K. Select two to four entries for a side-by-side comparison. Export CSV includes all measures for the filtered entries, the source URL and the protocol paper when available.

## What the scores mean

The 31 December 2026 v0.2.0 snapshot has 17 views, 326 entries and 1,842 score values across proteins, DNA, RNA, single cells, small molecules and pathology. One model can appear in several views. All scores come from public tables or repository reports. The index preserves the reported test sets, model versions and units. It does not combine them into a single model ranking.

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
node scripts/build.mjs
```

The [change log](CHANGELOG.md) records coverage changes. To recheck every score added in v0.2.0 against pinned GitHub tables, run `python3 scripts/verify_tables.py` with network access. The data tests and HTML build run offline.

## Contribute

[Report a score discrepancy](https://github.com/forxhunter/biomodel-index/issues/new?template=score.md) or [suggest a benchmark](https://github.com/forxhunter/biomodel-index/issues/new?template=benchmark.md). Pull requests for data corrections, translations and accessibility improvements are welcome. See the [contribution guide](CONTRIBUTING.md) and [interface guidelines](docs/DESIGN.md).

中文用户可以直接提交中文 Issue 或 Pull Request。纠正数值时，请附上原始表格、模型版本、评测划分及指标名称，方便复核。

## License

Original code and documentation are source-available under [MITNC-1.0](LICENSE). Section 2 excludes Anthropic, PBC and the other parties defined there. Eligible users may modify and redistribute the work subject to the license, including its notice and downstream requirements. This license differs from standard MIT and falls outside the [Open Source Definition, section 5](https://opensource.org/osd).

The [license text](https://github.com/the-shop/mitnc/blob/main/versions/MITNC-1.0/LICENSE) comes from The Shop. Third-party data, names, publications and fonts remain subject to their own terms. See [source notes](docs/SOURCES.md) and the [Inter notices](site/assets/inter-license.txt).
