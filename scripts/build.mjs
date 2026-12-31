// The single-file preview can be opened offline, including its locally licensed fonts.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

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
if (scripts.length !== 4 || html.includes('assets/'))
  throw Error('Check the list of embedded assets');
html +=
  '\n<!--\n' + readFileSync(resolve(root, 'LICENSE'), 'utf8').replaceAll('--', '- -') + '\n-->\n';
html +=
  '\n<!-- Inter font notices\n' +
  text('assets/inter-license.txt').replaceAll('--', '- -') +
  '\n-->\n';
html += '\n<!--\n' + text('assets/table-notices.txt').replaceAll('--', '- -') + '\n-->\n';
writeFileSync(resolve(root, 'BioModel-Index.html'), html);
