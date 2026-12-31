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
  '## Reuse and updates',
  '',
  'The linked result tables provide the measurements. The papers describe the protocols. Some tables change over time. Check the upstream source terms before reuse. The project license covers original contributions and does not grant rights to third-party material. The Inter files retain their [original notices](../site/assets/inter-license.txt).',
  '',
  'This document is generated from the catalog. Run `node scripts/sources.mjs` after changing the data. Record the exact upstream release or commit and the changed counts in [the change log](../CHANGELOG.md).',
];
writeFileSync(new URL('../docs/SOURCES.md', import.meta.url), doc.join('\n') + '\n');
