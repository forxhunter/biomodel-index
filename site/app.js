/* global document, navigator, localStorage, location, history, window, getSelection, innerWidth, URLSearchParams, URL, Blob, Event, setTimeout, clearTimeout */
const {
  boards,
  domains,
  caiURL,
  resolution,
  citations,
  tasks,
  directory,
  paths,
  base,
  ranking,
  summary,
  catalogLinks,
  escapeHTML: safe,
} = globalThis.BioModelIndex;
const $ = (s) => document.querySelector(s);
const path = {
  search: 'M17 17l4.5 4.5 M18.5 10.5a8 8 0 1 0-16 0 8 8 0 1 0 16 0',
  down: 'M6 9l6 6 6-6',
  right: 'm9 5 7 7-7 7',
  x: 'M6 6l12 12M6 18 18 6',
  lang: 'M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0M2 12h20M12 2c6 4 6 16 0 20-6-4-6-16 0-20',
  info: 'M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0M12 11v5M12 7.5v.1',
  source: 'M14 3h7v7M21 3 11 13M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5',
  export: 'M12 2v13m-5-5 5 5 5-5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4',
  bars: 'M4 20V9h3v11zM10.5 20V3h3v17zM17 20v-7h3v7z',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  compare: 'M3 5h7v14H3zM14 5h7v14h-7z',
  sort: 'M8 20V4L4 8M16 4v16l4-4',
  desc: 'M12 4v16M7 15l5 5 5-5',
  asc: 'M12 20V4M7 9l5-5 5 5',
  full: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
  protein: 'M3.5 8.5c4-9 13 15 17 7s-19 1-16 6 17-16 12-19-14 19-6 16S1 4.5 3.5 8.5Z',
  dna: 'M3 3c0 14 18 4 18 18M21 3C7 3 17 21 3 21M4 7l3-3M17 20l3-3M14 5l5 5M6 14l4 4',
  rna: 'M3 3c16 0 2 18 18 18M6 8l7-7M8 12l8-8M9 17l7-7M12 20l7-7M17 22l5-5',
  cell: 'M21 10a10 9 20 1 1-19 3c0-4 4-11 9-11s9 3 10 8zM15 12a3.8 3.8 0 1 1-7.6 0 3.8 3.8 0 0 1 7.6 0M7 6.8h.1M17 16h.1M17 8v.1',
  drug: 'M4 8l6-3 6 3v7l-6 3-6-3zM16 8l5-3m-5 10 5 3M4 15l-2 2M10 5V2M7 10v3',
  path: 'm9 4 4-2 4 8-4 2zM7 15h7M5 21h14M11 21c9 0 11-6 8-10M5 5l1.5 3M11 12l1 2',
  menu: 'M3 6h18M3 12h18M3 18h18',
  book: 'M12 6Q8 3 2 5v14q5-2 10 1 4-3 10-1V5Q16 3 12 6v14',
  sliders: 'M3 6h8m4 0h6M3 12h3m4 0h11M3 18h10m4 0h4M11 4v4m-5 2v4m7 2v4',
};
function ic(k, s = 18) {
  return `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path[k]}"/></svg>`;
}
let zh = navigator.language.startsWith('zh');
try {
  zh = (localStorage.getItem('bio-index-lang') || navigator.language).startsWith('zh');
} catch {
  /* Use the browser locale when storage is unavailable. */
}
const L = (en, cn) => (zh ? cn : en),
  T = (v) => (Array.isArray(v) ? v[+zh] : v);
const initialTitle = document.title;
const entry = document.documentElement.dataset.page || 'fold';
const prefix = new URL(base).pathname;
const online =
  location.protocol !== 'file:' &&
  !!document.documentElement.dataset.page &&
  location.pathname.startsWith(prefix);
function href(id) {
  if (online) return prefix + paths[id];
  return Object.hasOwn(boards, id) ? '#boards/' + id : '#' + id;
}
const nav = {
  boards: ['Leaderboards', '排行榜'],
  reliability: ['Ranking reliability', '排名可靠性'],
  sources: ['Sources', '数据来源'],
};
const colors = [
  '#008b80',
  '#5677d4',
  '#c66a0c',
  '#9059ad',
  '#418148',
  '#bd564c',
  '#6864af',
  '#277f9e',
  '#926439',
  '#597787',
  '#a46292',
];
const btn = (action, content, cls = '', title = '') =>
  `<button type="button" class="${cls}" data-do="${action}" ${title ? 'title="' + title + '" aria-label="' + title + '"' : ''}>${content}</button>`;
const link = (url, name) =>
  `<a href="${url}" target="_blank" rel="noopener noreferrer">${name} ${ic('source', 14)}</a>`;
const option = (label, id, choices) =>
  `<label class="select">${ic('sliders', 16)}<select aria-label="${label}" id="${id}">${choices}</select>${ic('down', 16)}</label>`;
const brand = `<a class="brand" href="${href('fold')}"><img src="assets/mark.svg" alt="" width="36" height="36">BioModel<span>Index</span></a>`;
const modal = $('#dialog');
let limit = 12,
  view,
  board,
  key,
  sort = 0,
  statistics,
  mode = 'bars',
  metrics = [],
  chosen = [],
  filter = '',
  slice = 0,
  relPick = 0;
