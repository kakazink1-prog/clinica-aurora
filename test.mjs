// Confere links, âncoras, recursos externos e pontos de segurança. Uso: node build.mjs && node test.mjs
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const site = join(dirname(fileURLToPath(import.meta.url)), 'site');
const read = (f) => readFileSync(join(site, f), 'utf8');
const pages = readdirSync(site).filter((f) => f.endsWith('.html'));
assert.equal(pages.length, 6);
let links = 0;
for (const file of pages) {
  const html = read(file);
  assert.equal(html.match(/<h1\b/g).length, 1, `${file}: um h1`);
  assert.doesNotMatch(html, /\sstyle=|<script>|lorem ipsum|href="(https?:|\/\/)|src="(https?:|\/\/)/i, file);
  for (const [, ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const [path, hash] = ref.split('#');
    const target = path || file;
    assert.ok(existsSync(join(site, target)), `${file}: ${ref}`);
    if (hash) assert.match(read(target), new RegExp(`id="${hash}"`), `${file}: ${ref}`);
    links += 1;
  }
}
assert.doesNotMatch(read('assets/main.js'), /fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|document\.cookie|innerHTML|\beval\(/);
console.log(`ok: ${pages.length} páginas, ${links} referências`);
