import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = fileURLToPath(new URL('../', import.meta.url));
const html = readFileSync(resolve(root, 'index.html'), 'utf8');
const app = readFileSync(resolve(root, 'js/app.js'), 'utf8');
for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  assert.ok(existsSync(resolve(root, match[1])), 'Missing file: ' + match[1]);
}
for (let i = 0; i < 4; i++) {
  assert.ok(existsSync(resolve(root, 'assets/p' + i + '.jpg')));
}
assert.ok(app.includes('function verifyRecord'));
assert.ok(app.includes('function verifyOTP'));
for (const name of ['base', 'blue', 'access', 'aeris']) {
  const css = readFileSync(resolve(root, 'css', name + '.css'), 'utf8');
  for (const match of css.matchAll(/url\(([^)]+)\)/g)) {
    const url = match[1].replace(/^["']|["']$/g, '');
    if (/^(data:|https?:|#)/.test(url)) continue;
    assert.ok(existsSync(resolve(root, 'css', url)), 'Missing CSS asset: ' + url);
  }
}
console.log('Project file checks passed.');
