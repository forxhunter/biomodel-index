// Static public pages use the same snapshot, rank function and summary as the browser.
import '../site/data.js';
import '../site/catalog.js';
import '../site/references.js';
import '../site/benchmarks.js';

const {
  base,
  paths,
  boards,
  ranking,
  summary,
  catalogLinks,
  escapeHTML: esc,
  citations,
  resolution,
  caiURL,
} = globalThis.BioModelIndex;
export const url = (id) => new URL(paths[id], base).href;
const mainTitle = 'Biological AI Benchmark Leaderboards | BioModel Index';
const mainDescription =
  'Compare biological AI models on protein, DNA, RNA, single-cell, drug discovery and pathology benchmarks. Check model rankings, score gaps and original papers.';
const topics = {
  gym: 'Zero-shot protein variant effects',
  gymcv: 'Supervised protein variant effects',
  hest: 'Spatial gene expression from histology',
  pathorob: 'Digital pathology model robustness',
  cellmse: 'Single-cell RNA denoising',
  celltime: 'Single-cell denoising runtime',
  cellram: 'Single-cell denoising memory',
  geneb: 'DNA foundation model rankings',
};
function metadata(id) {
  if (id === 'fold') return [mainTitle, mainDescription];
  if (id === 'reliability')
    return [
      'How reliable are biological AI rankings? | BioModel Index',
      'Compare observed leads, minimum distinguishable gaps and confidence sets across 16 biological AI evaluations reported by Cai et al.',
    ];
  if (id === 'sources')
    return [
      'Biological AI benchmark sources and methods | BioModel Index',
      'Find original score tables and protocol papers for FoldBench, ProteinGym, GENEB, RNAGym, PathoROB and other biological AI benchmarks.',
    ];
  const b = boards[id];
  const name = topics[id] || b.title[0];
  return [
    `${b.source} · ${name} | BioModel Index`,
    `Compare ${b.rows.length} entries on ${b.source} for ${b.title[0].toLowerCase()}. ${b.metric[0]} (${b.lower ? 'lower' : 'higher'} is better). See score gaps and the original results.`,
  ];
}

function head(id) {
  const [title, description] = metadata(id);
  const b = boards[id];
  const page = {
    '@context': 'https://schema.org',
    '@type': id === 'fold' ? 'CollectionPage' : 'WebPage',
    name: title,
    url: url(id),
    description,
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', name: 'BioModel Index', url: base },
  };
  if (id === 'fold') {
    page.mainEntity = {
      '@type': 'ItemList',
      name: 'Biological AI benchmark leaderboards',
      itemListElement: Object.entries(boards).map(([k, item], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.source + ' · ' + item.title[0],
        url: url(k),
      })),
    };
  }
  if (b) page.citation = [b.url, citations[b.source]?.[2]].filter(Boolean);
  if (id === 'reliability') page.citation = caiURL;
  const preview = base + 'overview.png';
  const alt = 'BioModel Index showing protein structure prediction results from FoldBench';
  return `<title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${url(id)}" />
    <meta name="robots" content="max-image-preview:large" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="BioModel Index" />
    <meta property="og:url" content="${url(id)}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:image" content="${preview}" />
    <meta property="og:image:alt" content="${alt}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${preview}" />
    <meta name="twitter:image:alt" content="${alt}" />
    <script type="application/ld+json">${JSON.stringify(page).replaceAll('<', '\\u003c')}</script>`;
}
const anchor = (u, t) => `<a href="${esc(u)}">${esc(t)}</a>`;
const table = (name, headers, rows) =>
  `<div class="tablebox" tabindex="0" role="region" aria-label="${esc(name)}"><table><thead><tr>${headers.map((x) => '<th scope="col">' + esc(x) + '</th>').join('')}</tr></thead><tbody>${rows.map((row) => '<tr>' + row.map((x) => '<td>' + esc(x) + '</td>').join('') + '</tr>').join('')}</tbody></table></div>`;
