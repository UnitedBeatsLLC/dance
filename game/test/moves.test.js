import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MOVES, moveById, poseDistance, gradeForDistance, generateRoutine, PlayerTracker, SET_PRESETS, presetById } from '../moves.js';

test('pose distance: identical pose is zero and grades PERFECT', () => {
  const p = moveById('hands-up').pose;
  assert.equal(poseDistance(p, p), 0);
  assert.equal(gradeForDistance(0).name, 'PERFECT');
  assert.equal(gradeForDistance(0.2).name, 'GOOD');
  assert.equal(gradeForDistance(0.5).name, 'MISS');
});

test('opposite poses are far apart', () => {
  const d = poseDistance(moveById('hands-up').pose, moveById('cross').pose);
  assert.ok(d > 0.15, `d=${d}`);
});

test('routine: hour of psytrance at 142bpm, one move per bar, phrase pattern', () => {
  const r = generateRoutine({ bpm: 142, minutes: 60, seed: 5 });
  assert.equal(r.durationSec, 3600);
  assert.ok(r.routine.length > 2000, `moves=${r.routine.length}`);
  assert.ok(Math.abs(r.secPerMove - 4 * 60 / 142) < 1e-9);
  assert.ok(r.routine.every(e => MOVES.some(m => m.id === e.moveId)));
});

test('presets: all valid psytrance sets, fallback is Classic Psy Night', () => {
  assert.equal(SET_PRESETS.length, 5);
  for (const p of SET_PRESETS) {
    assert.ok(p.bpm >= 120 && p.bpm <= 150, p.id);
    const r = generateRoutine({ bpm: p.bpm, minutes: 2, seed: 3 });
    assert.equal(r.bpm, p.bpm);
    assert.ok(Math.abs(r.secPerMove - 4 * 60 / p.bpm) < 1e-9);
  }
  assert.equal(presetById('nope').id, 'classic');
  assert.equal(presetById('peak').bpm, 145);
});

test('set end judges the final move: closeAll sums counts to routine length', () => {
  const r = generateRoutine({ bpm: 142, minutes: 1, seed: 5 });
  const p = new PlayerTracker('Ana');
  for (const entry of r.routine) {
    p.feed(entry, moveById(entry.moveId).pose);
    const prev = r.routine[entry.index - 1];
    if (prev) p.closeWindow(prev);
  }
  const judgedBefore = Object.values(p.snapshot().counts).reduce((a, b) => a + b, 0);
  assert.equal(judgedBefore, r.routine.length - 1);
  p.closeAll(r.routine);
  const snap = p.snapshot();
  assert.equal(Object.values(snap.counts).reduce((a, b) => a + b, 0), r.routine.length);
});

test('multiplayer: trackers on the same routine score independently', () => {
  const r = generateRoutine({ bpm: 142, minutes: 1, seed: 5 });
  const entry = r.routine[0];
  const target = moveById(entry.moveId).pose;
  const good = new PlayerTracker('Ana'), idle = new PlayerTracker('Bo');
  good.feed(entry, target);
  idle.feed(entry, null);
  assert.equal(good.closeWindow(entry).name, 'PERFECT');
  assert.equal(idle.closeWindow(entry).name, 'MISS');
  assert.equal(good.snapshot().score, 1000);
  assert.equal(idle.snapshot().score, 0);
  // judging is once-only per player
  assert.equal(good.closeWindow(entry), null);
});
