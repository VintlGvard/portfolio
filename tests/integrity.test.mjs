import test from 'node:test';
import assert from 'node:assert/strict';
import { en } from '../lib/dictionaries/en.ts';
import { ru } from '../lib/dictionaries/ru.ts';
import { PROJECTS } from '../lib/projects.ts';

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
