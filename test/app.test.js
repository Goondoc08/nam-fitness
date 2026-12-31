/* No packages: run with `node --test`. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

test('the app and the service worker share one version', () => {
  const app = /^const APP_VERSION = '(\d+\.\d+\.\d+)';/m.exec(read('index.html'))[1];
  const sw = /^const CACHE = 'nam-v(\d+\.\d+\.\d+)';/m.exec(read('sw.js'))[1];
  assert.equal(sw, app);
});

test('every script parses', () => {
  const scripts = [...read('index.html').matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.ok(scripts.length > 0);
  for (const [, code] of scripts) new vm.Script(code);
  new vm.Script(read('sw.js'));
});

/* The page is public. Words that only belong in the private details (docs/private-details.md). */
test('nothing private is published', () => {
  for (const f of ['index.html', 'sw.js', 'manifest.json'])
    assert.doesNotMatch(read(f), /chloe|clark|nicholas|cpap|apnea|glp-?1|pearland|paramedic|spreadsheets\/d\/\w|['"][\w-]{44}['"]|sk-ant-\w|AIza\w/i, f);
});
