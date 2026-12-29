import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const html = readFileSync('.next/server/app/index.html', 'utf8');
const head = html.split('</head>')[0];
const tags = [...head.matchAll(/<meta\b[^>]+>/g)].map(([tag]) => tag);

function meta(key) {
  const matches = tags.filter((tag) =>
    ['property', 'name'].some((attr) => tag.includes(`${attr}="${key}"`))
  );
  assert.equal(matches.length, 1, key);
  const value = matches[0].match(/content="([^"]+)"/)?.[1];
  assert.ok(value, key);
  return value;
}

test('the English homepage is indexable and the 404 is excluded', () => {
  assert.match(html, /<html\b[^>]*lang="en"/);
  assert.match(
    head,
    /<title>Vitaliy Smirnov · Fullstack product engineer · VintlGvard<\/title>/
  );
  assert.doesNotMatch(meta('robots'), /noindex/i);
  assert.equal(meta('og:url'), 'https://vintlgvard.com');
  assert.ok(head.includes(`rel="canonical" href="${meta('og:url')}"`));
  assert.match(
    readFileSync('.next/server/app/_not-found.html', 'utf8'),
    /name="robots" content="noindex"/
  );
});

test('Open Graph and X use the same accessible, full-size PNG', () => {
  assert.equal(meta('twitter:card'), 'summary_large_image');
  assert.equal(meta('og:image'), meta('twitter:image'));
  assert.equal(meta('og:image:alt'), meta('twitter:image:alt'));
  const image = new URL(meta('og:image'));
  assert.equal(image.origin, meta('og:url'));
  const png = readFileSync(`public${image.pathname}`);
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
  assert.equal(meta('og:image:width'), '1200');
  assert.equal(meta('og:image:height'), '630');
});

test('the profile connects the site, author and rendered projects', () => {
  const schemas = [
    ...html.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g
    ),
  ].map(([, json]) => JSON.parse(json));
  const site = schemas.find((item) => item['@type'] === 'WebSite');
  const profile = schemas.find((item) => item['@type'] === 'ProfilePage');
  assert.equal(profile.isPartOf['@id'], site['@id']);
  assert.equal(profile.mainEntity['@type'], 'Person');
  assert.equal(profile.mainEntity.name, meta('author'));
  assert.equal(profile.primaryImageOfPage.url, meta('og:image'));
  assert.ok(profile.mentions.length > 0);
  for (const work of profile.mentions) {
    assert.equal(work.author['@id'], profile.mainEntity['@id']);
    assert.ok(html.includes(`id="${new URL(work.url).hash.slice(1)}"`));
    assert.ok(html.includes(`href="${work.codeRepository}"`));
  }
});
