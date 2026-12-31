import { writeFileSync } from 'node:fs';
import '../site/data.js';
import '../site/catalog.js';
import '../site/references.js';

const { boards, citations, caiURL } = globalThis.BioModelIndex;
const pages = Object.values(boards);
const total = pages.reduce((sum, b) => sum + b.rows.length, 0);
const scores = pages.reduce((sum, b) => sum + b.rows.length * b.labels.length, 0);
const doc = [
  '# Sources and interpretation',
  '',
  'This snapshot includes ' +
    pages.length +
    ' views, ' +
    total +
    ' candidate entries and ' +
    scores.toLocaleString('en-US') +
    ' numerical scores. A model can occur in multiple views. Counts describe the snapshot only. The interface keeps the original units and ranks entries within their own view.',
  '',
  '| Task | Results | Entries | Measure | Best | Protocol |',
  '| --- | --- | ---: | --- | --- | --- |',
  ...pages.map((b) => {
    const paper = citations[b.source];
    return [
      '| ' + b.title[0],
      '[' + b.source + '](' + b.url + ')',
      b.rows.length,
      b.metric[0] + (b.unit ? ' (' + b.unit.trim() + ')' : ''),
      b.lower ? 'Lowest' : 'Highest',
      paper ? '[' + paper[1] + '](' + paper[2] + ') |' : 'Repository report |',
    ].join(' | ');
  }),
  '',
  '## Reading the rankings',
  '',
  'The value displayed is rounded to the precision specified by each view. Equal displayed values share their best rank, with the next rank skipping tied positions. The chart shows up to six entries at once. Table filters preserve the rank within the whole view. CSV files preserve the stored values. The metric subset only controls what is visible in the chart and table.',
  '',
  'The reliability page reproduces [Cai et al., Extended Data Table 2](' +
    caiURL +
    '). Resolutions, adjacent gaps, and the set of plausible best entries are separate quantities. They should be interpreted within the original experiment, scoring scale and candidate pool. The 96-entry zero-shot analysis and the 97-entry ProteinGym snapshot have different scopes.',
  '',
  '## Scope by view',
  '',
  ...pages.flatMap((b) => ['### ' + b.title[0], '', b.note[0], '']),
  '## Verification notes for v0.2.0',
  '',
  '- [ProteinGym aggregation](https://github.com/OATML-Markslab/ProteinGym/blob/144fe22b07dfaeec2b366f2346203a9838a55b4c/proteingym/performance_DMS_supervised_benchmarks.py#L110-L143) and [217 assay rows](https://github.com/OATML-Markslab/ProteinGym/blob/144fe22b07dfaeec2b366f2346203a9838a55b4c/benchmarks/DMS_supervised/substitutions/Spearman/DMS_substitutions_Spearman_DMS_level.csv) support the supervised view. The 11 entries have complete assay coverage. The repository summary supplies the three splits and the average.',
  '- RNAGym scores follow the [v0.2 branch scoring notes](https://github.com/MarksLab-DasLab/RNAGym/blob/f765f765fb127b877ee88fde45f798792d24c8ed/leaderboard/3d/README.md) and [checkpoint notes](https://github.com/MarksLab-DasLab/RNAGym/blob/f765f765fb127b877ee88fde45f798792d24c8ed/rnagym/s3d/README.md#L44-L50). The cited preprint predates this branch. Monomers retain 8 of 9 entries and multimers retain 5 of 6. Ranking by ΔTM depends on the model-specific reference. Use TM for absolute similarity. The training window warning does not establish that any individual target was memorized.',
  '- PathoROB uses the original 20 of 27 repository rows. The [index implementation](https://github.com/bifold-pathomics/PathoROB/blob/901c0ed3cc11399a455e026bc2208e00799f9c79/pathorob/robustness_index/robustness_index.py#L240-L265) excludes rows marked OOD. Counting the [metadata](https://github.com/bifold-pathomics/PathoROB/tree/901c0ed3cc11399a455e026bc2208e00799f9c79/data/metadata) on that basis gives 112,800 TCGA 2×2 rows across 94 subsets, 20,400 Camelyon rows and 9,000 rows in the reduced Tolkach ESCA file. These count patch records, which may repeat across subsets. They are not independent patient counts.',
  '',
  'The sources provide aggregate scores under their own protocols. No shared hardware or sampling budget was imposed. A reference paper may describe the benchmark without containing the current leaderboard.',
  '',
  '## Reuse and updates',
  '',
  'The linked result tables provide the measurements. The papers describe the protocols. Some tables change over time. Check the upstream source terms before reuse. The project license covers original contributions and does not grant rights to third-party material. [Table notices](../site/assets/table-notices.txt) cover the three v0.2.0 sources. The Inter files retain their [original notices](../site/assets/inter-license.txt).',
  '',
  'This document is generated from the catalog. Run `node scripts/sources.mjs` after changing the data. Record the exact upstream release or commit and the changed counts in [the change log](../CHANGELOG.md).',
];
writeFileSync(new URL('../docs/SOURCES.md', import.meta.url), doc.join('\n') + '\n');
