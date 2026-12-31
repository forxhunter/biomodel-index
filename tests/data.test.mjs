import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import '../site/data.js';
import '../site/catalog.js';
import '../site/references.js';
import '../site/benchmarks.js';

const { boards, domains, tasks, resolution, directory, citations } = globalThis.BioModelIndex;
const https = (url) => assert.equal(new URL(url).protocol, 'https:', url);

test('All data are local and the browser script parses', () => {
  const html = readFileSync(new URL('../site/index.html', import.meta.url), 'utf8');
  const files = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(files, ['data.js', 'catalog.js', 'references.js', 'benchmarks.js', 'app.js']);
  for (const name of files) {
    const file = new URL('../site/' + name, import.meta.url);
    assert.ok(existsSync(file));
    new Script(readFileSync(file, 'utf8'));
  }
});
test('Every field has a board and each searchable task has a board', () => {
  assert.deepEqual(
    new Set(Object.values(boards).map((b) => b.group)),
    new Set(Object.keys(domains)),
  );
  assert.deepEqual(Object.keys(tasks).sort(), Object.keys(boards).sort());
  for (const [, , , url] of directory) https(url);
  for (const [, , url] of Object.values(citations)) https(url);
});
for (const [id, b] of Object.entries(boards)) {
  test(id + ' has labels, provenance, a consistent numeric schema and distinct entries', () => {
    https(b.url);
    assert.ok(citations[b.source] || b.source === 'BioTender');
    for (const pair of [b.title, b.note, b.metric, b.meta, tasks[id]])
      assert.ok(pair[0] && pair[1]);
    assert.ok(b.labels.length > 0 && b.rows.length > 0);
    assert.ok(Number.isInteger(b.digits) && b.digits >= 0);
    assert.equal(new Set(b.rows.map((r) => r[0])).size, b.rows.length);
    for (const [name, context, ...scores] of b.rows) {
      assert.ok(name.trim());
      assert.equal(typeof context, 'string');
      assert.equal(scores.length, b.labels.length, name);
      assert.ok(scores.every(Number.isFinite), name);
      if (b.unit === '%') assert.ok(scores.every((v) => v >= 0 && v <= 100));
    }
  });
}
test('Check source anchors and metric directions', () => {
  assert.equal(boards.fold.rows.find((r) => r[0] === 'AlphaFold 3')[2], 72.93);
  assert.equal(boards.gym.rows.length, 97);
  assert.deepEqual(
    boards.gym.labels.slice(0, 3).map((x) => x[0]),
    ['Average', 'Activity', 'Stability'],
  );
  for (const id of ['runtime', 'cellmse', 'celltime', 'cellram', 'caco'])
    assert.equal(boards[id].lower, true);
  assert.equal(boards.geneb.rows.length, 40);
});
test('Top sets agree with the reported summary', () => {
  assert.equal(resolution.length, 16);
  assert.equal(resolution.filter((r) => r[6] > 1).length, 12);
  for (const [, , units, lead, required, resolved, best, entrants] of resolution) {
    assert.ok(
      units > 0 &&
        lead >= 0 &&
        required > 0 &&
        resolved >= 0 &&
        resolved <= 9 &&
        best >= 1 &&
        best <= entrants,
    );
  }
  assert.equal(resolution[0][7], 96);
});

test('Supervised assays stay separate from zero-shot results', () => {
  const cv = boards.gymcv;
  assert.equal(cv.rows.length, 11);
  assert.deepEqual(cv.rows.find((r) => r[0] === 'Kermut').slice(2), [0.657, 0.745, 0.633, 0.593]);
  assert.deepEqual(
    cv.rows.find((r) => r[0] === 'One-Hot Encodings').slice(2),
    [0.221, 0.582, 0.022, 0.059],
  );
  for (const [, , average, random, modulo, contiguous] of cv.rows) {
    assert.ok(Math.abs(average - (random + modulo + contiguous) / 3) <= 0.001001);
  }
  assert.notEqual(cv.url, boards.gym.url);
});
test('RNAGym excludes the later cutoff, preserves failed-run denominators and keeps signed scores', () => {
  for (const [id, n, models] of [
    ['rnamono', 967, 8],
    ['rnamulti', 455, 5],
  ]) {
    const b = boards[id];
    assert.equal(b.rows.length, models);
    assert.equal(b.labels[0][0], 'ΔTM');
    assert.equal(!!b.lower, false);
    for (const [name, completion, dtm, tm] of b.rows) {
      assert.notEqual(name, 'Boltz-2');
      const [completed, total] = completion.split('/').map(Number);
      assert.ok(completed <= n && total === n);
      assert.ok(dtm < 0 && tm > 0 && tm <= 1);
    }
  }
  assert.equal(boards.rnamono.rows.find((r) => r[0] === 'RhoFold+')[1], '868/967');
  assert.equal(boards.rnamulti.rows[0][2], -0.09680244833217179);
});
test('PathoROB uses only the original cohort and keeps the source mean', () => {
  assert.equal(boards.pathorob.rows.length, 20);
  assert.deepEqual(boards.pathorob.rows[0], ['Virchow2', '', 0.861, 0.822, 0.806, 0.955]);
  for (const [name, , avg, tcga, cam, esca] of boards.pathorob.rows) {
    assert.ok(
      ![
        'METTLE 1.5',
        'Atlas 2',
        'RudolfV 2-S',
        'RudolfV 2',
        'RudolfV 2-B',
        'GenBio-PathFM',
        'H-optimus-1',
      ].includes(name),
    );
    assert.ok(Math.abs(avg - (tcga + cam + esca) / 3) <= 0.001001);
  }
});

const { ranking } = globalThis.BioModelIndex;
test('All metrics put the best observed performance first and share displayed ties', () => {
  for (const b of Object.values(boards)) {
    for (const [k] of b.labels.entries()) {
      const r = ranking(b, k);
      const values = b.rows.map((row) =>
        Number(
          row[k + 2].toLocaleString('en-US', {
            maximumFractionDigits: b.digits,
            useGrouping: false,
          }),
        ),
      );
      const sorted = [...values].sort((x, y) => (b.lower ? x - y : y - x));
      assert.deepEqual(
        r.order.map((i) => r.values[i]),
        sorted,
      );
      for (const [i, v] of values.entries()) {
        assert.equal(r.ranks[i], sorted.indexOf(v) + 1);
        assert.ok(Math.abs(r.gaps[i] - Math.abs(v - sorted[0])) < 1e-9);
      }
      const n = values.length;
      assert.ok(
        Math.abs(r.median - (sorted[Math.floor((n - 1) / 2)] + sorted[Math.floor(n / 2)]) / 2) <
          1e-9,
      );
    }
  }
});
test('Percentage points, error, negative scores and joint first place', () => {
  const fold = ranking(boards.fold, 0);
  assert.equal(fold.gap(fold.gaps[fold.order[1]]), '2.97 pp');
  assert.equal(fold.median, 68.39);
  const runtime = ranking(boards.runtime, 0);
  assert.equal(runtime.values[runtime.order[0]], 50);
  assert.equal(runtime.gap(runtime.gaps[runtime.order[1]]), '82 s');
  const b = {
    rows: [
      ['a', '', -0.1211],
      ['b', '', -0.1208],
      ['c', '', -0.152],
    ],
    digits: 3,
  };
  const r = ranking(b, 0);
  assert.deepEqual(r.ranks, [1, 1, 3]);
  assert.deepEqual(r.gaps, [0, 0, 0.031]);
  const singleton = ranking({ ...b, rows: b.rows.slice(0, 1) }, 0);
  assert.equal(singleton.median, -0.121);
});
