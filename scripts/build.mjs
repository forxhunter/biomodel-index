// The single-file preview can be opened offline, including its locally licensed fonts.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { createHash } from 'node:crypto';
import { renderPage, sitemap, url } from './pages.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const input = resolve(root, 'site');
const text = (path) => readFileSync(resolve(input, path), 'utf8');
const uri = (path, mime) =>
  'data:' + mime + ';base64,' + readFileSync(resolve(input, path)).toString('base64');
const mark = uri('assets/mark.svg', 'image/svg+xml');
const css = text('style.css').replace(
  /url\(['"]?(assets\/[\w-]+\.woff2)['"]?\)/g,
  (_, path) => 'url("' + uri(path, 'font/woff2') + '")',
);
const scripts = [];
let html = text('index.html')
  .replace(/<link\s+rel="preload"[\s\S]*?>/g, '')
  .replace(/<link\s+rel="stylesheet"[\s\S]*?>/, () => '<style>' + css + '</style>')
  .replace(/<script\s+src="([a-z]+\.js)"[^>]*><\/script>/g, (_, path) => {
    scripts.push('<script>' + text(path).replace(/<\/script/gi, '<\\/script') + '</script>');
    return '';
  })
  .replace('</body>', () => scripts.join('\n') + '\n</body>')
  .replaceAll('assets/mark.svg', mark);
if (scripts.length !== 5 || html.includes('assets/'))
  throw Error('Check the list of embedded assets');
html +=
  '\n<!--\n' + readFileSync(resolve(root, 'LICENSE'), 'utf8').replaceAll('--', '- -') + '\n-->\n';
html +=
  '\n<!-- Inter font notices\n' +
  text('assets/inter-license.txt').replaceAll('--', '- -') +
  '\n-->\n';
html += '\n<!--\n' + text('assets/table-notices.txt').replaceAll('--', '- -') + '\n-->\n';
const home = renderPage(html, 'fold');
writeFileSync(resolve(root, 'BioModel-Index.html'), home);
if (process.argv.includes('--pages')) {
  const { base, paths } = globalThis.BioModelIndex;
  const dist = resolve(root, '_site');
  mkdirSync(dist, { recursive: true });
  const shared = (name, ext, content) => {
    const digest = createHash('sha256').update(content).digest('hex').slice(0, 16);
    const file = name + '-' + digest + '.' + ext;
    writeFileSync(resolve(dist, file), content);
    return new URL(base).pathname + file;
  };
  // Subsequent visits share the cached scripts and fonts. The homepage
  // remains byte-for-byte identical to the single-file download.
  const style = shared('index', 'css', css);
  const script = shared(
    'index',
    'js',
    scripts
      .map((s) => s.slice(8, -9))
      .join('\n;\n')
      .replaceAll('assets/mark.svg', mark),
  );
  const subpage = html
    .replace(/<style>[\s\S]*?<\/style>/, () => `<link rel="stylesheet" href="${style}">`)
    .replace(/<script>[\s\S]*?<\/body>/, () => `<script src="${script}"></script></body>`);
  for (const [id, path] of Object.entries(paths)) {
    if (!/^(?:[a-z0-9-]+\/)*$/.test(path)) throw Error('Invalid path for ' + id);
    const dir = resolve(dist, path);
    mkdirSync(dir, { recursive: true });
    writeFileSync(resolve(dir, 'index.html'), id === 'fold' ? home : renderPage(subpage, id));
  }
  writeFileSync(resolve(dist, 'sitemap.xml'), sitemap);
  writeFileSync(resolve(dist, 'sitemap.txt'), Object.keys(paths).map(url).join('\n') + '\n');
  copyFileSync(resolve(root, 'docs/overview.png'), resolve(dist, 'overview.png'));
}
