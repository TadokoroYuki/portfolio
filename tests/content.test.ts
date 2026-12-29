import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { getDictionary, isLocale, locales } from '../app/i18n';
import { isProject, projects, projectIds, sources } from '../app/data/evidence';
import { tracks, skillMapUpdatedOn, type Skill } from '../app/data/skill-map';
import { bytes, exampleBytes, acceptsSample, parameterNames, query } from '../app/data/examples';
import { getOrigin, origin, pagePath, pageMetadata, alternates } from '../app/seo';
import sitemap from '../app/sitemap';
import robots from '../app/robots';

const topics: Skill[] = tracks.flatMap<Skill>((track) => track.topics);

test('route guards reject unknown locales and prototype keys', () => {
  assert.ok(isLocale('en') && isLocale('ja'));
  for (const invalid of ['fr', 'JA', 'toString', '__proto__', '']) {
    assert.ok(!isLocale(invalid));
    assert.ok(!isProject(invalid));
  }
});

test('every project and skill has complete Japanese and English copy', () => {
  const ids = topics.map((topic) => topic.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const locale of locales) {
    const { work, skills } = getDictionary(locale);
    assert.deepEqual(Object.keys(work.cases).sort(), [...projectIds].sort());
    assert.deepEqual(Object.keys(skills.topics).sort(), [...ids].sort());
    assert.deepEqual(Object.keys(skills.tracks).sort(), tracks.map((t) => t.id).sort());
    assert.deepEqual(Object.keys(work.sources).sort(), Object.keys(sources).sort());
    for (const item of [...Object.values(work.cases), ...Object.values(skills.topics)]) {
      for (const text of Object.values(item)) assert.ok(text.trim().length > 0);
    }
  }
});

test('public work requires an attributable source, and other states carry no proof', () => {
  for (const topic of topics) {
    if (topic.status === 'publicWork') assert.ok(sources[topic.source]);
    else assert.ok(!Object.hasOwn(topic, 'source'));
  }
  for (const track of tracks)
    assert.ok(track.topics.some((topic) => topic.status === 'publicWork'));
  const evidence = Object.values(sources);
  assert.equal(new Set(evidence.map((proof) => proof.href)).size, evidence.length);
  for (const proof of evidence) {
    const url = new URL(proof.href);
    assert.equal(url.origin, 'https://github.com');
    assert.match(
      url.pathname,
      proof.kind === 'pr' ? /^\/[^/]+\/[^/]+\/pull\/\d+$/ : /\/commit\/[a-f0-9]{40}$/
    );
    assert.equal(new Date(proof.date).toISOString().slice(0, 10), proof.date);
    assert.ok(proof.date <= skillMapUpdatedOn);
  }
  for (const project of Object.values(projects)) {
    assert.equal(sources[project.primary].kind, 'pr');
    assert.ok(existsSync('public/art/' + project.art + '.svg'));
  }
});

test('source registry retains verified primary contributions and their UTC dates', () => {
  const expected = [
    ['binary', 'Vinzent03/obsidian-git', 1090, '2026-05-28'],
    ['getAll', 'mdn/translated-content', 40976, '2026-12-11'],
    ['contract', 'TadokoroYuki/konbini-navi', 9, '2026-03-19'],
    ['handlers', 'TadokoroYuki/konbini-navi', 11, '2026-03-19'],
    ['localDate', 'TadokoroYuki/konbini-navi', 80, '2026-03-20'],
    ['e2e', 'TadokoroYuki/konbini-navi', 125, '2026-03-20'],
    ['guide', 'TadokoroYuki/konbini-navi', 135, '2026-03-21'],
    ['webDialog', 'TadokoroYuki/konbini-navi', 151, '2026-03-21'],
    ['fonts', 'TadokoroYuki/konbini-navi', 152, '2026-03-21'],
  ] as const;
  assert.equal(
    sources.locales.href,
    'https://github.com/TadokoroYuki/portfolio/commit/7b1e7a6ad4ec3d15457e7c62af763e83ff2c977a'
  );
  assert.equal(sources.locales.date, '2026-07-02');
  for (const [id, repo, num, date] of expected) {
    assert.equal(sources[id].href, `https://github.com/${repo}/pull/${num}`);
    assert.equal(sources[id].date, date);
  }
});

test('each interactive example uses a published source from its project', () => {
  const examples = topics.filter((topic) => 'demo' in topic);
  assert.deepEqual(examples.map((topic) => topic.demo).sort(), [...projectIds].sort());
  for (const topic of examples) {
    const project = projects[topic.demo];
    const refs: string[] = [project.primary, ...project.related];
    assert.ok(refs.includes(topic.source));
  }
});

test('partial buffer writes do not retain the neighboring bytes', () => {
  const middle = exampleBytes(0);
  assert.deepEqual(middle, bytes.slice(2, 6));
  assert.equal(middle.buffer.byteLength, 4);
  assert.deepEqual(exampleBytes(1), bytes.slice(0, 2));
  assert.deepEqual(exampleBytes(2), bytes);
});

test('getAll distinguishes absent, empty, and repeated parameters', () => {
  assert.deepEqual(
    parameterNames.map((key) => new URLSearchParams(query).getAll(key)),
    [[], [''], ['web', 'api']]
  );
});

test('meal example rejects the three invalid samples before product lookup', () => {
  assert.deepEqual([0, 1, 2, 3].map(acceptsSample), [false, false, false, true]);
});

test('one origin drives metadata, sitemap and robots, with consistent override priority', () => {
  assert.equal(
    getOrigin('https://public.example/', 'https://old.example'),
    'https://public.example'
  );
  assert.equal(getOrigin('', 'https://fallback.example/'), 'https://fallback.example');
  for (const bad of [
    'ftp://invalid.example',
    'https://example.com/ja',
    'https://example.com?a=x',
    'not a URL',
  ])
    assert.throws(() => getOrigin(bad));
  assert.equal(robots().sitemap, origin + '/sitemap.xml');
  const routes = sitemap();
  const canonical = new Set<string>();
  for (const locale of locales) {
    for (const id of [undefined, ...projectIds]) {
      const meta = pageMetadata(locale, id);
      const url = origin + pagePath(locale, id);
      canonical.add(url);
      assert.equal(meta.alternates?.canonical, url);
      assert.deepEqual(meta.alternates?.languages, alternates(id));
      assert.equal(meta.openGraph?.url, url);
      assert.equal(meta.title, meta.twitter?.title);
      assert.equal(meta.title, meta.openGraph?.title);
      assert.deepEqual(
        routes.find((entry) => entry.url === url)?.alternates?.languages,
        alternates(id)
      );
    }
  }
  assert.equal(routes.length, canonical.size);
  assert.ok(!canonical.has(origin + '/'));
});
