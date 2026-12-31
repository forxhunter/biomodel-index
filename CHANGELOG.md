# Changes

## 0.3.0 · 2026-12-31

Every leaderboard now shows the best score, lead over the next entry, median, last score and each entry’s gap to the leader. Selecting a metric always ranks the best results first. Error, time and memory favor lower values. Gaps use displayed scores, with percentage-point units for percentages. CSV exports include rank, ranking metric and gap.

Each leaderboard, the reliability analysis and the source directory have stable public URLs and readable HTML tables or references without JavaScript. Existing hash links continue to open the corresponding views. The [sitemap](https://forxhunter.github.io/biomodel-index/sitemap.xml) is generated with every build. This release retains the v0.2.0 data and protocols.

## 0.2.0 · 2026-12-31

The index now includes 17 views, 326 entries and 1,842 scores. This backfill adds 44 entries and 150 values from existing sources. No previously published score changed.

| New view | Entries | Scores | Scope |
| --- | ---: | ---: | --- |
| ProteinGym supervised variant effects | 11 | 44 | 217 assays, three five-fold schemes and their average |
| RNAGym v0.2 RNA monomers | 8 | 16 | 967 targets, 175 clusters |
| RNAGym v0.2 RNA multimer chains | 5 | 10 | 455 chains, 190 clusters |
| PathoROB center robustness | 20 | 80 | Original study across three cohorts |

The RNAGym views exclude one model with a later training cutoff. PathoROB excludes seven entries evaluated separately or reported externally. See the [versioned evidence and interpretation notes](docs/SOURCES.md#verification-notes-for-v020). Signed mini-charts now mark zero. Table notices are included in the offline HTML.

## 0.1.0 · 2026-12-31

Initial snapshot with 13 task views in six fields. The 282 entries contain 1,692 scores. [Source tables and protocols](docs/SOURCES.md) are linked per view. The reliability page covers 16 separate evaluations. Where an upstream URL is mutable, the values in this release provide the dated snapshot.

The static English and Chinese interface supports search, sorting, metric selection, a two-to-four entry comparison, CSV export and offline use.
