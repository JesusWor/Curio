import assert from 'node:assert/strict';
import test from 'node:test';

import { dueSlots, nextSlot, slotsBetween, sortTimes, DAY_MS } from '../src/services/schedule.ts';

const at = (d, h, m = 0) => new Date(2026, 11, d, h, m).getTime(); // 7 dic 2026 es lunes
const everyDay = [0, 1, 2, 3, 4, 5, 6];
const times = [8, 14, 20].map((hour) => ({ hour, minute: 0 }));
const base = { times, weekdays: everyDay, paused: false };

test('tres entregas al día a las 8, 14 y 20', () => {
  assert.deepEqual(slotsBetween(base, at(7, 0), at(7, 23)), [at(7, 8), at(7, 14), at(7, 20)]);
});
test('una hora ya revisada no se repite', () => {
  assert.deepEqual(dueSlots(base, at(7, 8), at(7, 14)), [at(7, 14)]);
  assert.deepEqual(dueSlots(base, at(7, 14), at(7, 14)), []);
});
test('cruza la medianoche', () => {
  assert.deepEqual(dueSlots(base, at(7, 21), at(8, 9)), [at(8, 8)]);
});
test('respeta los días elegidos', () => {
  const mondays = { ...base, weekdays: [1] };
  assert.equal(slotsBetween(mondays, at(8, 0), at(13, 23)).length, 0);
  assert.equal(nextSlot(mondays, at(7, 21)), at(14, 8));
});
test('en pausa no hay entregas', () => {
  assert.deepEqual(dueSlots({ ...base, paused: true }, at(1, 0), at(7, 0)), []);
  assert.equal(nextSlot({ ...base, paused: true }, at(7, 0)), undefined);
});
test('tras una ausencia larga solo mira 15 días', () => {
  assert.equal(dueSlots(base, at(7, 9) - 60 * DAY_MS, at(7, 9)).length, 45);
});
test('si el reloj retrocede no hay entregas', () => {
  assert.deepEqual(dueSlots(base, at(9, 0), at(7, 0)), []);
});
test('ordena y quita horarios repetidos', () => {
  assert.deepEqual(sortTimes([times[2], times[0], { ...times[0] }]), [times[0], times[2]]);
});
