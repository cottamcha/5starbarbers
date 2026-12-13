import { test } from 'node:test';
import assert from 'node:assert/strict';
import { schedule } from '../src/lib/hours.ts';
import { steps } from '../src/data/finder.ts';
import { recommend } from '../src/lib/recommend.ts';
import { existsSync } from 'node:fs';

test('Opening is inclusive, closing is exclusive', () => {
  const day = '2026-12-14T';
  assert.equal(schedule(new Date(day + '08:59:59Z')).open, false);
  assert.equal(schedule(new Date(day + '09:00:00Z')).open, true);
  assert.equal(schedule(new Date(day + '18:59:59Z')).open, true);
  assert.equal(schedule(new Date(day + '19:00:00Z')).open, false);
});
test('Weekends and British Summer Time', () => {
  assert.equal(schedule(new Date('2026-07-04T06:30Z')).open, true);
  assert.equal(schedule(new Date('2026-07-05T08:29Z')).open, false);
  assert.equal(schedule(new Date('2026-07-05T08:30Z')).open, true);
  assert.equal(schedule(new Date('2026-07-05T16:30Z')).open, false);
  assert.equal(schedule(new Date('2026-07-05T23:45Z')).week[0].name, 'Monday');
});
test('Spring and autumn clock changes use the local date for every row', () => {
  for (const [date, instant] of [
    ['2026-03-29', '08:30'],
    ['2026-10-25', '09:30'],
  ]) {
    const result = schedule(new Date(date + 'T' + instant + 'Z'));
    assert.equal(result.open, true);
    assert.equal(result.week[0].key, date);
    assert.equal(result.week[1].name, 'Monday');
  }
});
test('A closed holiday is skipped and a shorter day respected', () => {
  const special = { '2026-12-25': null, '2026-12-26': ['10:00', '13:00'] as const };
  assert.equal(schedule(new Date('2026-12-24T21:00Z'), special).note, 'Opens Saturday at 10:00');
  assert.equal(schedule(new Date('2026-12-25T12:00Z'), special).open, false);
  assert.equal(schedule(new Date('2026-12-26T12:59Z'), special).open, true);
  assert.equal(schedule(new Date('2026-12-26T13:00Z'), special).open, false);
});
test('All Cut Finder routes give a usable card with real local image files', () => {
  const inputs = steps.reduce<number[][]>(
    (rows, s) => rows.flatMap((r) => s.choices.map((_, i) => [...r, i])),
    [[]],
  );
  assert.equal(inputs.length, 480);
  for (const input of inputs) {
    const card = recommend(input);
    assert.equal(card.choices.length, 5);
    assert.ok(card.title.endsWith(card.choices[2][1].toLowerCase()));
    assert.equal(
      card.refs.some((r) => r.id === 'beard'),
      input[4] === 0,
    );
    assert.ok(card.refs.length >= 1 && card.refs.length <= 3);
    for (const photo of card.refs) assert.ok(existsSync('public/photos/' + photo.id + '.webp'));
  }
});
