import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { sources } from '../app/data/evidence';

const docs = [
  'README.md',
  ...readdirSync('docs')
    .filter((name) => name.endsWith('.md'))
    .map((name) => 'docs/' + name),
];

test('local links in the README and current guides point to existing files', () => {
  for (const file of docs) {
    const body = readFileSync(file, 'utf8');
    for (const [, link] of body.matchAll(/\]\(([^)\s]+)\)/gu)) {
      if (link.startsWith('#') || /^https?:\/\//.test(link)) continue;
      const path = resolve(dirname(file), decodeURIComponent(link.split('#')[0]));
      assert.ok(existsSync(path), file + ' points to missing ' + link);
    }
  }
});

test('the source guide lists every contribution in the registry', () => {
  const guide = readFileSync('docs/REFERENCE.md', 'utf8');
  for (const { href } of Object.values(sources)) {
    assert.ok(guide.includes('](' + href + ')'), 'Missing source in reference guide: ' + href);
  }
});