const label = (i) => T(board.labels[i]);
const val = (i, k) => board.rows[i][k + 2];
const format = (v, unit = true) => statistics[sort].score(v, unit);
function paintShell() {
  document.documentElement.lang = zh ? 'zh-CN' : 'en';
  document.title =
    online && !zh
      ? initialTitle
      : view === 'boards' && key === 'fold'
        ? L(initialTitle, '生物 AI 模型评测 | BioModel Index')
        : (view === 'boards' ? board.source + ' · ' + T(board.title) : T(nav[view])) +
          ' | BioModel Index';
  $('#header').innerHTML =
    `<a href="#main" class="skip" data-do="skip">${L('Skip to content', '跳到正文')}</a><div class="wrap head">${brand}<nav>${Object.keys(
      nav,
    )
      .map(
        (k) =>
          `<a class="${view === k ? 'active' : ''}" ${view === k ? 'aria-current="page"' : ''} href="${href(k === 'boards' ? 'fold' : k)}">${T(nav[k])}</a>`,
      )
      .join('')}</nav>
 <div class="headtools">${btn('search', ic('search') + '<span>' + L('Search tasks or models', '搜索任务或模型') + '</span><kbd>' + (/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K') + '</kbd>', 'search', L('Search tasks or models', '搜索任务或模型'))}
 ${btn('lang', ic('lang', 17) + '<b>' + L('中文', 'EN') + '</b>', 'language', L('切换到中文', 'English'))}${btn('menu', ic('menu', 22), 'menub', L('Menu', '菜单'))}</div></div>`;
  $('#foot').innerHTML =
    `<div class="linkrow"><a href="https://forxhunter.github.io/">Tianyu Wu</a>${link('https://github.com/forxhunter/biomodel-index', L('Contribute on GitHub', '在 GitHub 贡献'))}${online ? `<a href="${prefix}sitemap.xml">${L('Sitemap', '站点地图')}</a>` : ''}</div><span>${L('v0.3.0 · 31 Dec 2026', 'v0.3.0 · 2026 年 12 月 31 日')}</span>`;
}
function hero(title) {
  return `<section class="hero"><h1>${title}</h1></section>`;
}
function route() {
  limit = 12;
  const fallback = online ? entry : 'fold';
  const defaultRoute = Object.hasOwn(boards, fallback) ? 'boards/' + fallback : fallback;
  let [page, boardKey] = (location.hash.slice(1).split('?')[0] || defaultRoute).split('/');
  view = Object.hasOwn(nav, page) ? page : 'boards';
  if (view === 'boards') {
    key = Object.hasOwn(boards, boardKey) ? boardKey : 'fold';
    board = boards[key];
    sort = 0;
    statistics = board.labels.map((_, k) => ranking(board, k));
    filter = '';
    slice = 0;
    chosen = [];
    mode = 'bars';
    metrics = board.labels.slice(0, 3).map((_, i) => i);
  }
  // Preserve bookmarks made before each benchmark had its own URL.
  const id = view === 'boards' ? key : view;
  if (online && entry !== id) {
    location.replace(href(id) + location.hash);
    return;
  }
  const state = new URLSearchParams(location.hash.split('?')[1]);
  restore(state);
  modal.close();
  render();
  window.scrollTo(0, 0);
  if (view === 'boards' && state.has('detail')) {
    const [i] = nums(state.get('detail'), board.rows.length);
    if (i !== undefined) detail(i);
    saveState();
  }
}
function render() {
  paintShell();
  $('#tooltip').hidden = true;
  if (view === 'boards') dashboard();
  else if (view === 'reliability') reliability();
  else sources();
}
function dashboard() {
  $('#main').innerHTML =
    hero(
      key === 'fold'
        ? L('Biological AI Benchmarks', '生物 AI 模型评测')
        : safe(board.source) +
            ' · ' +
            (key === 'gym' ? L('Zero-shot variant effects', '零样本突变效应') : T(board.title)),
    ) +
    `${option(
      L('Choose a field', '选择领域'),
      'field',
      Object.keys(domains)
        .map(
          (g) =>
            `<option value="${g}" ${g === board.group ? 'selected' : ''}>${T(domains[g])}</option>`,
        )
        .join(''),
    )}<div class="domains">${Object.keys(domains)
      .map(
        (g) =>
          `<a href="${href(Object.keys(boards).find((id) => boards[id].group === g))}" ${g === board.group ? 'aria-current="true"' : ''} class="${g === board.group ? 'active' : ''}">${ic(g, 20)}${T(domains[g])}</a>`,
      )
      .join('')}</div>
 <section class="panel" id="panel"></section>
 <section class="results"><div class="row toolrow"><h2>${L('Model rankings', '模型排名')}</h2>
 <div class="controls"><label class="filter">${ic('search', 17)}<input aria-label="${L('Filter models', '筛选模型')}" id="filter" type="search" placeholder="${L('Filter models', '筛选模型')}"></label><span id="compare"></span>${btn('csv', ic('export', 17) + L('Export CSV', '导出 CSV'), 'button')}</div></div>
 ${tableBox(L('Model rankings', '模型排名'), 'table')}</div><div class="under">${L('Select two to four entries to compare. Ranks, gaps and the median use the full leaderboard at the displayed precision. Ties share a rank.', '勾选 2 至 4 个条目对比。名次、差距和中位数按完整榜单的显示精度计算，同分并列。')}${board.unit === '%' && !zh ? ' Gaps are in percentage points (pp).' : ''}</div></section>
 <aside class="further"><details><summary>${L('How scores are calculated', '评分与数据说明')}</summary><p>${T(board.note)}</p>${paper(board.source)}</details></aside>${catalogLinks(href, zh)}`;
  $('#filter').value = filter;
  refresh();
}
function ordered(all = false) {
  return statistics[sort].order.filter(
    (i) =>
      all ||
      board.rows[i].slice(0, 2).join(' ').toLowerCase().includes(filter.toLowerCase().trim()),
  );
}
function title(i) {
  return `<span>${safe(board.rows[i][0])}</span>`;
}
function refresh() {
  chart();
  table();
  $('[data-do="csv"]').disabled = !ordered().length;
  $('#tooltip').hidden = true;
}
function metricButtons() {
  return metrics
    .map((k) =>
      btn(
        'metric:' + k,
        `<i style="background:${colors[k]}"></i>${label(k)}`,
        sort === k ? 'legendItem on' : 'legendItem',
        L('Rank by ', '按此项排名 ') + label(k),
      ),
    )
    .join('');
}
function chart() {
  const m = ordered(),
    sel = m.slice(slice, slice + 6);
  $('#panel').innerHTML =
    `<div class="row paneltop"><div><div class="titlerow"><h2>${btn('boardmenu', T(board.title) + ic('down', 20), 'task', T(board.title) + L(', select task', '，选择任务'))}</h2>${btn('method', ic('info', 16), 'info', L('Scoring details', '评分方法'))}</div>
 <div class="metricdesc">${T(board.metric)}${board.unit === '%' ? ' (%)' : ''}<span class="direction">${board.lower ? L('Lower is better', '越低越好') : L('Higher is better', '越高越好')}</span></div></div>
 <div class="controls">${board.labels.length > 1 ? btn('metrics', ic('sliders') + L('Metrics', '指标'), 'button picker') : ''}
 <div class="seg">${['bars', 'grid'].map((k) => btn('mode:' + k, ic(k, 17), mode === k ? 'active' : '', k === 'bars' ? L('Bar chart', '柱状图') : L('Heatmap', '热力图'))).join('')}</div>
 ${btn('full', ic('full', 17), 'button icon', L('Expand chart', '放大图表'))}</div></div>
 ${summary(board, sort, statistics[sort], zh)}
 <div class="chartbody">${chartContents(sel)}</div>
 <div class="chartfoot"><div class="footleft">${link(board.url, board.source)}<span>${T(board.meta).replace(' · ', zh ? '，' : ', ')}</span></div>
 <div class="pager">${m.length > 6 ? btn('prev', ic('right', 16), 'prev' + (slice === 0 ? ' off' : ''), L('Previous', '上一组')) + '<span>' + (slice + 1) + '–' + (slice + sel.length) + ' / ' + m.length + '</span>' + btn('next', ic('right', 16), slice + 6 >= m.length ? 'off' : '', L('Next', '下一组')) : ''}</div>
 ${citations[board.source] ? link(citations[board.source][2], ic('book', 16) + ' ' + citations[board.source][1].replace(' · ', ' ')) : L('Repository report', '仓库报告')}</div>`;
  $('#panel')
    .querySelectorAll('.seg button')
    .forEach((b) => b.setAttribute('aria-pressed', b.classList.contains('active')));
  $('#panel')
    .querySelectorAll('.off')
    .forEach((b) => (b.disabled = true));
  $('#panel')
    .querySelectorAll('[data-do="full"]')
    .forEach((b) => (b.disabled = !sel.length));
}
function chartContents(sel) {
  if (!sel.length)
    return `<p class="empty" role="status">${L('No matching models', '未找到匹配的模型')}</p>`;
  const vs = sel.flatMap((i) => metrics.map((k) => val(i, k)));
  const max = Math.max(...vs, 0),
    min = Math.min(...vs, 0);
  const chunk = 10 ** Math.floor(Math.log10((max - min || 1) / 4)),
    step = [1, 2, 2.5, 3, 4, 5, 6, 8, 10]
      .map((t) => t * chunk)
      .find((t) => t >= (max - min || 1) / 5);
  const hi = Math.max(1, Math.ceil(max / step - 1e-9)),
    lo = Math.floor(min / step);
  const perc = (x) => ((x / step - lo) / (hi - lo)) * 100;
  const ticks = Array.from({ length: hi - lo + 1 }, (_, j) => lo + j);
  const legend = `<div class="legend">${metricButtons()}</div>`;
  const matrix = `<div class="matrix" style="--n:${metrics.length}"><div class="mhead"><span>${L('Model', '模型')}</span>${metrics.map((k) => btn('metric:' + k, `<i style="background:${colors[k]}"></i>${label(k)}`, sort === k ? 'on' : '')).join('')}</div>${sel
    .map(
      (i) =>
        `<button class="mrow" data-do="detail:${i}">${title(i)}${metrics
          .map((k) => {
            let v = val(i, k);
            return `<span class="cell">${format(v)}<span class="track${min < 0 ? ' signed' : ''}" style="--zero:${perc(0)}%"><b style="background:${colors[k]};width:${Math.abs(perc(v) - perc(0))}%;left:${perc(Math.min(v, 0))}%"></b></span></span>`;
          })
          .join('')}</button>`,
    )
    .join('')}</div>`;
  if (mode === 'grid')
    return `<div class="heatwrap"><div class="heat" style="--n:${metrics.length}"><div></div>${metrics.map((k) => btn('metric:' + k, label(k), sort === k ? 'heathead on' : 'heathead')).join('')}${sel
      .map(
        (i) =>
          btn('detail:' + i, title(i), 'heatrow') +
          metrics
            .map((k) => {
              let nums = statistics[k].values,
                lo = Math.min(...nums),
                hi = Math.max(...nums),
                d = (nums[i] - lo) / (hi - lo || 1);
              return `<button data-do="detail:${i}" style="background:rgba(18,156,142,${0.07 + 0.42 * (board.lower ? 1 - d : d)})">${format(val(i, k))}</button>`;
            })
            .join(''),
      )
      .join(
        '',
      )}</div></div><div class="caption">${L('Darker cells show better scores within each column.', '每列颜色越深，得分越好。')}</div>`;
  const type =
    metrics.length === 1
      ? 'single'
      : metrics.length === 3 && (board.digits > 2 || board.unit === ' MB')
        ? 'precise'
        : '';
  return `${matrix}<div class="plotflow"><div class="plot ${type}" style="--min:${Math.max(124, metrics.length * (board.digits > 3 ? 52 : 44) + 12) * sel.length + 56}px">
 <div class="paper">${ticks.map((t) => `<div class="tick ${t === 0 ? 'zero' : ''}" style="bottom:${perc(t * step)}%"><span>${Number((t * step).toPrecision(4)).toLocaleString('en-US', { maximumFractionDigits: 5 })}${board.unit === '%' ? '%' : ''}</span></div>`).join('')}
 <div class="groups">${sel
   .map(
     (i) =>
       `<div class="group">${metrics
         .map((k) => {
           let v = val(i, k);
           return `<button class="bar ${v < 0 ? 'negative' : ''}" aria-label="${safe(board.rows[i][0])} ${label(k)} ${format(v)}" style="--color:${colors[k]};height:${Math.abs(perc(v) - perc(0))}%;bottom:${perc(Math.min(0, v))}%" data-do="detail:${i}" data-tip="${i},${k}"><b>${format(v, false)}</b></button>`;
         })
         .join(
           '',
         )}<button class="xtext" title="${safe(board.rows[i][0])}" data-do="detail:${i}">${title(i)}</button></div>`,
   )
   .join('')}</div></div></div></div>${legend}`;
}
function empty() {
  return `<div class="empty">${btn('reset', L('Clear filter', '清除筛选'), 'textbutton')}</div>`;
}
function rank(i, k) {
  return statistics[k].ranks[i];
}
function scoreCell(i, k) {
  const r = statistics[k],
    top = r.ranks[i] === 1;
  const gap = top
    ? r.leaders.length > 1
      ? L('Joint leader', '并列第一')
      : L('Leader', '第一名')
    : L('Gap ', '距榜首 ') + r.gap(r.gaps[i], zh);
  return `<td class="${top ? 'best ' : ''}${k === sort ? 'ranked' : ''}">${format(val(i, k))}${k === sort ? `<small>${gap}</small>` : ''}</td>`;
}
function tableBox(name, id = '') {
  return `<div class="tablebox" role="region" aria-label="${name}" tabindex="0" ${id ? 'id="' + id + '"' : ''}>`;
}
function table() {
  const order = ordered();
  const ks = [sort, ...metrics.filter((k) => k !== sort)];
  $('#table').innerHTML = order.length
    ? `<table class="rank"><thead><tr><th></th><th>${L('Rank', '排名')}</th><th>${L('Model', '模型')}</th>${ks.map((k) => `<th aria-sort="${k === sort ? (board.lower ? 'ascending' : 'descending') : 'none'}"><button class="${k === sort ? 'sorted' : ''}" data-do="sort:${k}"><i style="background:${colors[k]}"></i>${label(k)}${ic(k === sort ? (board.lower ? 'asc' : 'desc') : 'sort', 15)}</button></th>`).join('')}<th></th></tr></thead>
 <tbody>${order
   .slice(0, limit)
   .map(
     (
       i,
     ) => `<tr data-do="detail:${i}" class="${chosen.includes(i) ? 'selected' : ''}"><td><label><input type="checkbox" aria-label="${L('Compare ', '对比 ') + safe(board.rows[i][0])}" data-do="choose:${i}" ${chosen.includes(i) ? 'checked' : ''}></label></td><td>${rank(i, sort)}</td>
 <td><button class="model" data-do="detail:${i}"><span class="mobilerank">#${rank(i, sort)}</span>${title(i)}</button>${board.rows[i][1] && board.group !== 'cell' ? `<small>${safe(board.rows[i][1])}</small>` : ''}</td>
 ${ks.map((k) => scoreCell(i, k)).join('')}<td>${btn('detail:' + i, ic('right', 16), 'info', L('Model details', '模型详情'))}</td></tr>`,
   )
   .join('')}</tbody></table>`
    : empty();
  const more = $('#more');
  if (more) more.remove();
  if (limit < order.length)
    $('#table').insertAdjacentHTML(
      'afterend',
      '<div id="more">' +
        btn(
          'more',
          L('Show more models', '查看更多模型') + ' (' + limit + '/' + order.length + ')',
          'button',
        ) +
        '</div>',
    );
  compareBtn();
}
function syncChoices() {
  document
    .querySelectorAll('input[data-do^="choose:"]')
    .forEach((input) => (input.disabled = !input.checked && chosen.length >= 4));
}
function compareBtn() {
  syncChoices();
  $('#compare').innerHTML = btn(
    'compare',
    ic('compare', 17) + L('Compare', '对比') + (chosen.length ? ' (' + chosen.length + ')' : ''),
    'button primary',
  );
}

