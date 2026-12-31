// Shared by the interactive view and the static HTML build.
(() => {
  const { boards, domains } = globalThis.BioModelIndex;
  const base = 'https://forxhunter.github.io/biomodel-index/';
  // Keep these public URLs stable when titles or source versions change.
  const paths = {
    fold: '',
    gym: 'benchmarks/proteingym-zero-shot/',
    gymcv: 'benchmarks/proteingym-supervised/',
    monomer: 'benchmarks/foldbench-nucleic-acid-structure/',
    runtime: 'benchmarks/biotender-folding-runtime/',
    geneb: 'benchmarks/geneb-genome-classification/',
    mrna: 'benchmarks/mrnabench/',
    rnamono: 'benchmarks/rnagym-monomer/',
    rnamulti: 'benchmarks/rnagym-multimer/',
    cellmse: 'benchmarks/single-cell-rna-denoising/',
    celltime: 'benchmarks/single-cell-denoising-runtime/',
    cellram: 'benchmarks/single-cell-denoising-memory/',
    hia: 'benchmarks/tdc-intestinal-absorption/',
    pgp: 'benchmarks/tdc-p-glycoprotein/',
    caco: 'benchmarks/tdc-caco-2-permeability/',
    hest: 'benchmarks/hest-spatial-gene-expression/',
    pathorob: 'benchmarks/pathorob/',
    reliability: 'ranking-reliability/',
    sources: 'sources/',
  };
  const escapeHTML = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (a) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[a],
    );
  function ranking(b, k) {
    // Compare integer ticks at the precision shown on screen. Subtraction of
    // unrounded scores can create nonzero gaps between displayed ties.
    const formatter = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: b.digits,
      maximumFractionDigits: b.digits,
    });
    const factor = 10 ** b.digits;
    const ticks = b.rows.map((r) => Number(formatter.format(r[k + 2]).replace(/[.,]/g, '')) || 0);
    const order = ticks.map((_, i) => i).sort((a, c) => (ticks[c] - ticks[a]) * (b.lower ? -1 : 1));
    const ranks = [];
    order.forEach((i, j) => {
      ranks[i] = j && ticks[i] === ticks[order[j - 1]] ? ranks[order[j - 1]] : j + 1;
    });
    const n = order.length,
      top = ticks[order[0]],
      mid = Math.floor(n / 2);
    const median = (ticks[order[mid]] + ticks[order[n - 1 - mid]]) / (2 * factor);
    const values = ticks.map((v) => v / factor);
    const gaps = ticks.map((v) => Math.abs(v - top) / factor);
    const leaders = order.filter((i) => ranks[i] === 1);
    const score = (v, unit = true) => formatter.format(v) + (unit ? b.unit || '' : '');
    const gap = (v, zh = false) =>
      formatter.format(v) + (b.unit === '%' ? (zh ? ' 个百分点' : ' pp') : b.unit || '');
    return { order, ranks, values, gaps, leaders, median, score, gap };
  }

  function summary(b, k, r, zh = false) {
    const L = (en, cn) => (zh ? cn : en);
    const n = r.order.length,
      first = r.order[0],
      last = r.order[n - 1],
      ties = r.leaders.length;
    const leader =
      ties === 1 ? escapeHTML(b.rows[first][0]) : L(ties + ' tied for first', ties + ' 个并列第一');
    const term = (label, value, cls = '') =>
      `<div class="${cls}"><dt>${label}</dt><dd>${value}</dd></div>`;
    return `<dl class="score-summary" aria-label="${L('Full leaderboard statistics', '完整榜单统计')}">
    ${term(escapeHTML(Array.isArray(b.labels[k]) ? b.labels[k][+zh] : b.labels[k]), L(n + ' entries', n + ' 个条目'), 'scope')}
    ${term(L('Best score', '榜首'), leader + ' <strong>' + r.score(r.values[first]) + '</strong>', 'winner')}
    ${term(L('Lead vs. #2', '前两名差距'), n > 1 ? r.gap(r.gaps[r.order[1]], zh) : '—')}
    ${term(L('Median', '中位数'), r.score(r.median))}
    ${term(L('Last place', '末位分数'), r.score(r.values[last]))}</dl>`;
  }

  function catalogLinks(href, zh = false) {
    const L = (en, cn) => (zh ? cn : en);
    const entries = Object.values(boards).reduce((n, b) => n + b.rows.length, 0);
    const scores = Object.values(boards)
      .reduce((n, b) => n + b.rows.length * b.labels.length, 0)
      .toLocaleString('en-US');
    return `<section class="task-index"><h2>${L('Browse biological AI benchmarks', '按领域浏览生物 AI 评测')}</h2>
    <p>${L(`Compare ${entries} entries across ${Object.keys(boards).length} leaderboards. Trace ${scores} reported scores to their sources. A model can appear in multiple tasks.`, `共 ${Object.keys(boards).length} 张榜单，${entries} 个条目，${scores} 个可追溯的分数。同一模型可以参加多个任务。`)}</p>
    <div class="task-groups">${Object.entries(domains)
      .map(
        ([group, domain]) =>
          `<div><h3>${domain[+zh]}</h3>${Object.entries(boards)
            .filter(([, b]) => b.group === group)
            .map(
              ([id, b]) =>
                `<a href="${href(id)}">${escapeHTML(b.source)} · ${escapeHTML(b.title[+zh])}</a>`,
            )
            .join('')}</div>`,
      )
      .join('')}</div></section>`;
  }
  Object.assign(globalThis.BioModelIndex, {
    base,
    paths,
    escapeHTML,
    ranking,
    summary,
    catalogLinks,
  });
})();
