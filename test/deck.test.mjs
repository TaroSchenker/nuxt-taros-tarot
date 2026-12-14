import test from 'node:test';
import assert from 'node:assert/strict';
import moduleEntry from '../src/module.mjs';
import {
  drawTarotSpread,
  fetchLiveTarotCard,
  getDailyTarotCard,
  getTarotDeck,
  lookupTarotCard,
} from '../src/runtime/deck.mjs';
import { useTarotCard } from '../src/runtime/composables/useTarotCard.mjs';

test('deck contains all 78 unique Rider-Waite-Smith cards', () => {
  const cards = getTarotDeck();
  assert.equal(cards.length, 78);
  assert.equal(new Set(cards.map((c) => c.slug)).size, 78);
  assert.equal(getTarotDeck({ arcana: 'major' }).length, 22);
  assert.equal(getTarotDeck({ suit: 'wands' }).length, 14);
});

test('getDailyTarotCard is SSR-deterministic for any UTC date', () => {
  assert.deepEqual(getDailyTarotCard('2026-12-14', true), getDailyTarotCard('2026-12-14', true));
  assert.equal(getDailyTarotCard('2026-12-14', false).orientation, 'upright');
});

test('drawTarotSpread draws unique cards and lookupTarotCard normalizes queries', () => {
  const spread = drawTarotSpread(3, true, 'nuxt-seed');
  assert.equal(spread.length, 3);
  assert.equal(new Set(spread.map((d) => d.card.slug)).size, 3);
  assert.equal(lookupTarotCard('3 of cups')?.slug, 'three-of-cups');
  assert.equal(lookupTarotCard('../etc/passwd'), null);
});

test('fetchLiveTarotCard rejects invalid slugs before network call', async () => {
  await assert.rejects(() => fetchLiveTarotCard('../etc/passwd'), /Unknown tarot card/);
});

test('Nuxt module hooks register composables and components directories', () => {
  const hooks = {};
  const fakeNuxt = {
    options: {},
    hooks: true,
    hook(name, fn) { hooks[name] = fn; },
  };
  moduleEntry({ theme: 'parchment' }, fakeNuxt);
  assert.equal(fakeNuxt.options.runtimeConfig.public.tarosTarot.theme, 'parchment');
  const importDirs = [];
  const compDirs = [];
  hooks['imports:dirs'](importDirs);
  hooks['components:dirs'](compDirs);
  assert.equal(importDirs.length, 1);
  assert.equal(compDirs.length, 1);
  assert.equal(useTarotCard().lookupCard('The Star')?.slug, 'the-star');
});
