import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { test } from 'node:test';
import { Script } from 'node:vm';
import { url } from '../scripts/pages.mjs';

const { ranking, boards, paths, escapeHTML, base } = globalThis.BioModelIndex;
const dist = new URL('../_site/', import.meta.url);
const read = (path) => readFileSync(new URL(path, dist), 'utf8');
test('Offline download is identical to the static homepage', () => {
  const html = read('index.html');
  assert.equal(html, read('../BioModel-Index.html'));
  assert.doesNotMatch(html, /<script src=|<link rel="stylesheet"/);
  assert.ok(existsSync(new URL('overview.png', dist)));
});
test('Every published route has a distinct crawlable page, a canonical URL and a sitemap entry', () => {
  const ids = Object.keys(paths);
  assert.deepEqual(new Set(ids), new Set([...Object.keys(boards), 'sources', 'reliability']));
  const urls = Array.from(read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);
  assert.equal(read('sitemap.txt'), urls.join('\n') + '\n', 'One URL per line in XML order');
  assert.deepEqual(urls.sort(), ids.map(url).sort());
  assert.equal(new Set(urls).size, ids.length);
  const titles = new Set(),
    descriptions = new Set(),
    assets = new Set();
  for (const id of ids) {
    const html = read(paths[id] + 'index.html');
    assert.ok(html.includes(`<link rel="canonical" href="${url(id)}"`));
    assert.ok(html.includes(`<meta property="og:url" content="${url(id)}"`));
    assert.ok(html.includes(`<meta property="og:image" content="${base}overview.png"`));
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
    assert.equal(data.url, url(id));
    titles.add(data.name);
    descriptions.add(data.description);
    assert.ok(html.includes('<title>' + escapeHTML(data.name) + '</title>'));
    assert.ok(html.includes('name="description" content="' + escapeHTML(data.description) + '"'));
    const body = html.split('<body>')[1].split('<dialog')[0];
    assert.equal(body.match(/<h1>/g).length, 1);
    assert.doesNotMatch(body, /undefined|NaN/);
    for (const u of urls) assert.ok(body.includes('href="' + u + '"'), id + ' missing ' + u);
    for (const [, asset] of html.matchAll(/(?:src|href)="(\/biomodel-index\/index-[\w.]+)"/g))
      assets.add(asset.split('/').at(-1));
    const b = boards[id];
    if (!b) continue;
    const r = ranking(b, 0);
    assert.ok(body.includes(escapeHTML(b.url)));
    const rows = body
      .match(/<tbody>(.*?)<\/tbody>/s)[1]
      .split('<tr>')
      .slice(1);
    assert.equal(rows.length, b.rows.length, id);
    for (const [j, i] of r.order.entries()) {
      const cells = [
        r.ranks[i],
        b.rows[i][0],
        ...b.rows[i].slice(2).map((v) => r.score(v)),
        r.gap(r.gaps[i]),
      ];
      assert.equal(
        rows[j],
        cells.map((v) => '<td>' + escapeHTML(v) + '</td>').join('') + '</tr>',
        id,
      );
    }
  }
  assert.equal(titles.size, ids.length);
  assert.equal(descriptions.size, ids.length);
  assert.equal(assets.size, 2);
  for (const f of assets) {
    const content = read(f);
    if (f.endsWith('.js')) new Script(content);
  }
});