function dialog(heading, content, wide = false) {
  modal.scrollTop = 0;
  modal.className = wide ? 'wide' : '';
  modal.innerHTML = `<div class="row modalhead"><h2 id="dialogTitle">${heading}</h2>${btn('close', ic('x', 21), 'icon', L('Close', '关闭'))}</div><div class="inside">${content}</div>`;
  modal.setAttribute('aria-labelledby', 'dialogTitle');
  if (!modal.open) modal.showModal();
  else modal.querySelector('.modalhead .icon').focus();
}
function paper(s) {
  const p = citations[s];
  return p
    ? `<div class="ref"><small>${p[1]}</small>${link(p[2], p[0])}</div>`
    : `<p>${L('This entry is a repository report. No peer-reviewed publication is attributed to this measurement.', '该项来自仓库报告，未将其标为同行评议结果。')}</p>`;
}
function method() {
  dialog(
    T(board.title),
    `<h3>${board.source}</h3><p>${T(board.meta).replace(' · ', zh ? '，' : ', ')}</p><p>${T(board.metric)}</p><p>${T(board.note)}</p><p>${link(board.url, L('Original results', '原始成绩表'))}</p>${paper(board.source)}`,
  );
}
function boardLink(k) {
  const b = boards[k];
  return `<a href="${href(k)}" class="item" data-close="1">${ic(b.group, 20)}<span><strong>${T(tasks[k])}</strong><small>${b.source} · ${T(b.metric)}</small></span>${ic('right', 15)}</a>`;
}
function findResults(q, within = false) {
  const term = q.trim().toLowerCase(),
    match = (s) => s.toLowerCase().includes(term);
  const keys = Object.keys(boards).filter((k) => !within || boards[k].group === board.group);
  const related = keys.filter((k) =>
    match(
      [
        boards[k].source,
        ...tasks[k],
        ...boards[k].title,
        ...domains[boards[k].group],
        ...boards[k].labels.flat(),
      ].join(' '),
    ),
  );
  const models = [];
  if (q)
    for (let k of keys)
      boards[k].rows.forEach(([name, desc], i) => {
        if (match(name + ' ' + desc))
          models.push(
            btn(
              'goto:' + k + ':' + i,
              `${ic(boards[k].group)}<span><strong>${safe(name)}</strong><small>${boards[k].source} · ${T(boards[k].title)}</small></span>${ic('right', 15)}`,
              'item',
            ),
          );
      });
  $('#matches').innerHTML =
    (related.length ? related.map(boardLink).join('') : '') +
      (models.length ? models.slice(0, 36).join('') : '') ||
    `<p>${L('No matches. Try “mutation”, “gene expression” or “ESM”.', '未找到结果。试试“突变”“基因表达”或“ESM”。')}</p>`;
}
function search(within = false) {
  dialog(
    within
      ? L('Choose a task', '选择评测任务')
      : L('What do you want to predict?', '你想预测什么？'),
    `<label class="filter mainsearch">${ic('search')}<input id="find" autocomplete="off" type="search" aria-label="${L('Search', '搜索')}" placeholder="${L('Task, model or benchmark', '搜索任务、模型或评测集')}"></label><div id="matches"></div>${within ? btn('search', L('Browse all tasks', '浏览全部任务'), 'textbutton') : ''}`,
  );
  findResults('', within);
  $('#find').focus();
  $('#find').oninput = (e) => findResults(e.target.value, within);
  $('#find').onkeydown = (e) => {
    if (e.key === 'Enter') $('#matches .item')?.click();
  };
}
function compare() {
  if (chosen.length < 2) {
    dialog(
      L('Compare models', '模型对比'),
      `<p>${L('Choose two to four entries from this benchmark.', '选择本榜单中的 2 至 4 个条目。')}</p><div class="choices">${ordered(
        true,
      )
        .map(
          (i) =>
            `<label><input data-do="choose:${i}" type="checkbox" ${chosen.includes(i) ? 'checked' : ''}> ${safe(board.rows[i][0])}</label>`,
        )
        .join('')}</div><div id="comparebar"></div>`,
    );
    bar();
    return;
  }
  dialog(
    L('Model comparison', '模型对比'),
    `<p>${board.source}, ${T(board.metric)}. ${board.lower ? L('Lower is better', '越低越好') : L('Higher is better', '越高越好')}</p>
 ${tableBox(L('Model comparison', '模型对比'))}<table class="comparetable"><thead><tr><th>${L('Metric', '指标')}</th>${chosen.map((i) => `<th>${safe(board.rows[i][0])}</th>`).join('')}</tr></thead><tbody>${board.labels
   .map((l, k) => {
     const a = chosen.map((i) => format(val(i, k)));
     const best = Math.min(...chosen.map((i) => rank(i, k)));
     return `<tr><td>${T(l)}</td>${a.map((v, j) => `<td class="${rank(chosen[j], k) === best ? 'best' : ''}">${v}</td>`).join('')}</tr>`;
   })
   .join(
     '',
   )}</tbody></table></div><p>${L('Bold marks the best displayed score in each row. Differences may be due to chance.', '每行加粗显示所选模型中的最佳分数，差异可能来自偶然波动。')}</p><div class="row">${btn('clear', L('Clear selection', '清空选择'), 'button')}${link(board.url, L('Source data', '数据来源'))}</div>`,
    true,
  );
}
function bar() {
  syncChoices();
  if ($('#comparebar'))
    $('#comparebar').innerHTML =
      `<button class="button primary" data-do="compare" ${chosen.length < 2 ? 'disabled' : ''}>${L('Compare', '对比')} (${chosen.length})</button>`;
}
function detail(i) {
  dialog(
    title(i),
    `<p>${board.rows[i][1] && board.group !== 'cell' ? safe(board.rows[i][1]) + ', ' : ''}${board.source}</p>
 ${tableBox(L('Model scores', '模型分数'))}<table><thead><tr><th>${L('Metric', '指标')}</th><th>${T(board.metric)}</th><th>${L('Rank', '排名')}</th></tr></thead><tbody>${board.labels.map((x, k) => `<tr><td>${T(x)}</td><td>${format(val(i, k))}</td><td>${rank(i, k)} / ${board.rows.length}</td></tr>`).join('')}</tbody></table></div>
 <p>${T(board.note)}</p><div class="row">${(chosen.length >= 4 && !chosen.includes(i) ? btn('compare', L('Compare selected models', '对比已选模型'), 'button primary') : btn('add:' + i, chosen.includes(i) ? L('Remove from comparison', '移出对比') : L('Add to comparison', '加入对比'), 'button primary')) + link(board.url, L('Source data', '数据来源'))}</div>${paper(board.source)}`,
  );
}
function csv() {
  const r = [
    [
      'Benchmark',
      'Model',
      'Context',
      'Measure',
      'Direction',
      ...board.labels.map(T),
      'Source',
      'Paper',
      'Ranked by',
      'Rank',
      'Gap to best',
      'Gap unit',
    ],
    ...ordered().map((i) => [
      board.source,
      board.rows[i][0],
      board.rows[i][1],
      T(board.metric) + (board.unit || ''),
      board.lower ? 'lower' : 'higher',
      ...board.rows[i].slice(2),
      board.url,
      citations[board.source]?.[2] || '',
      label(sort),
      rank(i, sort),
      statistics[sort].gaps[i],
      board.unit === '%' ? 'percentage points' : board.unit?.trim() || T(board.metric),
    ]),
  ];
  const u = URL.createObjectURL(
    new Blob(
      [
        '\ufeff' +
          r
            .map((row) => row.map((x) => '"' + String(x).replaceAll('"', '""') + '"').join(','))
            .join('\r\n'),
      ],
      { type: 'text/csv;charset=utf-8;' },
    ),
  );
  const a = document.createElement('a');
  a.href = u;
  a.download = 'biomodel-index-' + key + '.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 2000);
}
function metricChooser() {
  dialog(
    L('Select metrics', '选择指标'),
    `<p>${L('Show up to three measures together. The model details include every reported column.', '同时展示至多三个指标。点击模型可查看所有分项。')}</p><div class="choices">${board.labels.map((x, i) => `<label><input type="checkbox" data-m="${i}" ${metrics.includes(i) ? 'checked' : ''}>${T(x)}</label>`).join('')}</div>${btn('apply', L('Show metrics', '显示所选指标'), 'button primary')}`,
  );
  $('[data-m]').dispatchEvent(new Event('change', { bubbles: true }));
}
function reliability() {
  const r = resolution[relPick];
  $('#main').innerHTML =
    hero(L('Ranking reliability', '排名可靠性')) +
    `<div class="sectionpage">
 <div class="summary"><h2>${L('12 of 16 evaluations left more than one candidate for first place.', '16 种评测中，有 12 种无法确定唯一的最佳模型。')}</h2><p>${L('Select a benchmark to compare the lead with the gap required to distinguish the top two models.', '选择一项评测，对比前两名的实际分差与可区分这两个模型所需的分差。')}</p>${link(caiURL, L('Cai et al. (2026), Extended Data Table 2', 'Cai 等（2026），扩展数据表 2'))}</div>
 <div class="relDetail" id="relInfo"><h3>${r[0]} (${r[1]})</h3><small>${r[2]} ${L('evaluation units', '个评测单元')}</small>${[
   [L('Observed lead', '实际领先'), r[3]],
   [L('Required gap', '所需分差'), r[4]],
 ]
   .map(
     ([name, v], j) =>
       `<div class="linebar"><span>${name}</span><div><b style="width:${(100 * v) / Math.max(r[3], r[4])}%;background:${colors[j]}"></b></div><strong>${v}</strong></div>`,
   )
   .join(
     '',
   )}<p>${L('The 95% confidence set for the best model contains ', '最佳模型的 95% 置信集合包含 ')}<b>${r[6]} / ${r[7]}</b> ${L('entrants. The pairwise resolution is specific to the two leaders.', '个条目。此处的分辨率只适用于前两名。')}</p></div>
 ${tableBox(L('All evaluations', '全部评测'))}<table><thead><tr>${[L('Evaluation', '评测'), L('Scale', '量纲'), L('Lead', '领先幅度'), L('Resolution', '分辨率'), L('Resolved gaps¹', '可区分差距¹'), L('Best set²', '最佳集合²')].map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${resolution.map(([name, scale, , lead, res, adj, count, size], i) => `<tr class="${i === relPick ? 'selected' : ''}" data-do="rel:${i}"><td>${btn('rel:' + i, name, 'model')}</td><td>${scale}</td><td>${lead}</td><td>${res}</td><td>${adj} / 9</td><td class="${count === 1 ? 'best' : ''}">${count} / ${size}</td></tr>`).join('')}</tbody></table></div>
 <p class="note">${L('¹ Adjacent gaps resolved among the top ten. ² Size of the 95% confidence set for the best model, out of all entrants. The multiple-model set can include more than the first two even when their pairwise gap is resolved.', '¹ 前十名中可区分的相邻名次对。² 最佳模型 95% 置信集合大小与全部参赛数。即使前两名差距可区分，集合也可能包含多名参赛者。')}</p>
 <aside class="further"><h3>${L('Why the score scale matters', '为什么要区分评分口径')}</h3><p>${L('Under ProteinGym’s official aggregation, the reported lead was 0.000044 Spearman against a resolution of 0.010. This additional calculation is outside the 16 configurations above. It uses 96 entries. Its resolution is specific to those data.', '按 ProteinGym 官方汇总，领先幅度为 0.000044 Spearman，分辨率为 0.010。这一额外口径包含 96 个条目，不计入上方 16 种配置。统计分辨率仅适用于该项分析。')}</p>${paper('Cai et al.')}</aside></div>`;
}
function sources() {
  $('#main').innerHTML =
    hero(L('Sources & methods', '来源与方法')) +
    `<div class="sectionpage"><div class="summary"><p>${L('These rankings reproduce published tables and repository snapshots. Scores stay on their original scales and are only ranked within a task. Source links identify the score tables. References describe the protocols and can predate newer model entries. No new hardware measurements were made.', '榜单来自已发布的表格与仓库快照，保留原有量纲，仅在同一任务内排名。原表链接对应数值，参考论文说明方法，可能早于新增模型。本站未重新进行硬件测试。')}</p></div>
 <h2>${L('Benchmark references', '评测文献')}</h2>${[
   ...new Set(Object.values(boards).map((x) => x.source)),
   'Cai et al.',
 ]
   .map(
     (s) =>
       `<article class="reference"><h3>${s}</h3><div>${paper(s)}<div class="linkrow">${Object.values(
         boards,
       )
         .filter((x) => x.source === s)
         .map((x) => link(x.url, T(x.title)))
         .join(
           '',
         )}${s === 'Cai et al.' ? link(caiURL, L('Extended Data Table 2', '扩展表 2')) : ''}</div></div></article>`,
   )
   .join('')}
 <details class="more"><summary>${L('Benchmark directory', '相关评测平台')}</summary>
 <div class="directories">${directory.map(([n, en, cn, u]) => `<div>${link(u, n)}<small>${L(en, cn)}</small></div>`).join('')}</div></details></div>`;
}
const nums = (p, n) =>
  Array.from(
    new Set(
      (p || '')
        .split(',')
        .filter((x) => /^\d+$/.test(x))
        .map(Number)
        .filter((i) => i >= 0 && i < n),
    ),
  );
