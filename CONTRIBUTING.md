# Contributing to BioModel Index

English and Chinese contributions are welcome. For a correction, open an issue with a direct link to the original table or submit a pull request against `main`. Keep each change focused on one source or interface problem. Please omit private results, credentials, raw subject data and material you lack permission to share.

## Update a benchmark

1. Identify the exact release or commit, task, split, scoring protocol and aggregation rule. Check the source terms. Keep a new protocol separate when measurements cannot be directly compared.
2. Add aggregate measurements to `site/data.js` or a short published table in `site/catalog.js`. A rendered row contains the entry name, context string and one finite number for each metric. Use the original precision. Add a separate view for measurements with different units or ranking directions. Do not substitute zero for missing data.
3. Define the field, bilingual title and metric, precision, direction, unit, scope, limitations and source link in `site/catalog.js`. The default direction is higher. Set `lower: true` for error or cost. Keep view keys and existing row identifiers stable when possible because URLs preserve selections by position.
4. Add search terms, task names and a paper link in `site/references.js`. Register a stable, descriptive path in `site/benchmarks.js` for a new leaderboard. Preserve existing paths and link the new page from the README. Distinguish protocol papers from live results. If a report has no associated paper, mark that explicitly and add a documented exception to the source test.
5. Update [the provenance table](docs/SOURCES.md), snapshot totals and relevant tests. Supply a direct row-level check against the source in your pull request. Keep uncertainty estimates tied to their original evaluation.

## Verify a change

Run these checks from the repository root with Node.js 22 or later.

```sh
node scripts/sources.mjs
node tests/data.test.mjs
node scripts/build.mjs --pages
node tests/pages.test.mjs
```

The browser suite is optional for data-only edits. To run it in a development checkout, install the test tools locally. These packages are unnecessary for readers.

```sh
npm install --no-save --package-lock=false playwright@1.56.1 axe-core@4.11.1
npx playwright install chromium
node tests/browser.cjs
node tests/browser.cjs single
```

Check the two languages at 390, 768, 1024, 1280 and 1440 CSS pixels. Try keyboard navigation, a zero-result filter, selection limits, reload and export. Include before and after screenshots for visible changes. Do not commit the generated HTML, browser caches or dependency directories.

## Send a pull request

Fork the repository, create a topic branch, commit your changes and open a pull request. Describe what changed, where the evidence comes from and how you checked it. Maintainers review data and code before merging. Submitting a contribution confirms that you can provide it under the project's [MITNC-1.0 terms](LICENSE), with all applicable third-party notices preserved.

## Website updates

The [project site](https://forxhunter.github.io/biomodel-index/) is published by [GitHub Actions](https://github.com/forxhunter/biomodel-index/actions/workflows/pages.yml) from this repository. A push to `main` that changes the site, build scripts, data checks, license or publishing workflow triggers a deployment. Pull requests do not deploy.

The workflow checks the data, regenerates the source notes and stops if they differ from the committed file. It checks that each page has a unique title, description and canonical address, that its static scores match the interactive data and that the sitemap lists every view. The released offline HTML and the online `index.html` must be byte-for-byte identical. The workflow verifies the deployed homepage against that build. Keep all public content in this project. The personal homepage is managed separately.

After a weekly data update, check the workflow for the pushed commit and the release download. If delivery fails, inspect the failed job before rerunning **Publish BioModel Index** on the current `main`. A retry requires no data edits or new release.
