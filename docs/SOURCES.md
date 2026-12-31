# Sources and interpretation

This snapshot includes 13 views, 282 candidate entries and 1,692 numerical scores. A model can occur in multiple views. Counts describe the snapshot only. The interface keeps the original units and ranks entries within their own view.

| Task | Results | Entries | Measure | Best | Protocol |
| --- | --- | ---: | --- | --- | --- |
| Protein structure prediction | [FoldBench v1](https://github.com/BEAM-Labs/FoldBench#-leaderboard) | 6 | Interface success rate (%) | Highest | [Nature Communications · 2025](https://doi.org/10.1038/s41467-025-67127-3) |
| Variant effects | [ProteinGym](https://github.com/OATML-Markslab/ProteinGym/blob/144fe22b07dfaeec2b366f2346203a9838a55b4c/benchmarks/DMS_zero_shot/substitutions/Spearman/Summary_performance_DMS_substitutions_Spearman.csv) | 97 | Spearman correlation | Highest | [NeurIPS · 2023](https://papers.nips.cc/paper/2023/file/cac723e5ff29f65e3fcbb0739ae91bee-Paper-Datasets_and_Benchmarks.pdf) |
| Nucleic acid monomers | [FoldBench v1](https://github.com/BEAM-Labs/FoldBench#-leaderboard) | 6 | lDDT score | Highest | [Nature Communications · 2025](https://doi.org/10.1038/s41467-025-67127-3) |
| Folding runtime | [BioTender](https://github.com/BioTender-max/protein-folding-benchmark) | 4 | Mean time per target (s) | Lowest | Repository report |
| Genome classification | [GENEB](https://huggingface.co/spaces/darlednik/geneb-leaderboard/blob/3989f46a392e2a935c12ccaf9fbc4ba62bfa7ad9/leaderboard.json) | 40 | Macro MCC | Highest | [ICML · 2026](https://proceedings.mlr.press/v306/ledneva26b.html) |
| mRNA representation | [mRNABench](https://taykhoomdalal.github.io/mRNABench/) | 10 | Mean z-score | Highest | [bioRxiv · 2025](https://doi.org/10.1101/2025.07.05.662870) |
| RNA denoising | [Open Problems](https://github.com/openproblems-bio/website/blob/76ce7f288da591b1b19c32cbfe8ce50bc3706ece/results/denoising/data/results.json) | 11 | Mean squared error | Lowest | [Nature Biotechnology](https://doi.org/10.1038/s41587-025-02694-w) |
| Denoising runtime | [Open Problems](https://github.com/openproblems-bio/website/blob/76ce7f288da591b1b19c32cbfe8ce50bc3706ece/results/denoising/data/results.json) | 11 | Recorded duration (s) | Lowest | [Nature Biotechnology](https://doi.org/10.1038/s41587-025-02694-w) |
| Denoising memory | [Open Problems](https://github.com/openproblems-bio/website/blob/76ce7f288da591b1b19c32cbfe8ce50bc3706ece/results/denoising/data/results.json) | 11 | Peak memory (MB) | Lowest | [Nature Biotechnology](https://doi.org/10.1038/s41587-025-02694-w) |
| Intestinal absorption | [TDC ADMET](https://tdcommons.ai/benchmark/admet_group/02hia/) | 20 | AUROC | Highest | [Huang et al. · 2021](https://arxiv.org/abs/2102.09548) |
| P-glycoprotein | [TDC ADMET](https://tdcommons.ai/benchmark/admet_group/03pgp/) | 16 | AUROC | Highest | [Huang et al. · 2021](https://arxiv.org/abs/2102.09548) |
| Caco-2 permeability | [TDC ADMET](https://tdcommons.ai/benchmark/admet_group/01caco2/) | 24 | Mean absolute error | Lowest | [Huang et al. · 2021](https://arxiv.org/abs/2102.09548) |
| Spatial gene expression | [HEST-Benchmark](https://github.com/mahmoodlab/HEST#hest-benchmark) | 26 | Pearson correlation | Highest | [NeurIPS · 2024](https://arxiv.org/abs/2406.16192) |

## Reading the rankings

The value displayed is rounded to the precision specified by each view. Equal displayed values share their best rank, with the next rank skipping tied positions. The chart shows up to six entries at once. Table filters preserve the rank within the whole view. CSV files preserve the stored values. The metric subset only controls what is visible in the chart and table.

The reliability page reproduces [Cai et al., Extended Data Table 2](https://arxiv.org/pdf/2612.40659#page=31). Resolutions, adjacent gaps, and the set of plausible best entries are separate quantities. They should be interpreted within the original experiment, scoring scale and candidate pool. The 96-entry zero-shot analysis and the 97-entry ProteinGym snapshot have different scopes.

## Scope by view

### Protein structure prediction

The original v1 table reports 279 protein pairs, 172 antibody interfaces, 558 ligand interfaces, 70 RNA interfaces and 330 DNA interfaces. A higher percentage means more successful predictions within that task. Protein and nucleic acid interfaces use a DockQ threshold of 0.23. Ligands use a separate RMSD and lDDT-PLI criterion. Each model has its own input pipeline. The table does not compare current releases or a fixed GPU budget.

### Variant effects

The official summary covers 97 entries in this snapshot. Average is the reported aggregate. Mutation depth counts substitutions per variant. It does not isolate epistasis. Rounded scores may tie. The separate reliability study used 96 entrants and a different analysis, so its uncertainty estimates cannot be transferred to each row here.

### Nucleic acid monomers

Local distance difference test scores for nucleic acid monomers in the full v1 set. Small target counts limit precision. These values are on a different scale from interface success rates.

### Folding runtime

Published mean seconds in BioTender’s four-model evaluation. The fraction under each model shows successful runs, not a structural quality threshold. Failures and varying targets limit the comparison. The source does not give a matched 800-residue B200 price or VRAM profile.

### Genome classification

Official entries only. The source macro Matthews correlation coefficient gives equal weight to categories. Each column uses a different amount of labeled data with frozen embeddings. Model sizes follow the registry in millions of parameters.

### mRNA representation

The ten entries from the published summary, selected by overall mean standardized score with default splits and ten seeds. Rankings on individual metrics are within this subset. The authors flag validation-based selection of the Orthrus variant.

### RNA denoising

Open Problems denoising records, excluding the two reference controls. TMS lung denotes the random lung subset of Tabula Muris Senis. Time and memory come from job resource logs, including overhead. Peak memory is not GPU VRAM. Compare within each dataset.

### Denoising runtime

Open Problems denoising records, excluding the two reference controls. TMS lung denotes the random lung subset of Tabula Muris Senis. Time and memory come from job resource logs, including overhead. Peak memory is not GPU VRAM. Compare within each dataset.

### Denoising memory

Open Problems denoising records, excluding the two reference controls. TMS lung denotes the random lung subset of Tabula Muris Senis. Time and memory come from job resource logs, including overhead. Peak memory is not GPU VRAM. Compare within each dataset.

### Intestinal absorption

Official scaffold split. The number below each model reproduces the reported ± term. It is not a confidence interval for the difference between two models. The endpoints use different units, so each has its own leaderboard.

### P-glycoprotein

Official scaffold split. The number below each model reproduces the reported ± term. It is not a confidence interval for the difference between two models. The endpoints use different units, so each has its own leaderboard.

### Caco-2 permeability

Official scaffold split. The number below each model reproduces the reported ± term. It is not a confidence interval for the difference between two models. The endpoints use different units, so each has its own leaderboard.

### Spatial gene expression

Expression prediction from tissue image features. Reported correlations use 256 principal components and a ridge readout. The table includes 26 entries with the ResNet50 reference. The overall column is the published average.

## Reuse and updates

The linked result tables provide the measurements. The papers describe the protocols. Some tables change over time. Check the upstream source terms before reuse. The project license covers original contributions and does not grant rights to third-party material. The Inter files retain their [original notices](../site/assets/inter-license.txt).

This document is generated from the catalog. Run `node scripts/sources.mjs` after changing the data. Record the exact upstream release or commit and the changed counts in [the change log](../CHANGELOG.md).