function boardContent(id) {
  const b = boards[id],
    r = ranking(b, 0),
    ref = citations[b.source];
  const labels = b.labels.map((x) => (Array.isArray(x) ? x[0] : x));
  const rows = r.order.map((i) => [
    r.ranks[i],
    b.rows[i][0],
    ...b.rows[i].slice(2).map((v) => r.score(v)),
    r.gap(r.gaps[i]),
  ]);
  return `<h2>${esc(b.source)} · ${esc(b.title[0])}</h2>
    <p>${esc(b.metric[0])}. ${b.lower ? 'Lower' : 'Higher'} is better. Ranked by ${esc(labels[0])}. ${esc(b.meta[0])}.</p>
    ${summary(b, 0, r)}
    ${table('Model rankings', ['Rank', 'Model', ...labels, 'Gap to best (' + labels[0] + ')'], rows)}
    <p>${esc(b.note[0])}</p>
    <p>${anchor(b.url, b.source + ' results')} ${ref ? ' · ' + anchor(ref[2], ref[0]) : ''}</p>`;
}
function content(id) {
  if (id === 'sources')
    return (
      '<p>Scores come from public tables. Only compare results measured on the same task and protocol.</p>' +
      Object.values(boards)
        .map((b) => {
          const ref = citations[b.source];
          return `<h2>${esc(b.source)} · ${esc(b.title[0])}</h2><p>${anchor(b.url, 'Original results')} · ${ref ? anchor(ref[2], ref[0]) : 'Repository report'}</p>`;
        })
        .join('') +
      `<p>${anchor(caiURL, 'Cai et al., Extended Data Table 2')}</p>`
    );
  if (id === 'reliability')
    return `<p>${resolution.filter((x) => x[6] > 1).length} of ${resolution.length} evaluations left more than one candidate for first place. The best set is the 95% confidence set for the best model.</p>
  ${table(
    'Ranking reliability',
    ['Evaluation', 'Scale', 'Observed lead', 'Required gap', 'Best set size'],
    resolution.map(([name, scale, , lead, gap, , n, total]) => [
      name,
      scale,
      lead,
      gap,
      n + ' / ' + total,
    ]),
  )}
  <p>${anchor(caiURL, 'Cai et al., Extended Data Table 2')}</p>`;
  return boardContent(id);
}
export function renderPage(template, id) {
  const heading =
    id === 'fold'
      ? 'Biological AI Benchmarks'
      : id === 'reliability'
        ? 'Ranking reliability'
        : id === 'sources'
          ? 'Sources and methods'
          : topics[id] || boards[id].title[0];
  const nav = `<div class="wrap linkrow">${anchor(base, 'BioModel Index')}${anchor(url('reliability'), 'Ranking reliability')}${anchor(url('sources'), 'Sources')}</div>`;
  // Existing content stays readable if JavaScript is unavailable.
  return template
    .replace('<html lang="en">', `<html lang="en" data-page="${id}">`)
    .replace(/<title>[\s\S]*?<link rel="icon"/, () => head(id) + '\n    <link rel="icon"')
    .replace(/<noscript[\s\S]*?<\/noscript\s*>/, '')
    .replace('<header id="header"></header>', () => `<header id="header">${nav}</header>`)
    .replace(
      '<footer id="foot" class="wrap"></footer>',
      () =>
        `<footer id="foot" class="wrap">${anchor(base + 'sitemap.xml', 'Sitemap')}${anchor('https://github.com/forxhunter/biomodel-index', 'GitHub')}</footer>`,
    )
    .replace(
      'class="wrap"></main>',
      () =>
        `class="wrap"><div class="static-view"><div class="hero"><h1>${esc(heading)}</h1></div>${content(id)}${catalogLinks(url)}</div></main>`,
    );
}
export const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(paths)
  .map((id) => `  <url><loc>${url(id)}</loc></url>`)
  .join('\n')}
</urlset>
`;