function restore(p) {
  if (view === 'boards') {
    const valid = nums(p.get('m'), board.labels.length);
    if (valid.length && valid.length <= 3) metrics = valid;
    sort = metrics.includes(Number(p.get('sort'))) ? Number(p.get('sort')) : metrics[0];

    mode = p.get('view') === 'grid' ? 'grid' : 'bars';
    filter = p.get('q') || '';
    limit = Math.min(
      Math.max(12, board.rows.length),
      Math.max(12, parseInt(p.get('rows'), 10) || 12),
    );
    chosen = nums(p.get('compare'), board.rows.length).slice(0, 4);
    slice =
      Math.min(
        Math.max(0, Math.ceil(ordered().length / 6) - 1),
        Math.max(0, parseInt(p.get('page')) - 1 || 0),
      ) * 6;
  } else {
    relPick = nums(p.get('row'), resolution.length)[0] || 0;
  }
}
function saveState() {
  const p = new URLSearchParams();
  if (view === 'boards') {
    if (mode !== 'bars') p.set('view', mode);
    if (sort) p.set('sort', sort);

    if (slice) p.set('page', slice / 6 + 1);
    if (
      metrics.join() !=
      board.labels
        .slice(0, 3)
        .map((_, i) => i)
        .join()
    )
      p.set('m', metrics.join());
    if (limit > 12) p.set('rows', limit);
    if (filter) p.set('q', filter);
    if (chosen.length) p.set('compare', chosen.join());
  }
  if (view === 'reliability' && relPick) p.set('row', relPick);
  history.replaceState(
    null,
    '',
    '#' + view + (view === 'boards' ? '/' + key : '') + (p.size ? '?' + p.toString() : ''),
  );
}
let notice;
function tell(text) {
  clearTimeout(notice);
  $('#toast').textContent = text;
  $('#toast').hidden = false;
  notice = setTimeout(() => ($('#toast').hidden = true), 3200);
}
function pick(i) {
  const pos = chosen.indexOf(i);
  if (pos >= 0) chosen.splice(pos, 1);
  else if (chosen.length < 4) chosen.push(i);
  else {
    tell(L('Select up to four models.', '最多选择四个模型。'));
    return false;
  }
  document.querySelectorAll('[data-do="choose:' + i + '"]').forEach((x) => {
    x.checked = chosen.includes(i);
    x.closest('tr')?.classList.toggle('selected', x.checked);
  });
  compareBtn();
  bar();
  saveState();
  return true;
}
function showTip(b) {
  let [i, k] = b.dataset.tip.split(',').map(Number);
  let box = b.getBoundingClientRect(),
    tip = $('#tooltip');
  tip.textContent = board.rows[i][0] + ' — ' + label(k) + ' ' + format(val(i, k));
  tip.hidden = false;
  tip.style.left =
    Math.min(
      Math.max(8, box.x + box.width / 2 - tip.offsetWidth / 2),
      innerWidth - tip.offsetWidth - 8,
    ) + 'px';
  tip.style.top = Math.max(8, box.y - tip.offsetHeight - 24) + 'px';
}
document.addEventListener('click', (e) => {
  const close = e.target.closest('[data-close]');
  if (close) modal.close();
  const el = e.target.closest('[data-do]');
  if (!el) {
    if (e.target === modal) {
      let r = modal.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        modal.close();
    }
    return;
  }
  if (el.tagName === 'TR' && (getSelection().toString() || e.target.closest('label'))) return;
  $('#tooltip').hidden = true;
  let [a, x, y] = el.dataset.do.split(':'),
    i = +x;
  switch (a) {
    case 'skip':
      e.preventDefault();
      $('#main').focus();
      return;
    case 'more':
      limit += 24;
      table();
      break;
    case 'choose':
      if (!pick(i)) e.preventDefault();
      return;
    case 'add':
      if (pick(i)) modal.close();
      return;
    case 'search':
      return search();
    case 'lang':
      zh = !zh;
      try {
        localStorage.setItem('bio-index-lang', zh ? 'zh' : 'en');
      } catch {
        /* Session only. */
      }
      render();
      $('.language').focus({ preventScroll: true });
      return;
    case 'close':
      modal.close();
      return;
    case 'menu':
      return dialog(
        L('Menu', '菜单'),
        Object.keys(nav)
          .map(
            (k) =>
              `<a class="item" data-close href="${href(k === 'boards' ? 'fold' : k)}">${T(nav[k])}${ic('right')}</a>`,
          )
          .join(''),
      );
    case 'full':
      dialog(
        T(board.title),
        `<p>${T(board.metric)} ${board.unit || ''}</p><div class="chartbody">${chartContents(ordered().slice(slice, slice + 6))}</div>`,
        true,
      );
      return;
    case 'boardmenu':
      return search(true);
    case 'method':
      return method();
    case 'detail':
      return detail(i);
    case 'compare':
      return compare();
    case 'clear':
      chosen = [];
      modal.close();
      table();
      break;
    case 'metrics':
      return metricChooser();
    case 'apply': {
      let selected = Array.from(document.querySelectorAll('[data-m]:checked')).map(
        (o) => +o.dataset.m,
      );
      if (!selected.length || selected.length > 3) return;
      metrics = selected;
      if (!metrics.includes(sort)) {
        sort = metrics[0];
      }
      slice = 0;
      modal.close();
      refresh();
      break;
    }
    case 'csv':
      csv();
      tell(L('CSV download started', '已开始下载 CSV'));
      return;
    case 'prev':
      slice = Math.max(0, slice - 6);
      chart();
      break;
    case 'next':
      if (slice + 6 < ordered().length) slice += 6;
      chart();
      break;
    case 'mode':
      mode = x;
      chart();
      break;
    case 'sort':
    case 'metric':
      sort = i;
      slice = 0;
      refresh();
      if (modal.open) modal.close();
      break;
    case 'reset':
      filter = '';
      slice = 0;
      $('#filter').value = '';
      refresh();
      break;
    case 'goto':
      modal.close();
      if (view !== 'boards' || x !== key) {
        if (online) {
          location.assign(href(x) + '#boards/' + x + '?detail=' + y);
          return;
        }
        history.pushState(null, '', '#boards/' + x);
        route();
      }
      detail(+y);
      return;
    case 'rel':
      relPick = i;
      reliability();
      $('#relInfo').scrollIntoView({ block: 'nearest' });
      break;
  }
  saveState();
  if (e.detail === 0) {
    const n = [...document.querySelectorAll('button[data-do]')].find(
      (b) => b.dataset.do === el.dataset.do && !b.disabled && b.getClientRects().length,
    );
    const fallback = {
      apply: '.picker',
      clear: '[data-do="compare"]',
      reset: '#filter',
      prev: '[data-do="next"]',
      next: '[data-do="prev"]',
      more: '.rank tbody tr:last-child .model',
    }[a];
    (n || (fallback && $(fallback)))?.focus({ preventScroll: true });
  }
});
document.addEventListener('change', (e) => {
  if (e.target.id === 'field') {
    location.assign(href(Object.keys(boards).find((k) => boards[k].group === e.target.value)));
  }
  if (e.target.hasAttribute('data-m')) {
    const a = document.querySelectorAll('[data-m]:checked').length;
    document.querySelectorAll('[data-m]').forEach((el) => {
      el.disabled = !el.checked && a >= 3;
    });
    $('[data-do="apply"]').disabled = a === 0;
  }
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'filter') {
    filter = e.target.value;
    limit = 12;
    slice = 0;
    refresh();
    saveState();
  }
});
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    search();
  }
  if (e.key === 'Escape') $('#tooltip').hidden = true;
});
document.addEventListener('pointerover', (e) => {
  if (e.target.closest('[data-tip]') && !modal.open && e.pointerType !== 'touch')
    showTip(e.target.closest('[data-tip]'));
});
document.addEventListener('pointerout', (e) => {
  if (e.target.closest('[data-tip]')) $('#tooltip').hidden = true;
});
window.addEventListener('scroll', () => ($('#tooltip').hidden = true), { passive: true });
window.addEventListener('hashchange', route);
route();
