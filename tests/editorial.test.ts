import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { lookNotes, photos, scenes, categories } from '../src/data/photos.ts';
import { services } from '../src/data/services.ts';
import { steps } from '../src/data/finder.ts';
import { recommend } from '../src/lib/recommend.ts';

test('All reference, service and selection photos have a local asset', () => {
  const ids = new Set(photos.map((p) => p.id));
  assert.equal(ids.size, photos.length);
  for (const photo of photos) {
    assert.ok(categories[photo.category]);
    assert.ok(photo.alt && lookNotes[photo.id].ask);
  }
  for (const step of steps) {
    assert.equal(step.images.length, step.choices.length);
    for (const id of step.images) assert.ok(ids.has(id));
  }
  for (const item of services) assert.ok(scenes[item.image] && item.tip);
  for (const id of [
    ...ids,
    ...Object.keys(scenes),
    'craft-sm',
    'hero-sm',
    'campaign-sm',
    'campaign-mobile',
  ]) {
    assert.ok(existsSync('public/photos/' + id + '.webp'), id);
  }
});
test('Style Lab responds to changes in length, texture, upkeep, fade and beard', () => {
  const original = [1, 0, 0, 0, 1];
  const base = recommend(original);
  for (const [i, value] of [2, 2, 2, 1].entries()) {
    const variant = original.slice();
    variant[i] = value;
    assert.notEqual(recommend(variant).title, base.title);
  }
  const beard = recommend([1, 0, 0, 0, 0]);
  assert.notEqual(beard.notes, base.notes);
  assert.equal(beard.refs.at(-1)?.id, 'beard');
});
test('A shared reference for the top and sides is only shown once', () => {
  const card = recommend([0, 1, 2, 0, 1]);
  assert.deepEqual(
    card.refs.map((r) => r.id),
    ['high'],
  );
});
