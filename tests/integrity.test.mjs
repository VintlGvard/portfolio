import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { en } from '../lib/dictionaries/en.ts';
import { ru } from '../lib/dictionaries/ru.ts';
import { PROJECTS } from '../lib/projects.ts';
import { TECH_ICONS } from '../lib/tech-icons.ts';

test('dictionaries: structural parity between EN and RU', () => {
  const enKeys = Object.keys(en).sort();
  const ruKeys = Object.keys(ru).sort();
  assert.deepEqual(enKeys, ruKeys);
  assert.equal(en.nav.length, ru.nav.length);
  assert.equal(en.skills.categories.length, ru.skills.categories.length);
  assert.equal(en.info.points.length, ru.info.points.length);
  assert.equal(en.hero.words.length, ru.hero.words.length);
  assert.deepEqual(Object.keys(en.contact.cards).sort(), Object.keys(ru.contact.cards).sort());
  assert.ok(en.info.protocols.length > 0 && ru.info.protocols.length > 0);
});

test('projects: schema invariants and status-bound link validity', () => {
  assert.ok(PROJECTS.length > 0);
  for (const p of PROJECTS) {
    assert.match(p.id, /^\d{2}$/);
    assert.ok(p.title.en.trim().length > 0);
    assert.ok(p.title.ru.trim().length > 0);
    assert.ok(p.desc.en.trim().length > 0);
    assert.ok(p.desc.ru.trim().length > 0);
    if (p.status === 'live') {
      assert.ok(p.link.startsWith('https://'));
    } else {
      assert.ok(p.link === '#' || p.link.startsWith('https://'));
    }
  }
});

test('tech icons: every entry points to an existing SVG with unique slug', () => {
  assert.ok(TECH_ICONS.length > 0);
  const slugs = new Set();
  const referencedFiles = new Set();

  for (const icon of TECH_ICONS) {
    assert.ok(icon.slug.trim().length > 0);
    assert.ok(icon.title.trim().length > 0);
    assert.ok(!slugs.has(icon.slug), `duplicate slug: ${icon.slug}`);
    slugs.add(icon.slug);

    assert.ok(icon.src.startsWith('/icons/tech/'));
    const diskPath = join(process.cwd(), 'public', icon.src.slice(1));
    assert.ok(existsSync(diskPath), `missing icon asset: ${diskPath}`);
    referencedFiles.add(icon.src.replace('/icons/tech/', ''));
  }

  const diskFiles = readdirSync(join(process.cwd(), 'public/icons/tech'));
  for (const file of diskFiles) {
    assert.ok(referencedFiles.has(file), `unreferenced icon file: ${file}`);
  }
});
