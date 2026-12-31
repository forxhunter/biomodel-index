# Sources and interpretation

This snapshot includes 17 views, 326 candidate entries and 1,842 numerical scores. A model can occur in multiple views. Counts describe the snapshot only. The interface keeps the original units and ranks entries within their own view.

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
| Supervised variant effects | [ProteinGym](https://github.com/OATML-Markslab/ProteinGym/blob/144fe22b07dfaeec2b366f2346203a9838a55b4c/benchmarks/DMS_supervised/substitutions/Spearman/Summary_performance_DMS_substitutions_Spearman.csv) | 11 | Spearman correlation | Highest | [NeurIPS · 2023](https://papers.nips.cc/paper/2023/file/cac723e5ff29f65e3fcbb0739ae91bee-Paper-Datasets_and_Benchmarks.pdf) |
| RNA monomer structure | [RNAGym v0.2](https://github.com/MarksLab-DasLab/RNAGym/blob/f765f765fb127b877ee88fde45f798792d24c8ed/leaderboard/3d/leaderboard.csv) | 8 | RNA fold similarity | Highest | [bioRxiv · 2025](https://doi.org/10.1101/2025.06.16.660049) |
| RNA multimer structure | [RNAGym v0.2](https://github.com/MarksLab-DasLab/RNAGym/blob/f765f765fb127b877ee88fde45f798792d24c8ed/leaderboard/3d/leaderboard.csv) | 5 | RNA fold similarity | Highest | [bioRxiv · 2025](https://doi.org/10.1101/2025.06.16.660049) |
| Robustness across medical centers | [PathoROB](https://github.com/bifold-pathomics/PathoROB/blob/901c0ed3cc11399a455e026bc2208e00799f9c79/README.md#leaderboard-robustness-index) | 20 | Robustness index | Highest | [Nature Communications · 2026](https://doi.org/10.1038/s41467-026-73923-2) |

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

### Supervised variant effects

Each model uses labeled variants. Five-fold validation holds out random variants, positions grouped by index modulo five, or contiguous position blocks. Within a split the source averages assays by protein and function, then proteins within each function and finally functions equally. The reported overall score averages the three split schemes before rounding. Compare models within one column. Zero-shot predictions use a different protocol.

### RNA monomer structure

Monomers use the best experimental match for each sequence. RNA3DB 2026-01-05 targets released after 12 January 2023. TM measures fold similarity. ΔTM subtracts the similarity of the closest PDB match available before each model’s cutoff. Negative values fall below that reference. Scores average within 50% identity clusters, then across clusters. The ratio below each model shows completed predictions. Failures count as zero under the source protocol. The v0.2 branch flags 128 targets within the Boltz-2 training window, so that entry is excluded. Model inputs and compute vary.

### RNA multimer structure

Each chain in a multimer is evaluated separately. RNA3DB 2026-01-05 targets released after 12 January 2023. TM measures fold similarity. ΔTM subtracts the similarity of the closest PDB match available before each model’s cutoff. Negative values fall below that reference. Scores average within 50% identity clusters, then across clusters. The ratio below each model shows completed predictions. Failures count as zero under the source protocol. The v0.2 branch flags 128 targets within the Boltz-2 training window, so that entry is excluded. Model inputs and compute vary.

### Robustness across medical centers

Higher values indicate that tissue class is more prominent than medical center in the representation. The index measures representation robustness. It does not measure diagnostic accuracy. The average covers TCGA 2×2, Camelyon and Tolkach ESCA. Only the 20 models evaluated in the original study are ranked here. Seven independently evaluated or externally reported entries are excluded. Ranks are recomputed within this subset.

## Verification notes for v0.2.0

- [ProteinGym aggregation](https://github.com/OATML-Markslab/ProteinGym/blob/144fe22b07dfaeec2b366f2346203a9838a55b4c/proteingym/performance_DMS_supervised_benchmarks.py#L110-L143) and [217 assay rows](https://github.com/OATML-Markslab/ProteinGym/blob/144fe22b07dfaeec2b366f2346203a9838a55b4c/benchmarks/DMS_supervised/substitutions/Spearman/DMS_substitutions_Spearman_DMS_level.csv) support the supervised view. The 11 entries have complete assay coverage. The repository summary supplies the three splits and the average.
- RNAGym scores follow the [v0.2 branch scoring notes](https://github.com/MarksLab-DasLab/RNAGym/blob/f765f765fb127b877ee88fde45f798792d24c8ed/leaderboard/3d/README.md) and [checkpoint notes](https://github.com/MarksLab-DasLab/RNAGym/blob/f765f765fb127b877ee88fde45f798792d24c8ed/rnagym/s3d/README.md#L44-L50). The cited preprint predates this branch. Monomers retain 8 of 9 entries and multimers retain 5 of 6. Ranking by ΔTM depends on the model-specific reference. Use TM for absolute similarity. The training window warning does not establish that any individual target was memorized.
- PathoROB uses the original 20 of 27 repository rows. The [index implementation](https://github.com/bifold-pathomics/PathoROB/blob/901c0ed3cc11399a455e026bc2208e00799f9c79/pathorob/robustness_index/robustness_index.py#L240-L265) excludes rows marked OOD. Counting the [metadata](https://github.com/bifold-pathomics/PathoROB/tree/901c0ed3cc11399a455e026bc2208e00799f9c79/data/metadata) on that basis gives 112,800 TCGA 2×2 rows across 94 subsets, 20,400 Camelyon rows and 9,000 rows in the reduced Tolkach ESCA file. These count patch records, which may repeat across subsets. They are not independent patient counts.

The sources provide aggregate scores under their own protocols. No shared hardware or sampling budget was imposed. A reference paper may describe the benchmark without containing the current leaderboard.

## Reuse and updates

The linked result tables provide the measurements. The papers describe the protocols. Some tables change over time. Check the upstream source terms before reuse. The project license covers original contributions and does not grant rights to third-party material. [Table notices](../site/assets/table-notices.txt) cover the three v0.2.0 sources. The Inter files retain their [original notices](../site/assets/inter-license.txt).

This document is generated from the catalog. Run `node scripts/sources.mjs` after changing the data. Record the exact upstream release or commit and the changed counts in [the change log](../CHANGELOG.md).
