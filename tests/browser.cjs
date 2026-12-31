const { chromium } = require('playwright'),
  assert = require('assert/strict'),
  fs = require('fs');
(async () => {
  const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  try {
    const p = await browser.newPage({ locale: 'en-US', viewport: { width: 1280, height: 800 } });
    p.setDefaultTimeout(5000);
    let errors = [],
      passes = 0,
      counts = 0,
      acc = [];
    p.on('pageerror', (e) => {
      errors.push(e.message);
      console.log('JS ERROR', e.message);
    });
    const root = require('node:path').resolve(__dirname, '..'),
      url =
        'file://' +
        root +
        (process.argv[2] === 'single' ? '/BioModel-Index.html' : '/site/index.html');
    const action = (a) => '[data-do="' + a + '"]',
      click = (a) => p.locator(action(a)).first().click(),
      expect = (t, label) => {
        assert(t, label);
        passes++;
      };
    const go = async (hash) => {
      await p.goto(url + '#' + hash);
      await p.waitForTimeout(55);
      await p.waitForSelector('h1');
    };
    const qa = async (name) => {
      if (!(await p.evaluate(() => !!window.axe)))
        await p.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
      let k = await p.evaluate(async () => {
        const r = await axe.run({
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] },
        });
        return r.violations.map((z) => [z.id, z.nodes.length, z.nodes[0]?.target[0]]);
      });
      acc.push([name, k]);
      if (k.length) console.log(name, k);
    };
    await go('boards/fold');
    await qa('leaderboard');
    expect(
      (await p.locator('.score-summary').innerText()).includes('2.97 pp'),
      'percentage point lead',
    );
    expect(
      (await p.locator('.score-summary').innerText()).includes('68.39%'),
      'median over all entries',
    );
    await p.keyboard.press('Tab');
    await p.keyboard.press('Enter');
    expect(await p.evaluate(() => document.activeElement.id === 'main'), 'skip link');
    await p.keyboard.press('Control+k');
    expect(await p.evaluate(() => document.activeElement.id === 'find'), 'keyboard search');
    await p.keyboard.press('Escape');
    await go('boards/unknown?q=a%26b&m=44&sort=9&compare=abc&page=9');
    expect(
      await p.evaluate(() => key === 'fold' && sort === 0 && slice === 0 && chosen.length === 0),
      'invalid route',
    );
    await go('boards/fold');
    await click('search');
    await p.fill('#find', '突变');
    await p.locator('#matches a').first().click();
    await p.waitForSelector('#more');
    expect(p.url().endsWith('gym'), 'task search');
    await click('more');
    expect((await p.locator('tbody tr').count()) === 36, 'more');
    await click('next');
    expect(p.url().includes('page=2'), 'paging');
    await p.reload();
    expect(
      await p
        .locator('.pager')
        .innerText()
        .then((t) => t.includes('7–12')),
      'restore page',
    );
    expect((await p.locator('.rank tbody tr').count()) === 36, 'restore expanded list');
    await click('prev');
    await p.fill('#filter', 'ESM');
    await p.reload();
    expect((await p.inputValue('#filter')) === 'ESM', 'restore search');
    await p.fill('#filter', '<script>unknown');
    expect((await p.locator('.empty').count()) >= 1, 'empty');
    expect(await p.locator(action('csv')).isDisabled(), 'empty CSV disabled');
    await click('reset');
    await click('boardmenu');
    await p.locator('#matches a[href="#boards/fold"]').click();
    await p.waitForURL('**#boards/fold');
    await p.waitForTimeout(100);
    await click('mode:grid');
    expect((await p.locator('.heat button').count()) === 27, 'heatmap');
    await p.reload();
    expect((await p.locator('.heat').count()) === 1, 'restore grid');
    await click('mode:bars');
    await click('full');
    expect((await p.locator('dialog .bar').count()) === 18, 'full');
    await p.keyboard.press('Escape');
    await click('metrics');
    expect((await p.locator('[data-m]:disabled').count()) === 2, 'max three');
    await p.locator('[data-m="1"]').uncheck();
    await p.locator('[data-m="3"]').check();
    await click('apply');
    expect(p.url().includes('m=0%2C2%2C3'), 'restore metrics');
    await click('sort:2');
    await click('sort:2');
    await p.reload();
    expect(
      (await p.locator('.rank tbody .model').first().innerText()).includes('AlphaFold 3'),
      'selecting the same metric keeps the best entry first',
    );
    await p.locator('tr label').first().click();
    expect(!(await p.locator('dialog').isVisible()), 'checkbox target');
    await p.locator('tr label').first().click();
    await click('choose:0');
    await click('choose:1');
    await click('choose:2');
    await click('choose:3');
    expect(await p.locator('[data-do="choose:4"]').isDisabled(), 'four maximum');
    await click('choose:2');
    await click('choose:3');
    await click('compare');
    expect(
      (await p.locator('dialog .comparetable tbody tr').count()) === 5,
      'compare all measures',
    );
    await click('clear');
    expect((await p.locator('.rank :checked').count()) === 0, 'clear');
    await click('compare');
    await p.locator('dialog [data-do="choose:0"]').check();
    await p.locator('dialog [data-do="choose:1"]').check();
    await p.locator('dialog [data-do="compare"]').click();
    await qa('comparison');
    await click('close');
    await p.locator('tbody tr td:nth-child(4)').first().click();
    expect((await p.locator('dialog[open] tr').count()) === 6, 'click row');
    await click('close');
    await click('method');
    expect((await p.locator('dialog a').count()) >= 2, 'references');
    await click('close');
    const down = p.waitForEvent('download');
    await click('csv');
    let d = await down;
    let content = fs.readFileSync(await d.path(), 'utf8');
    expect(
      content.includes('72.93') &&
        content.includes('10.1038') &&
        content.trim().split('\n').length === 7,
      'csv',
    );
    await click('lang');
    expect((await p.locator('html').getAttribute('lang')) === 'zh-CN', 'lang');
    await click('lang');
    for (const [id, query, leader, rows, score] of [
      ['gymcv', 'Kermut', 'Kermut', 11, '0.657'],
      ['rnamono', 'RNA 单体的三维结构', 'Protenix-v1', 8, '-0.10821418794717888'],
      ['rnamulti', '多聚体中的 RNA', 'AlphaFold 3', 5, '-0.09680244833217179'],
      ['pathorob', 'PathoROB', 'Virchow2', 20, '0.861'],
    ]) {
      await click('search');
      await p.fill('#find', query);
      await p.locator('#matches a[href="#boards/' + id + '"]').click();
      await p.waitForURL('**#boards/' + id);
      await p.waitForFunction((id) => key === id, id);
      expect(
        (await p.locator('.rank tbody .model').first().innerText()).includes(leader),
        id + ' sort order',
      );
      const file = p.waitForEvent('download');
      await click('csv');
      const exported = fs.readFileSync(await (await file).path(), 'utf8');
      expect(
        exported.trim().split('\n').length === rows + 1 &&
          exported.includes(score) &&
          exported.includes('/blob/'),
        id + ' CSV provenance',
      );
      if (id === 'rnamono') {
        await qa('RNA monomer');
        await click('next');
        expect((await p.locator('.plot .negative').count()) === 2, 'last RNA page');
        await click('prev');
        await click('sort:0');
        expect(
          (await p.locator('.rank tbody .model').first().innerText()).includes('Protenix-v1'),
          'the least negative score stays first',
        );
      }
    }
    await go('boards/runtime?order=reverse');
    expect(
      (await p.locator('.rank tbody .model').first().innerText()).includes('ESMCFold2-Fast'),
      'low duration first',
    );
    expect((await p.locator('.score-summary').innerText()).includes('82 s'), 'absolute time lead');
    await go('boards/gym');
    expect(
      (await p.locator('.score-summary').innerText()).includes('2 tied for first'),
      'joint leaders',
    );
    await p.fill('#filter', 'ESM');
    expect(
      (await p.locator('.score-summary').innerText()).includes('97 entries'),
      'filter keeps population',
    );
    await go('boards/hest');
    await click('sort:1');
    expect((await p.locator('.score-summary .scope dt').innerText()) === 'IDC', 'full metric name');
    await go('reliability');
    await qa('reliability');
    await click('rel:4');
    await p.reload();
    expect((await p.locator('#relInfo').innerText()).includes('CASP16'), 'reliability');

    await go('sources');
    await qa('sources');
    await p.click('summary');
    expect((await p.locator('.directories a').count()) >= 20, 'sources');
    const routeList = await p.evaluate(() =>
      Object.keys(boards)
        .map((k) => 'boards/' + k)
        .concat('reliability', 'sources'),
    );
    for (let w of [1440, 1280, 1024, 768, 390]) {
      await p.setViewportSize({ width: w, height: w === 390 ? 844 : 864 });
      for (let lang of ['en', 'zh']) {
        if (!(await p.evaluate((l) => document.documentElement.lang.startsWith(l), lang)))
          await click('lang');
        for (let k of routeList) {
          await go(k);
          let result = await p.evaluate(() => {
            let flags = [];
            if (document.documentElement.scrollWidth > window.innerWidth)
              flags.push('page overflow');
            if (document.body.innerText.match(/undefined|NaN/)) flags.push('undefined');
            if (view === 'boards') {
              if (
                !board.rows.every(
                  (row) =>
                    row.length === board.labels.length + 2 && row.slice(2).every(Number.isFinite),
                )
              )
                flags.push('schema');
              let boxes = [...document.querySelectorAll('.group .bar b')]
                .map((n) => n.getBoundingClientRect())
                .filter((r) => r.width > 0);
              if (
                boxes
                  .slice(1)
                  .some(
                    (r, j) =>
                      boxes[j].right > r.left + 1 &&
                      boxes[j].bottom > r.top &&
                      boxes[j].top < r.bottom,
                  )
              )
                flags.push('overlap');
              if (document.querySelector('.chartbody').getBoundingClientRect().height < 100)
                flags.push('invisible chart');
            }
            if (
              ![...document.querySelectorAll('button,a,input,select')].every(
                (el) =>
                  el.textContent.trim() || el.getAttribute('aria-label') || el.closest('label'),
              )
            )
              flags.push('missing label');
            return flags;
          });
          if (result.length) console.log(w, lang, k, result);
          counts++;
          if (result.length) errors.push([w, lang, k, result]);
        }
      }
    }
    await go('boards/fold');
    await qa('mobile');
    await click('menu');
    await p.locator('dialog a[href="#sources"]').click();
    expect(p.url().endsWith('#sources'), 'nav');
    await go('boards/fold');
    await p.selectOption('#field', 'rna');
    await p.waitForTimeout(150);
    expect(p.url().includes('mrna'), 'domain');
    console.log({ passes, counts, errors: errors.length, acc: acc.map(([a, b]) => [a, b.length]) });
    if (errors.length || acc.some(([n, v]) => v.length)) process.exitCode = 1;
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
